@echo off
cd /d "%~dp0backend"
py -3.11 -m venv .venv
if errorlevel 1 (echo Gagal membuat virtual environment. Pastikan Python 3.11 terpasang.& pause& exit /b 1)
call .venv\Scripts\activate.bat
python -m pip install --upgrade pip
pip install -r requirements.txt
if errorlevel 1 (echo Instalasi dependency gagal.& pause& exit /b 1)
echo Setup backend selesai.
pause
