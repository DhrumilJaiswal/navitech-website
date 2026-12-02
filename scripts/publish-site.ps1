# NAVITECH TECHNOLOGIES - one-command publish.
#
#   powershell -ExecutionPolicy Bypass -File scripts\publish-site.ps1                 # GitHub Pages project site (/navitech-website/)
#   powershell -ExecutionPolicy Bypass -File scripts\publish-site.ps1 -Target domain  # GitHub Pages on navitechtechnologies.in (/)
#   powershell -ExecutionPolicy Bypass -File scripts\publish-site.ps1 -Target hostinger
#   ... -Push    also commits and pushes the result to the GitHub repository (uses your own git login)
#
# Steps: generate + validate pages -> dotnet publish -> package -> check the package is 100% static -> (optional) push.
# The website itself needs no .NET, database or server code; .NET is only used here, on your PC, to build it.

param(
  [ValidateSet('github', 'domain', 'hostinger')] [string] $Target = 'github',
  [switch] $Push,
  [string] $Repo = 'https://github.com/DhrumiJaiswal/navitech-website.git',
  [string] $Branch = 'main'
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

function Step($n, $text) { Write-Host "`n[$n] $text" -ForegroundColor Cyan }

# ---- pick a dotnet that has a usable SDK (the x86 dotnet on some PATHs has none) ----
$dotnet = @("$env:ProgramFiles\dotnet\dotnet.exe", 'dotnet') | Where-Object { Get-Command $_ -ErrorAction SilentlyContinue } | Select-Object -First 1
if (-not $dotnet) { throw '.NET SDK not found. Install the .NET 9 or 10 SDK from https://dotnet.microsoft.com/download' }
$sdks = & $dotnet --list-sdks
$tfm = if ($sdks -match '^10\.') { 'net10.0' } elseif ($sdks -match '^9\.') { 'net9.0' } else { throw "No .NET 9/10 SDK in $dotnet." }

$deploy = if ($Target -eq 'github') { 'github-project' } else { 'custom-domain' }

# ---- 1. generate, validate and publish ----
Step 1 "Building the static site ($deploy, $tfm)"
& $dotnet publish .\NAVITECH.StaticSite.csproj -c Release -o .\publish "-p:NavitechTargetFramework=$tfm" -p:GenerateSite=true "-p:NavitechDeploy=$deploy" -nologo -v:q
if ($LASTEXITCODE -ne 0) { throw 'Build or page validation failed - see the messages above.' }

# ---- 2. package ----
Step 2 'Packaging'
if ($Target -eq 'hostinger') {
  & "$PSScriptRoot\package-static.ps1"
  $out = Join-Path $root 'dist\public_html'
  $allowedExtra = @('.htaccess')
} else {
  & "$PSScriptRoot\package-github-pages.ps1"
  $out = Join-Path $root 'dist\github-pages'
  $allowedExtra = @('.nojekyll', 'CNAME')
}

# ---- 3. prove the package is 100% static ----
Step 3 'Checking the package is 100% static'
$staticExt = '.html', '.css', '.js', '.svg', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico', '.xml', '.txt', '.webmanifest', '.woff2'
$files = Get-ChildItem -Recurse -File -Force $out
$bad = $files | Where-Object { $_.Extension -notin $staticExt -and $_.Name -notin $allowedExtra }
if ($bad) { throw "Non-static files in the package: $($bad.FullName -join ', ')" }
$serverCode = $files | Where-Object { $_.Extension -eq '.html' } | Select-String -Pattern '<%|<\?php|@\{|method="post"' -List
if ($serverCode) { throw "Server-side markup found: $($serverCode.Path -join ', ')" }
$external = $files | Where-Object { $_.Extension -in '.html', '.css', '.js' } |
  Select-String -Pattern '(?:src|href)="https?://(?!wa\.me|dhrumijaiswal\.github\.io|navitechtechnologies\.in)[^"]+\.(?:js|css)' -List
if ($external) { throw "Externally hosted scripts/styles found: $($external.Path -join ', ')" }
Write-Host ("OK: {0} files, all static (HTML/CSS/JS/images). No server code, no external scripts." -f $files.Count) -ForegroundColor Green

# ---- 4. optional push to GitHub ----
if ($Push) {
  if ($Target -eq 'hostinger') { throw '-Push is for GitHub Pages targets only.' }
  if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw 'git is not installed. Upload dist\github-pages manually instead.' }
  Step 4 "Pushing to $Repo ($Branch)"
  $work = Join-Path $root 'dist\gh-repo'
  if (-not (Test-Path (Join-Path $work '.git'))) {
    if (Test-Path $work) { Remove-Item -Recurse -Force $work }
    git clone --branch $Branch $Repo $work
    if ($LASTEXITCODE -ne 0) { throw 'git clone failed (check the repository URL and your GitHub login).' }
  } else {
    git -C $work pull --ff-only
  }
  Get-ChildItem -Force $work | Where-Object { $_.Name -ne '.git' } | Remove-Item -Recurse -Force
  Copy-Item -Path (Join-Path $out '*') -Destination $work -Recurse -Force
  git -C $work add -A
  git -C $work diff --cached --quiet
  if ($LASTEXITCODE -eq 0) { Write-Host 'Nothing changed - the live site is already up to date.' -ForegroundColor Green; return }
  git -C $work commit -m "Publish NAVITECH website ($(Get-Date -Format 'yyyy-MM-dd HH:mm'))"
  git -C $work push origin $Branch
  if ($LASTEXITCODE -ne 0) { throw 'git push failed.' }
  Write-Host 'Pushed. GitHub Pages updates in about a minute.' -ForegroundColor Green
}

$url = switch ($Target) { 'github' { 'https://dhrumijaiswal.github.io/navitech-website/' } default { 'https://navitechtechnologies.in/' } }
Write-Host "`nDone. Upload folder: $out" -ForegroundColor Green
if (-not $Push -and $Target -ne 'hostinger') { Write-Host "Upload its CONTENTS to the GitHub repository root (or re-run with -Push). Live URL: $url" }
if ($Target -eq 'hostinger') { Write-Host 'Upload the CONTENTS of that folder (or dist\navitech-public_html.zip) into Hostinger public_html.' }
