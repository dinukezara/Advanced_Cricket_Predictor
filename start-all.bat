@echo off
echo ========================================
echo   Cricket Predictor - Complete Setup
echo ========================================
echo.
echo Starting backend and frontend servers...
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Login Credentials:
echo Username: user
echo Password: pass
echo.
echo Press Ctrl+C to stop all servers
echo ========================================
echo.

start "Cricket Backend" cmd /k "cd backend && npm install && npm start"
timeout /t 3 /nobreak >nul
start "Cricket Frontend" cmd /k "cd frontend && npm install && npm start"

echo.
echo Both servers are starting in separate windows...
echo.
pause

