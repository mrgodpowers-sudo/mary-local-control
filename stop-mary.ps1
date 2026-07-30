$ErrorActionPreference = 'SilentlyContinue'

$maryDataRoot = if ($env:MARY_DATA_DIR) {
  $env:MARY_DATA_DIR
} else {
  Join-Path $env:LOCALAPPDATA 'Mary Local Control'
}

function Get-RecordedMaryProcessIds {
  $pidFiles = @(
    (Join-Path $maryDataRoot 'local-cloud\control.pid'),
    (Join-Path $maryDataRoot 'local-cloud\cloud.pid'),
    (Join-Path $maryDataRoot 'local-cloud\cloud-watch.pid')
  )

  foreach ($pidFile in $pidFiles) {
    if (-not (Test-Path -LiteralPath $pidFile)) {
      continue
    }
    $recorded = Get-Content -LiteralPath $pidFile -ErrorAction SilentlyContinue |
      Select-Object -First 1
    if ($recorded -match '^\d+$') {
      [int]$recorded
    }
  }
}

function Get-ProcessTreeIds {
  param([int[]]$RootIds)

  $all = [System.Collections.Generic.HashSet[int]]::new()
  foreach ($rootId in $RootIds) {
    [void]$all.Add($rootId)
  }

  do {
    $added = $false
    $processes = Get-CimInstance Win32_Process -ErrorAction SilentlyContinue
    foreach ($process in $processes) {
      if ($all.Contains([int]$process.ParentProcessId) -and -not $all.Contains([int]$process.ProcessId)) {
        [void]$all.Add([int]$process.ProcessId)
        $added = $true
      }
    }
  } while ($added)

  return $all
}

$rootIds = @(Get-RecordedMaryProcessIds | Sort-Object -Unique)
if ($rootIds.Count -gt 0) {
  $treeIds = @(Get-ProcessTreeIds -RootIds $rootIds | Sort-Object -Descending)
  foreach ($processId in $treeIds) {
    Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
  }
}

Get-ChildItem -LiteralPath (Join-Path $maryDataRoot 'local-cloud') -Filter '*.pid' -ErrorAction SilentlyContinue |
  Remove-Item -Force -ErrorAction SilentlyContinue
