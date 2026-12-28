@echo off
cd /d "%~dp0frontend"
where py >nul 2>nul
if errorlevel 1 (echo Python diperlukan untuk menjalankan server frontend. Pasang Python 3 lalu coba lagi.& pause& exit /b 1)
start "ELYTRA AI Frontend" cmd /k "py -3 -m http.server 5500"
timeout /t 2 >nul
start http://127.0.0.1:5500
