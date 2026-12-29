# Sync web app files from d:\CV into Android APK assets\www
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$dest = Join-Path $PSScriptRoot "app\src\main\assets\www"

if (Test-Path $dest) { Remove-Item -Recurse -Force $dest }
New-Item -ItemType Directory -Force -Path $dest | Out-Null

Copy-Item (Join-Path $root "index.html") -Destination $dest
Copy-Item (Join-Path $root "manifest.json") -Destination $dest
Copy-Item (Join-Path $root "css") -Destination $dest -Recurse
Copy-Item (Join-Path $root "js") -Destination $dest -Recurse

Write-Output "Synced web assets to $dest"
