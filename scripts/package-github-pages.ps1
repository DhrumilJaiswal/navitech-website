# Packages the static website for GitHub Pages.
#   powershell -ExecutionPolicy Bypass -File scripts/package-github-pages.ps1
# Input (first that exists): publish/wwwroot (from dotnet publish ... -p:GenerateSite=true), else wwwroot.
# Output:
#   dist/github-pages/             upload the CONTENTS of this folder to the root of your GitHub Pages repository
#   dist/navitech-github-pages.zip same files zipped
#
# The base path is read from the generated pages themselves:
#   - "/navitech-website/" (project site, https://dhrumijaiswal.github.io/navitech-website/): no CNAME file is written,
#     because a CNAME would make GitHub redirect to the custom domain.
#   - "/" (custom domain): CNAME is written from site.config.jsonc domain.name.
# Always: .htaccess, web.config and the .br/.gz copies made by dotnet publish are left out; .nojekyll is added.

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$src  = Join-Path $root 'publish\wwwroot'
if (-not (Test-Path (Join-Path $src 'index.html'))) { $src = Join-Path $root 'wwwroot' }
$dist = Join-Path $root 'dist'
$out  = Join-Path $dist 'github-pages'
$zip  = Join-Path $dist 'navitech-github-pages.zip'
$utf8 = New-Object System.Text.UTF8Encoding($false)

if (-not (Test-Path (Join-Path $src 'index.html'))) { throw 'index.html not found. Run the site generator / dotnet publish first.' }

$index = [IO.File]::ReadAllText((Join-Path $src 'index.html'), $utf8)
$m = [regex]::Match($index, 'href="([^"]*?)assets/css/site\.css')
if (-not $m.Success) { throw 'Could not find the stylesheet link in index.html to detect the base path.' }
$basePath = $m.Groups[1].Value

if (Test-Path $out) { Remove-Item -Recurse -Force $out }
New-Item -ItemType Directory -Force $out | Out-Null
Copy-Item -Path (Join-Path $src '*') -Destination $out -Recurse -Force
Get-ChildItem -Recurse -File -Force $out | Where-Object { $_.Extension -in '.br', '.gz' -or $_.Name -in '.htaccess', 'web.config' } | Remove-Item -Force

if ($basePath -eq '/') {
  # Custom domain at the web root: tell GitHub Pages which domain serves the site.
  $cfgText = (Get-Content (Join-Path $root 'site.config.jsonc') -Raw) -replace '(?m)^\s*//.*$', ''
  $domain = ([regex]::Match($cfgText, '"domain"\s*:\s*\{[^}]*?"name"\s*:\s*"([^"]+)"')).Groups[1].Value
  if (-not $domain) { throw 'domain.name is empty in site.config.jsonc.' }
  [System.IO.File]::WriteAllText((Join-Path $out 'CNAME'), "$domain`n", $utf8)
} else {
  $domain = '(none - project site, no CNAME)'
}
[System.IO.File]::WriteAllText((Join-Path $out '.nojekyll'), '', $utf8)

if (Test-Path $zip) { Remove-Item -Force $zip }
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($out, $zip)

$files = Get-ChildItem -Recurse -File -Force $out
Write-Output ("Packaged {0} files ({1:N0} KB) from {2} into {3}" -f $files.Count, (($files | Measure-Object Length -Sum).Sum / 1KB), $src, $out)
Write-Output "Base path: $basePath"
Write-Output "Custom domain (CNAME): $domain"
Write-Output "Zip: $zip"
