@echo off
echo ========================================
echo   Starting Cricket Predictor Frontend
echo ========================================
echo.

cd frontend

if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    echo.
)

echo Starting frontend application...
echo Frontend will open automatically at http://localhost:3000
echo.
call npm start

