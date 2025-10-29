#!/bin/bash

echo "========================================"
echo "  Starting Cricket Predictor Backend"
echo "========================================"
echo ""

cd backend

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    echo ""
fi

echo "Starting backend server..."
echo "Backend will be available at http://localhost:5000"
echo ""
npm start

