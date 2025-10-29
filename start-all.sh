#!/bin/bash

echo "========================================"
echo "  Cricket Predictor - Complete Setup"
echo "========================================"
echo ""
echo "Starting backend and frontend servers..."
echo ""
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Login Credentials:"
echo "Username: user"
echo "Password: pass"
echo ""
echo "Press Ctrl+C to stop all servers"
echo "========================================"
echo ""

# Start backend in background
cd backend
npm install > /dev/null 2>&1
npm start &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 3

# Start frontend in background
cd ../frontend
npm install > /dev/null 2>&1
npm start &
FRONTEND_PID=$!

echo ""
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Both servers are running!"
echo ""

# Wait for user interrupt
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; echo 'Servers stopped'; exit" INT
wait

