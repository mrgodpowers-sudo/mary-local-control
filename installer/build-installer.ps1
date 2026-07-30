param(
  [string]$OutputDirectory = (Join-Path $PSScriptRoot 'output')
)

$ErrorActionPreference = 'Stop'

$sourceRoot = Split-Path -Parent $PSScriptRoot
$package = Get-Content -Raw -LiteralPath (Join-Path $sourceRoot 'package.json') |
  ConvertFrom-Json
$appVersion = [string]$package.version

if (-not (Test-Path -LiteralPath (Join-Path $sourceRoot 'node_modules\particle-cli\src\index.js'))) {
  throw 'Production dependencies are missing. Run npm.cmd ci before building the installer.'
}

$serialBinding = Get-ChildItem -LiteralPath (Join-Path $sourceRoot 'node_modules') -Recurse -Filter '*.node' |
  Where-Object { $_.FullName -match 'serialport|bindings' } |
  Select-Object -First 1
if (-not $serialBinding) {
  throw 'The native serial-port support required by onboarding is missing.'
}

$runtimeDirectory = Join-Path $sourceRoot 'runtime'
New-Item -ItemType Directory -Force -Path $runtimeDirectory | Out-Null
$nodeSource = (Get-Command node.exe -ErrorAction Stop).Source
Copy-Item -LiteralPath $nodeSource -Destination (Join-Path $runtimeDirectory 'node.exe') -Force

$isccCandidates = @(
  (Join-Path $env:LOCALAPPDATA 'Programs\Inno Setup 7\ISCC.exe'),
  (Join-Path $env:ProgramFiles 'Inno Setup 7\ISCC.exe'),
  (Join-Path ${env:ProgramFiles(x86)} 'Inno Setup 7\ISCC.exe'),
  (Join-Path $env:LOCALAPPDATA 'Programs\Inno Setup 6\ISCC.exe'),
  (Join-Path $env:ProgramFiles 'Inno Setup 6\ISCC.exe'),
  (Join-Path ${env:ProgramFiles(x86)} 'Inno Setup 6\ISCC.exe')
) | Where-Object { $_ -and (Test-Path -LiteralPath $_) }

$iscc = $isccCandidates | Select-Object -First 1
if (-not $iscc) {
  throw 'Inno Setup 6 or 7 is required. Install it, then run this build script again.'
}

New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null
$scriptPath = Join-Path $PSScriptRoot 'mary-local-control.iss'
$arguments = @(
  '/Qp',
  "/DSourceRoot=$sourceRoot",
  "/DOutputDir=$OutputDirectory",
  "/DAppVersion=$appVersion",
  $scriptPath
)

& $iscc @arguments
if ($LASTEXITCODE -ne 0) {
  throw "Inno Setup failed with exit code $LASTEXITCODE."
}

$installer = Join-Path $OutputDirectory "Mary-Local-Control-Setup-$appVersion.exe"
if (-not (Test-Path -LiteralPath $installer)) {
  throw 'The installer compiler finished without creating the expected setup file.'
}

$hash = Get-FileHash -Algorithm SHA256 -LiteralPath $installer
Write-Output "Installer: $installer"
Write-Output "SHA256: $($hash.Hash)"
