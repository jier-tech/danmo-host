[CmdletBinding()]
param(
  [ValidateSet('auto', 'chrome', 'chromium', 'brave', 'edge', 'arc', 'all')]
  [string]$Browser = 'auto',
  [string]$InstallDir = (Join-Path $env:LOCALAPPDATA 'Danmo\host'),
  [switch]$Purge
)

$ErrorActionPreference = 'Stop'

$scriptCandidates = @(
  (Join-Path $InstallDir 'scripts\register-native-host.mjs'),
  (Join-Path $PSScriptRoot 'scripts\register-native-host.mjs')
)
$registerScript = $scriptCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1

if ($registerScript -and (Get-Command node -ErrorAction SilentlyContinue)) {
  & node $registerScript --uninstall --browser $Browser
} else {
  Write-Host '[danmo-host] Removing HKCU registry keys directly...'
  foreach ($key in @(
    'HKCU\Software\Google\Chrome\NativeMessagingHosts\com.danmo.host',
    'HKCU\Software\Microsoft\Edge\NativeMessagingHosts\com.danmo.host'
  )) {
    & reg delete $key /f 2>$null | Out-Null
  }
}

if ($Purge -and (Test-Path $InstallDir)) {
  Remove-Item -Recurse -Force $InstallDir
  Write-Host "[danmo-host] Removed installed files: $InstallDir"
}
