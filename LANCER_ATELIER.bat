@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
    python lancer.py
) else (
    py -3 lancer.py
)
if errorlevel 1 echo Python 3 doit etre installe pour lancer le serveur local.
pause
