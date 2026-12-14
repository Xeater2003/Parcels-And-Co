# Set up a Prism Launcher instance (Windows) to sync from this pack folder on every launch.
# Usage (Prism must be closed): double-click setup-instance.bat, or run
#   powershell -ExecutionPolicy Bypass -File dev\setup-instance.ps1 "C:\...\PrismLauncher\instances\<your instance>"
# Tip: in Prism, right-click the instance -> Folder to find that path.
param([string]$Inst)
$ErrorActionPreference = 'Stop'
if (-not $Inst) { $Inst = Read-Host 'Paste your Prism instance folder' }
$Inst = $Inst.Trim('"').TrimEnd('\')
$cfg = Join-Path $Inst 'instance.cfg'
if (-not (Test-Path $cfg)) { throw "Not a Prism instance folder: $Inst" }
if (Get-Process prismlauncher -ErrorAction SilentlyContinue) { throw 'Close Prism Launcher first.' }

$packDir = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$packUri = 'file:///' + ($packDir -replace '\\','/') + '/pack.toml'
$mc = Join-Path $Inst 'minecraft'
if (-not (Test-Path $mc)) { $mc = Join-Path $Inst '.minecraft' }
New-Item -ItemType Directory -Force (Join-Path $mc 'dev-mods'), (Join-Path $mc 'mods') | Out-Null

Write-Host 'Downloading packwiz-installer-bootstrap...'
Invoke-WebRequest -UseBasicParsing -OutFile (Join-Path $mc 'packwiz-installer-bootstrap.jar') `
  'https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest/download/packwiz-installer-bootstrap.jar'

$pre = @"
@echo off
rem Runs before every launch: syncs with the pack, then swaps in jars from dev-mods\.
cd /d "%~dp0"
set J=%INST_JAVA%
if not defined J set J=java
"%J%" -jar packwiz-installer-bootstrap.jar -g -s client "$packUri" || exit /b 1
for %%f in (dev-mods\*.jar) do (
  for /f "tokens=1 delims=-" %%m in ("%%~nxf") do del /q "mods\%%m-*.jar" 2>nul
  copy /y "%%f" mods\ >nul
  echo Using dev jar %%~nxf
)
exit /b 0
"@
Set-Content -Encoding ASCII (Join-Path $mc 'prelaunch.bat') $pre

$lines = Get-Content $cfg | Where-Object { $_ -notmatch '^(OverrideCommands|PreLaunchCommand)=' }
$lines += 'OverrideCommands=true'
$lines += 'PreLaunchCommand=cmd /c "$INST_MC_DIR/prelaunch.bat"'
[IO.File]::WriteAllLines($cfg, [string[]]$lines, (New-Object Text.UTF8Encoding $false))

Write-Host "Done. Press Play in Prism: the instance now syncs from $packDir."
Write-Host "Put test jars in $mc\dev-mods to use them instead of the pack's version."
