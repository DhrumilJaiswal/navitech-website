# Builds an OFFLINE copy of the website that opens by double-clicking index.html
# (no web server, no .NET, no Python, no internet needed).
#   powershell -ExecutionPolicy Bypass -File scripts/package-offline.ps1
# Output:
#   dist/offline-site/            copy this folder anywhere and double-click index.html
#   dist/navitech-offline.zip     same folder zipped
#
# wwwroot/ itself is NOT changed. The live (Hostinger) version still uses wwwroot/ as before.
# What the script changes in the copy, so the site works from file://
#   - root links (/about/, /assets/...) become relative links (about/index.html, ../assets/...)
#   - the icon sprite is placed inside every page (browsers block external SVG <use> on file://)
#   - main.js loads as a normal deferred script (browsers block ES modules on file://)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$src  = Join-Path $root 'wwwroot'
$dist = Join-Path $root 'dist'
$out  = Join-Path $dist 'offline-site'
$zip  = Join-Path $dist 'navitech-offline.zip'
$utf8 = New-Object System.Text.UTF8Encoding($false)

if (-not (Test-Path (Join-Path $src 'index.html'))) { throw 'wwwroot/index.html not found. Run the site generator first.' }
if ([IO.File]::ReadAllText((Join-Path $src 'index.html')) -notmatch 'href="/assets/css/site\.css') {
  throw 'wwwroot was generated with a sub-path base (GitHub project site). Regenerate for the web root first: dotnet run --project tools/NAVITECH.SiteBuilder -- --deploy custom-domain'
}

if (Test-Path $out) { Remove-Item -Recurse -Force $out }
New-Item -ItemType Directory -Force $out | Out-Null
Copy-Item -Path (Join-Path $src '*') -Destination $out -Recurse -Force
# Server-only files are not needed offline.
foreach ($f in '.htaccess', 'robots.txt', 'sitemap.xml') {
  $p = Join-Path $out $f
  if (Test-Path $p) { Remove-Item -Force $p }
}

# Icon sprite, inlined into each page (hidden but still renderable, so gradients keep working).
$sprite = [IO.File]::ReadAllText((Join-Path $src 'assets\images\icons.svg'), $utf8)
$sprite = [regex]::Replace($sprite, '<\?xml[^>]*\?>', '')
$sprite = [regex]::Replace($sprite, '<!--.*?-->', '', 'Singleline')
$sprite = $sprite.Trim() -replace '^<svg\b', '<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden"'

# main.js: wrap in a function so it behaves like a module (own scope, strict mode).
$jsPath = Join-Path $out 'assets\js\main.js'
$js = [IO.File]::ReadAllText($jsPath, $utf8)
[IO.File]::WriteAllText($jsPath, "(async () => {`n'use strict';`n$js`n})();`n", $utf8)

$outFull = (Resolve-Path $out).Path.TrimEnd('\')
$pages = Get-ChildItem -Path $out -Recurse -Filter '*.html'
foreach ($page in $pages) {
  $relDir = $page.DirectoryName.Substring($outFull.Length).Trim('\')
  $depth  = if ($relDir) { ($relDir -split '\\').Count } else { 0 }
  $prefix = '../' * $depth

  $html = [IO.File]::ReadAllText($page.FullName, $utf8)
  # The CSP meta tag (for GitHub Pages) would block the inlined sprite and file:// scripts, so drop it offline.
  $html = $html -replace '(?m)^<!-- Security rules for hosts.*\r?\n', '' -replace '(?m)^<meta http-equiv="Content-Security-Policy"[^>]*>\r?\n', ''
  $html = $html -replace 'href="/assets/images/icons\.svg#', 'href="#'

  # Root links -> relative links. Folder links get index.html (file:// does not add it).
  $html = [regex]::Replace($html, '\b(href|src|srcset)="/([^"]*)"', {
    param($m)
    $attr = $m.Groups[1].Value
    $path = $m.Groups[2].Value
    $hash = ''; $query = ''
    $i = $path.IndexOf('#'); if ($i -ge 0) { $hash = $path.Substring($i); $path = $path.Substring(0, $i) }
    $i = $path.IndexOf('?'); if ($i -ge 0) { $query = $path.Substring($i); $path = $path.Substring(0, $i) }
    if ($path.StartsWith('assets/')) { $query = '' }            # drop ?v= cache-busting on files
    if ($path -eq '' -or $path.EndsWith('/')) { $path += 'index.html' }
    "$attr=`"$prefix$path$query$hash`""
  })

  # ES module -> classic deferred script.
  $html = $html -replace '<script type="module" src=', '<script defer src='

  # Insert the sprite right after <body ...>.
  $html = [regex]::Replace($html, '(<body\b[^>]*>)', { param($m) $m.Value + "`n" + $sprite }, 1)

  [IO.File]::WriteAllText($page.FullName, $html, $utf8)
}

# Safety check: no root links left.
$left = $pages | Select-String -Pattern '\b(href|src|srcset)="/' | Select-Object -First 5
if ($left) { $left | ForEach-Object { Write-Warning "$($_.Path):$($_.LineNumber) still has a root link" } }

if (Test-Path $zip) { Remove-Item -Force $zip }
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($out, $zip)

Write-Output ("Offline site: {0} pages in {1}" -f $pages.Count, $out)
Write-Output "Open: $(Join-Path $out 'index.html')"
Write-Output "Zip:  $zip"
