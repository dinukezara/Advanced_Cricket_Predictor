@echo off
echo ========================================
echo   Starting Cricket Predictor Backend
echo ========================================
echo.

cd backend

if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    echo.
)

echo Starting backend server...
echo Backend will be available at http://localhost:5000
echo.
call npm start

