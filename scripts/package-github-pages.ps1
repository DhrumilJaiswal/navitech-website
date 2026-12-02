# Packages the static website for GitHub Pages (free hosting with your own domain).
#   powershell -ExecutionPolicy Bypass -File scripts/package-github-pages.ps1
# Output:
#   dist/github-pages/            push or upload the CONTENTS of this folder to the root of your GitHub Pages repository
#   dist/navitech-github-pages.zip same files zipped
#
# Differences from the Hostinger package:
#   - .htaccess is left out (GitHub Pages ignores it). Security rules are in a <meta> tag in every page instead.
#   - CNAME tells GitHub Pages which custom domain serves the site (taken from site.config.jsonc domain.name).
#   - .nojekyll stops GitHub from running Jekyll over the files.

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$src  = Join-Path $root 'wwwroot'
$dist = Join-Path $root 'dist'
$out  = Join-Path $dist 'github-pages'
$zip  = Join-Path $dist 'navitech-github-pages.zip'
$utf8 = New-Object System.Text.UTF8Encoding($false)

if (-not (Test-Path (Join-Path $src 'index.html'))) { throw 'wwwroot/index.html not found. Run the site generator first.' }

# Read the domain from the central config (strip // comments first).
$cfgText = (Get-Content (Join-Path $root 'site.config.jsonc') -Raw) -replace '(?m)^\s*//.*$', ''
$domain = ([regex]::Match($cfgText, '"domain"\s*:\s*\{[^}]*?"name"\s*:\s*"([^"]+)"')).Groups[1].Value
if (-not $domain) { throw 'domain.name is empty in site.config.jsonc.' }

if (Test-Path $out) { Remove-Item -Recurse -Force $out }
New-Item -ItemType Directory -Force $out | Out-Null
Copy-Item -Path (Join-Path $src '*') -Destination $out -Recurse -Force
$ht = Join-Path $out '.htaccess'
if (Test-Path $ht) { Remove-Item -Force $ht }

[System.IO.File]::WriteAllText((Join-Path $out 'CNAME'), "$domain`n", $utf8)
[System.IO.File]::WriteAllText((Join-Path $out '.nojekyll'), '', $utf8)

if (Test-Path $zip) { Remove-Item -Force $zip }
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($out, $zip)

$files = Get-ChildItem -Recurse -File -Force $out
Write-Output ("Packaged {0} files ({1:N0} KB) for GitHub Pages into {2}" -f $files.Count, (($files | Measure-Object Length -Sum).Sum / 1KB), $out)
Write-Output "Custom domain (CNAME): $domain"
Write-Output "Zip: $zip"
