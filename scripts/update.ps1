param(
  [switch]$Pack
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

if (-not (Test-Path ".git")) {
  throw "not a git checkout: $root"
}

$before = (Get-Content manifest.json -Raw | ConvertFrom-Json).version

git fetch --tags --prune origin
git pull --ff-only origin (git rev-parse --abbrev-ref HEAD)

$after = (Get-Content manifest.json -Raw | ConvertFrom-Json).version

if ($before -eq $after) {
  "already on $after"
} else {
  "updated $before -> $after"
}

if ($Pack) {
  node scripts/pack.js
}

""
"Now open chrome://extensions and press reload on LovelyTabs."
