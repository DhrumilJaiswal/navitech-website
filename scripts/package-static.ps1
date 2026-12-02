# Packages the static website for Hostinger shared hosting.
#   powershell -ExecutionPolicy Bypass -File scripts/package-static.ps1
# Output:
#   dist/public_html/            exact files to upload into Hostinger public_html
#   dist/navitech-public_html.zip same files zipped (upload + "Extract" in hPanel File Manager)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$src = Join-Path $root 'wwwroot'
$dist = Join-Path $root 'dist'
$out = Join-Path $dist 'public_html'
$zip = Join-Path $dist 'navitech-public_html.zip'

if (-not (Test-Path (Join-Path $src 'index.html'))) { throw 'wwwroot/index.html not found. Run the site generator first.' }
if ([IO.File]::ReadAllText((Join-Path $src 'index.html')) -notmatch 'href="/assets/css/site\.css') {
  throw 'wwwroot was generated with a sub-path base (GitHub project site). Regenerate for the web root first: dotnet run --project tools/NAVITECH.SiteBuilder -- --deploy custom-domain'
}

if (Test-Path $out) { Remove-Item -Recurse -Force $out }
New-Item -ItemType Directory -Force $out | Out-Null
Copy-Item -Path (Join-Path $src '*') -Destination $out -Recurse -Force
Copy-Item -Path (Join-Path $src '.htaccess') -Destination $out -Force

if (Test-Path $zip) { Remove-Item -Force $zip }
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($out, $zip)

$files = Get-ChildItem -Recurse -File -Force $out
Write-Output ("Packaged {0} files ({1:N0} KB) into {2}" -f $files.Count, (($files | Measure-Object Length -Sum).Sum / 1KB), $out)
Write-Output "Zip: $zip"
