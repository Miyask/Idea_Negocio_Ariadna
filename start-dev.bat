@echo off
cd /d "%~dp0"
set PATH=C:\Program Files\nodejs;%PATH%
start "Vite Server" cmd /k "node ./node_modules/vite/bin/vite.js --port=3000"
exit