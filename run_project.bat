@echo off
echo ===================================================
echo   AI Resume Parser - Startup Script
echo ===================================================

echo [1/4] Checking for Python...
python --version
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Python is still not installed or not in PATH.
    echo Please install Python 3.9+ from https://python.org
    echo and make sure to check "Add to PATH" during installation.
    pause
    exit /b
)

echo.
echo [2/4] Installing Backend Dependencies...
pip install -r backend/requirements.txt
python -m spacy download en_core_web_sm

echo.
echo [3/4] Starting Backend Server...
start "Resume Backend" cmd /k "uvicorn backend.main:app --reload"

echo.
echo [4/4] Starting Frontend Server...
cd frontend
start "Resume Frontend" cmd /k "npm run dev"

echo.
echo ===================================================
echo   Project Started!
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:8000
echo ===================================================
pause
