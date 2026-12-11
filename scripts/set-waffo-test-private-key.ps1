param(
  [Parameter(Mandatory = $true)]
  [string]$PrivateKeyPath,

  [string]$WorkerName = "writey-preview"
)

$ErrorActionPreference = "Stop"

$resolvedPath = (Resolve-Path -LiteralPath $PrivateKeyPath).Path
$keyText = [System.IO.File]::ReadAllText($resolvedPath, [System.Text.Encoding]::UTF8).Trim()

if ($keyText -notmatch "^-----BEGIN (RSA )?PRIVATE KEY-----") {
  throw "The file does not start with a PEM private-key header. Select the private key downloaded from Waffo Pancake."
}

if ($keyText -notmatch "-----END (RSA )?PRIVATE KEY-----$") {
  throw "The file does not end with a PEM private-key footer. The key may be incomplete."
}

$base64 = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($keyText))

Write-Host "Private key file: $resolvedPath"
Write-Host "PEM character count: $($keyText.Length)"
Write-Host "Base64 character count: $($base64.Length)"
Write-Host "Uploading WAFFO_PRIVATE_KEY_BASE64 to Worker: $WorkerName"

$base64 | npx --yes wrangler@4.47.0 secret put WAFFO_PRIVATE_KEY_BASE64 --name $WorkerName
if ($LASTEXITCODE -ne 0) {
  throw "Wrangler failed to upload WAFFO_PRIVATE_KEY_BASE64."
}

Write-Host "WAFFO_PRIVATE_KEY_BASE64 uploaded successfully."
