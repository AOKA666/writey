param(
  [string]$Environment = "production"
)

$ErrorActionPreference = "Stop"

$clipboardText = Get-Clipboard -Raw
if ([string]::IsNullOrWhiteSpace($clipboardText)) {
  throw "The clipboard is empty. Copy the complete Waffo production private key first."
}

$keyText = $clipboardText.Trim()
$format = ""

if ($keyText -match "^-----BEGIN (RSA )?PRIVATE KEY-----" -and
    $keyText -match "-----END (RSA )?PRIVATE KEY-----$") {
  $format = "PEM"
} elseif ($keyText -match "^[A-Za-z0-9+/=\r\n]+$") {
  $compact = $keyText -replace "\s", ""
  try {
    $decoded = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($compact)).Trim()
    if ($decoded -match "^-----BEGIN (RSA )?PRIVATE KEY-----" -and
        $decoded -match "-----END (RSA )?PRIVATE KEY-----$") {
      $keyText = $decoded
      $format = "base64-encoded PEM"
    } elseif ($compact.Length -ge 512) {
      $keyText = $compact
      $format = "raw base64 private key"
    }
  } catch {
    throw "The clipboard does not contain a valid PEM or base64 private key. Copy the complete production value from Waffo."
  }
}

if ([string]::IsNullOrWhiteSpace($format)) {
  throw "The clipboard does not contain a complete Waffo private key. Copy the entire value, including BEGIN/END lines when shown."
}

$secretValue = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($keyText))

Write-Host "Detected key format: $format"
Write-Host "Private key character count: $($keyText.Length)"
Write-Host "Uploading WAFFO_PRIVATE_KEY_BASE64 to Wrangler environment: $Environment"

$secretValue | npx wrangler secret put WAFFO_PRIVATE_KEY_BASE64 --env $Environment
if ($LASTEXITCODE -ne 0) {
  throw "Wrangler failed to upload WAFFO_PRIVATE_KEY_BASE64."
}

Write-Host "WAFFO_PRIVATE_KEY_BASE64 uploaded successfully to production."
Write-Host "The clipboard was not cleared. Save the private key securely, then clear the clipboard yourself."
