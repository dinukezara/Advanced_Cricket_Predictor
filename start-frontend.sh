#!/bin/bash

echo "========================================"
echo "  Starting Cricket Predictor Frontend"
echo "========================================"
echo ""

cd frontend

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    echo ""
fi

echo "Starting frontend application..."
echo "Frontend will open automatically at http://localhost:3000"
echo ""
npm start

