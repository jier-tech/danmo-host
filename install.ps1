[CmdletBinding()]
param(
  [string]$ExtensionId = '',
  [ValidateSet('auto', 'chrome', 'chromium', 'brave', 'edge', 'arc', 'all')]
  [string]$Browser = 'auto',
  [string]$InstallDir = (Join-Path $env:LOCALAPPDATA 'Danmo\host'),
  [string]$Repo = $env:DANMO_HOST_REPO,
  [string]$Ref = 'main',
  [string]$BaseUrl = '',
  [switch]$InPlace,
  [switch]$SkipVerify
)

$ErrorActionPreference = 'Stop'

function Assert-NodeVersion {
  $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
  if (-not $nodeCmd) {
    throw "Node.js (>= 20) is required. Install it via 'winget install OpenJS.NodeJS.LTS' or https://nodejs.org/, then reopen PowerShell and run again."
  }
  $rawVersion = (& $nodeCmd.Source -v).Trim()
  if ($rawVersion -notmatch '^v(\d+)\.') {
    throw "Unable to parse Node.js version: $rawVersion"
  }
  $major = [int]$Matches[1]
  if ($major -lt 20) {
    throw "Node.js >= 20 is required (found $rawVersion). Please upgrade Node.js and retry."
  }
  Write-Host "[danmo-host] Using Node.js $rawVersion ($($nodeCmd.Source))"
  return $nodeCmd.Source
}

function Resolve-ExtensionId([string]$Current) {
  $id = $Current.Trim()
  if (-not $id) {
    $id = (Read-Host 'Enter your 32-character Chrome Extension ID').Trim()
  }
  if ($id -notmatch '^[a-p]{32}$') {
    throw "Invalid Chrome Extension ID '$id'. Expected 32 lowercase characters in range a-p (find it at chrome://extensions or in the side panel guide)."
  }
  return $id
}

function Download-RepoFile([string]$Url, [string]$DestPath) {
  $parent = Split-Path -Parent $DestPath
  if (-not (Test-Path $parent)) {
    New-Item -ItemType Directory -Force -Path $parent | Out-Null
  }
  Write-Host "[danmo-host] Downloading $Url"
  Invoke-WebRequest -Uri $Url -OutFile $DestPath -UseBasicParsing
}

$nodePath = Assert-NodeVersion
$extId = Resolve-ExtensionId $ExtensionId

$scriptRoot = if ($PSScriptRoot) { $PSScriptRoot } else { '' }
$localBundle = if ($scriptRoot) { Join-Path $scriptRoot 'dist\remote-gateway.cjs' } else { '' }
$hasLocalFiles = $localBundle -and (Test-Path $localBundle)

if ($hasLocalFiles -and $InPlace) {
  $targetDir = $scriptRoot
  Write-Host "[danmo-host] Installing in-place from $targetDir"
} else {
  $targetDir = $InstallDir
  New-Item -ItemType Directory -Force -Path (Join-Path $targetDir 'dist'), (Join-Path $targetDir 'scripts') | Out-Null

  if ($hasLocalFiles) {
    Write-Host "[danmo-host] Copying standalone bundle to $targetDir"
    Copy-Item (Join-Path $scriptRoot 'dist\remote-gateway.cjs') (Join-Path $targetDir 'dist\remote-gateway.cjs') -Force
    if (Test-Path (Join-Path $scriptRoot 'dist\remote-gateway.meta.json')) {
      Copy-Item (Join-Path $scriptRoot 'dist\remote-gateway.meta.json') (Join-Path $targetDir 'dist\remote-gateway.meta.json') -Force
    }
    Copy-Item (Join-Path $scriptRoot 'scripts\register-native-host.mjs') (Join-Path $targetDir 'scripts\register-native-host.mjs') -Force
    Copy-Item (Join-Path $scriptRoot 'scripts\verify-native-launcher.mjs') (Join-Path $targetDir 'scripts\verify-native-launcher.mjs') -Force
  } else {
    if (-not $BaseUrl) {
      if (-not $Repo) {
        throw "Remote install requires -Repo '<owner>/danmo-host' (or -BaseUrl '<raw-or-release-base-url>')."
      }
      $BaseUrl = "https://raw.githubusercontent.com/$Repo/$Ref"
    }
    $cleanBase = $BaseUrl.TrimEnd('/')
    Download-RepoFile "$cleanBase/dist/remote-gateway.cjs" (Join-Path $targetDir 'dist\remote-gateway.cjs')
    try {
      Download-RepoFile "$cleanBase/dist/remote-gateway.meta.json" (Join-Path $targetDir 'dist\remote-gateway.meta.json')
    } catch {
      Write-Host '[danmo-host] Optional metadata file skipped.'
    }
    Download-RepoFile "$cleanBase/scripts/register-native-host.mjs" (Join-Path $targetDir 'scripts\register-native-host.mjs')
    Download-RepoFile "$cleanBase/scripts/verify-native-launcher.mjs" (Join-Path $targetDir 'scripts\verify-native-launcher.mjs')
  }
}

$registerScript = Join-Path $targetDir 'scripts\register-native-host.mjs'
$nodeArgs = @($registerScript, '--extension-id', $extId, '--browser', $Browser)
if (-not $SkipVerify) {
  $nodeArgs += '--verify-install'
}

& $nodePath @nodeArgs
if ($LASTEXITCODE -ne 0) {
  throw "Native Host registration failed (exit code $LASTEXITCODE)."
}

Write-Host ''
Write-Host "[danmo-host] Done! Installed at: $targetDir"
Write-Host '[danmo-host] Return to Chrome side panel and click "Verify and connect".'
