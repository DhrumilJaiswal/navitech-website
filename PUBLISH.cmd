@echo off
rem Double-click to build the NAVITECH website for GitHub Pages into dist\github-pages.
rem Options (from a terminal): PUBLISH.cmd -Push   |   PUBLISH.cmd -Target domain   |   PUBLISH.cmd -Target hostinger
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\publish-site.ps1" %*
echo.
pause
