param(
  [string]$Url = "http://127.0.0.1:8788/",
  [int]$Port = 9223,
  [int]$WaitMilliseconds = 3000
)

$ErrorActionPreference = "Stop"
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
if (-not (Test-Path -LiteralPath $chrome)) {
  throw "Google Chrome was not found at $chrome"
}

$profileDir = Join-Path ([System.IO.Path]::GetTempPath()) ("niblume-cdp-" + [guid]::NewGuid().ToString("N"))
[System.IO.Directory]::CreateDirectory($profileDir) | Out-Null
$chromeProcess = $null
$socket = $null

function Send-CdpCommand {
  param(
    [System.Net.WebSockets.ClientWebSocket]$Socket,
    [int]$Id,
    [string]$Method,
    [hashtable]$Params
  )
  $payload = @{ id = $Id; method = $Method; params = $Params } | ConvertTo-Json -Compress -Depth 12
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
  $segment = [System.ArraySegment[byte]]::new($bytes)
  [void]$Socket.SendAsync(
    $segment,
    [System.Net.WebSockets.WebSocketMessageType]::Text,
    $true,
    [System.Threading.CancellationToken]::None
  ).GetAwaiter().GetResult()
}

function Receive-CdpResponse {
  param(
    [System.Net.WebSockets.ClientWebSocket]$Socket,
    [int]$Id
  )
  while ($true) {
    $buffer = New-Object byte[] 65536
    $builder = [System.Text.StringBuilder]::new()
    do {
      $segment = [System.ArraySegment[byte]]::new($buffer)
      $result = $Socket.ReceiveAsync($segment, [System.Threading.CancellationToken]::None).GetAwaiter().GetResult()
      if ($result.MessageType -eq [System.Net.WebSockets.WebSocketMessageType]::Close) {
        throw "Chrome DevTools connection closed before response $Id."
      }
      [void]$builder.Append([System.Text.Encoding]::UTF8.GetString($buffer, 0, $result.Count))
    } while (-not $result.EndOfMessage)
    $message = $builder.ToString() | ConvertFrom-Json
    if ($message.id -eq $Id) {
      if ($message.error) { throw $message.error.message }
      return $message
    }
  }
}

try {
  $arguments = @(
    "--headless=new",
    "--disable-gpu",
    "--window-size=1440,1100",
    "--no-first-run",
    "--no-default-browser-check",
    "--remote-debugging-port=$Port",
    "--user-data-dir=$profileDir",
    $Url
  )
  $chromeProcess = Start-Process -FilePath $chrome -ArgumentList $arguments -WindowStyle Hidden -PassThru

  $deadline = [DateTime]::UtcNow.AddSeconds(15)
  $target = $null
  while (-not $target -and [DateTime]::UtcNow -lt $deadline) {
    try {
      $targets = Invoke-RestMethod -Uri "http://127.0.0.1:$Port/json" -TimeoutSec 2
      $target = $targets | Where-Object { $_.type -eq "page" -and $_.url -like "$Url*" } | Select-Object -First 1
    } catch {}
    if (-not $target) { Start-Sleep -Milliseconds 150 }
  }
  if (-not $target) { throw "Chrome did not expose the local Niblume page." }

  $socket = [System.Net.WebSockets.ClientWebSocket]::new()
  [void]$socket.ConnectAsync([uri]$target.webSocketDebuggerUrl, [System.Threading.CancellationToken]::None).GetAwaiter().GetResult()
  Start-Sleep -Milliseconds $WaitMilliseconds

  $expression = @'
(() => {
  const picker = document.querySelector('.style-picker');
  const menu = document.querySelector('.style-picker__menu');
  const sheet = document.querySelector('.sheet');
  const workbench = document.querySelector('.workbench');
  if (!picker || !menu || !sheet || !workbench) {
    return JSON.stringify({
      error: 'Required editor elements were not rendered.',
      href: location.href,
      readyState: document.readyState,
      picker: Boolean(picker),
      menu: Boolean(menu),
      sheet: Boolean(sheet),
      workbench: Boolean(workbench),
    });
  }
  const dimensions = (element) => {
    const rect = element.getBoundingClientRect();
    return { width: rect.width, height: rect.height };
  };
  const before = { sheet: dimensions(sheet), workbench: dimensions(workbench) };
  picker.open = true;
  const after = { sheet: dimensions(sheet), workbench: dimensions(workbench) };
  const options = Array.from(menu.querySelectorAll('.style-picker__option'));
  return JSON.stringify({
    before,
    after,
    menuPosition: getComputedStyle(menu).position,
    optionCount: options.length,
    proOptionCount: options.filter((option) => option.getAttribute('aria-disabled') === 'true').length,
    optionText: options.map((option) => option.textContent.trim()),
  });
})()
'@
  Send-CdpCommand -Socket $socket -Id 1 -Method "Runtime.evaluate" -Params @{
    expression = $expression
    awaitPromise = $true
    returnByValue = $true
  }
  $response = Receive-CdpResponse -Socket $socket -Id 1
  if ($response.result.result.subtype -eq "error") { throw $response.result.result.description }
  $value = $response.result.result.value | ConvertFrom-Json
  if ($value.error) { throw ($value | ConvertTo-Json -Compress) }

  $sheetWidthDelta = [Math]::Abs($value.after.sheet.width - $value.before.sheet.width)
  $sheetHeightDelta = [Math]::Abs($value.after.sheet.height - $value.before.sheet.height)
  $workbenchHeightDelta = [Math]::Abs($value.after.workbench.height - $value.before.workbench.height)

  Write-Host "Menu position: $($value.menuPosition)"
  Write-Host "Style options: $($value.optionCount) total, $($value.proOptionCount) Pro"
  Write-Host "Sheet delta: width=$sheetWidthDelta height=$sheetHeightDelta"
  Write-Host "Workbench height delta: $workbenchHeightDelta"

  if ($value.menuPosition -ne "absolute") { throw "Style menu is not an overlay." }
  if ($value.optionCount -ne 23 -or $value.proOptionCount -ne 12) { throw "Style menu does not show the expected 23 total / 12 Pro options." }
  if (-not ($value.optionText -match "Journal Scrawl") -or -not ($value.optionText -match "Marker Notes")) { throw "New Pro styles are missing from the style menu." }
  if ($sheetWidthDelta -ge 0.1 -or $sheetHeightDelta -ge 0.1) { throw "Preview sheet resized when the style picker opened." }
  if ($workbenchHeightDelta -ge 0.1) { throw "Workbench height changed when the style picker opened." }
  Write-Host "Style picker layout regression passed."
} finally {
  if ($socket) { $socket.Dispose() }
  if ($chromeProcess -and -not $chromeProcess.HasExited) {
    Stop-Process -Id $chromeProcess.Id -Force
  }
}
