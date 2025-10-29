# 🚀 Quick Start Guide

Get your Advanced Cricket Predictor up and running in 5 minutes!

## Prerequisites Check

Make sure you have these installed:
```bash
node --version  # Should be v14 or higher
npm --version   # Should be v6 or higher
```

## Installation Steps

### Step 1: Clone & Navigate
```bash
git clone <repository-url>
cd Advanced_Cricket_Predictor
```

### Step 2: Backend Setup (Terminal 1)
```bash
cd backend
npm install
npm start
```

✅ Backend should now be running on http://localhost:5000

### Step 3: Frontend Setup (Terminal 2)
```bash
cd frontend
npm install
npm start
```

✅ Frontend should automatically open at http://localhost:3000

## First Time Login

Use these credentials:
- **Username**: `user`
- **Password**: `pass`

## What You Can Do

1. **View Matches** - See upcoming cricket fixtures
2. **Get Predictions** - Click on any match to see AI predictions
3. **Save Predictions** - Save your favorite predictions
4. **View History** - Check all your saved predictions

## Common Issues

### Port Already in Use?
```bash
# Backend: Edit server.js and change PORT
# Frontend: It will prompt you to use a different port
```

### Can't Login?
- Double-check credentials: `user` / `pass`
- Clear browser cache and localStorage
- Restart both servers

### Database Error?
```bash
cd backend
rm cricket.db  # Database will be recreated
npm start
```

## Need Help?

Check the full [README.md](README.md) for detailed documentation.

---

Happy Predicting! 🏏🎯

