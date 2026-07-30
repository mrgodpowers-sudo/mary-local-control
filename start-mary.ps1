$ErrorActionPreference = 'Stop'

$maryRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$dashboardUrl = 'http://127.0.0.1:3180/'

function Show-MaryError {
  param([string]$Message)

  Add-Type -AssemblyName System.Windows.Forms
  [System.Windows.Forms.MessageBox]::Show(
    $Message,
    'Start Mary',
    [System.Windows.Forms.MessageBoxButtons]::OK,
    [System.Windows.Forms.MessageBoxIcon]::Error
  ) | Out-Null
}

function Test-LocalPort {
  param([int]$Port)

  $client = [System.Net.Sockets.TcpClient]::new()
  try {
    $connection = $client.ConnectAsync('127.0.0.1', $Port)
    return $connection.Wait(700) -and $client.Connected
  } catch {
    return $false
  } finally {
    $client.Dispose()
  }
}

function Test-ControlHealth {
  try {
    $health = Invoke-RestMethod 'http://127.0.0.1:3180/health' -TimeoutSec 2
    return $health.ok -eq $true
  } catch {
    return $false
  }
}

function Wait-Until {
  param(
    [scriptblock]$Condition,
    [int]$TimeoutSeconds = 20
  )

  $deadline = [DateTime]::UtcNow.AddSeconds($TimeoutSeconds)
  while ([DateTime]::UtcNow -lt $deadline) {
    if (& $Condition) {
      return $true
    }
    Start-Sleep -Milliseconds 400
  }
  return $false
}

try {
  $bundledNode = Join-Path $maryRoot 'runtime\node.exe'
  if (Test-Path -LiteralPath $bundledNode) {
    $nodePath = $bundledNode
    if (-not $env:MARY_DATA_DIR) {
      $env:MARY_DATA_DIR = Join-Path $env:LOCALAPPDATA 'Mary Local Control'
    }
  } else {
    $nodePath = (Get-Command node.exe -ErrorAction Stop).Source
  }

  if ($env:MARY_DATA_DIR) {
    New-Item -ItemType Directory -Force -Path $env:MARY_DATA_DIR | Out-Null
  }

  if (-not (Test-LocalPort -Port 8080)) {
    Start-Process `
      -FilePath $nodePath `
      -ArgumentList "`"$maryRoot\mary-local-cloud-start.js`"" `
      -WorkingDirectory $maryRoot `
      -WindowStyle Hidden

    if (-not (Wait-Until -Condition { Test-LocalPort -Port 8080 })) {
      $cloudErrorLog = Join-Path $env:MARY_DATA_DIR 'local-cloud\logs\cloud.err.log'
      throw "The Mary local cloud did not start.`n`nError log:`n$cloudErrorLog"
    }
  }

  if (-not (Test-ControlHealth)) {
    Start-Process `
      -FilePath $nodePath `
      -ArgumentList "`"$maryRoot\mary-control-start.js`"" `
      -WorkingDirectory $maryRoot `
      -WindowStyle Hidden

    if (-not (Wait-Until -Condition { Test-ControlHealth })) {
      throw 'The Mary dashboard controller did not start. Check that the local cloud is running and try again.'
    }
  }

  Start-Process $dashboardUrl
} catch {
  Show-MaryError -Message "Mary could not be started.`n`n$($_.Exception.Message)"
  exit 1
}
