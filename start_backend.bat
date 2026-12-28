@echo off
cd /d "%~dp0backend"
if not exist .venv\Scripts\python.exe (echo Jalankan setup_backend.bat terlebih dahulu.& pause& exit /b 1)
.venv\Scripts\python.exe -m uvicorn app:app --host 127.0.0.1 --port 8000
pause
