@echo off
rem Windows: double-click this, then paste your Prism instance folder when asked.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0setup-instance.ps1" %*
pause
