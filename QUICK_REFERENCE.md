# 🏏 Cricket Predictor - Quick Reference Card

## 🚀 Start Application

```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend  
cd frontend
npm start
```

**URLs:**
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

**Login:** `user` / `pass`

---

## 🌱 Seed Database (First Time)

```bash
cd backend
npm run seed
```

**Or manually:**
```javascript
// In browser console after login:
fetch('http://localhost:5000/seed-teams', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
}).then(res => res.json()).then(console.log);
```

---

## 📡 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/login` | User login |
| GET | `/fixtures` | Get upcoming matches |
| GET | `/match/:id` | Get match details |
| GET | `/predict/:matchId` | Get AI prediction |
| POST | `/predictions` | Save prediction |
| GET | `/predictions` | Get saved predictions |
| GET | `/teams` | Get all teams |
| GET | `/teams/:id` | Get specific team |
| POST | `/teams` | Add/update team |
| POST | `/seed-teams` | Seed database |
| POST | `/match-result` | Record match result |
| GET | `/health` | Health check |

**All endpoints except `/login` and `/health` require:**
```
Authorization: Bearer <token>
```

---

## 🧪 Quick Tests (Browser Console)

```javascript
// Get all teams
fetch('http://localhost:5000/teams', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
}).then(res => res.json()).then(console.table);

// Get India stats
fetch('http://localhost:5000/teams/India', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
}).then(res => res.json()).then(console.log);

// Record match
fetch('http://localhost:5000/match-result', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    match_id: 'MATCH_' + Date.now(),
    team1_id: 1, team2_id: 2,
    team1_score: 195, team2_score: 180,
    winner_id: 1, venue: 'Stadium', match_type: 'T20'
  })
}).then(res => res.json()).then(console.log);
```

---

## 📊 Pre-loaded Teams

| ID | Team | Rank | Win % |
|----|------|------|-------|
| 1 | India | 1 | 70.0% |
| 2 | Australia | 2 | 67.6% |
| 3 | England | 3 | 65.7% |
| 4 | New Zealand | 4 | 63.0% |
| 5 | Pakistan | 5 | 59.4% |
| 6 | South Africa | 6 | 59.1% |
| 7 | West Indies | 7 | 53.8% |
| 8 | Bangladesh | 8 | 46.4% |
| 9 | Sri Lanka | 9 | 48.4% |
| 10 | Afghanistan | 10 | 45.0% |

---

## 🗄️ Database Tables

```sql
teams           - Team statistics
match_stats     - Historical matches
head_to_head    - Team vs team records
predictions     - User predictions
users           - User accounts
```

**Location:** `backend/cricket.db`

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port in use | Change PORT in `backend/server.js` |
| Database error | `rm backend/cricket.db` then restart |
| No teams showing | Run `npm run seed` in backend |
| Login fails | Use `user` / `pass` |
| API timeout | Check backend is running on port 5000 |

---

## 📚 Documentation

- **Quick Setup:** `REAL_WORLD_SETUP.md`
- **Full Guide:** `CRICKET_DATABASE_GUIDE.md`
- **Improvements:** `REAL_WORLD_IMPROVEMENTS.md`
- **Main README:** `README.md`
- **Features:** `FEATURES.md`
- **Testing:** `TESTING_CHECKLIST.md`

---

## 🎯 Prediction Algorithm

**Factors (weighted):**
1. Win Percentage (40%)
2. Team Ranking (30%)
3. Recent Form (20%)
4. Head-to-Head (10%)

**Output:**
- Winner prediction
- Win probability (%)
- Confidence score (%)
- Predicted scores
- Analysis factors

---

## 💡 NPM Scripts

```bash
# Backend
npm start     # Start server
npm run seed  # Seed database
npm run dev   # Development mode

# Frontend
npm start     # Start React app
npm run build # Production build
npm test      # Run tests
```

---

## 🌟 Quick Checklist

- [x] Backend running on :5000
- [x] Frontend running on :3000
- [x] Database seeded with teams
- [x] Can login successfully
- [x] Can view fixtures
- [x] Predictions use real data
- [x] Can save predictions
- [x] Can view prediction history

---

## 🚨 Environment Variables

**Backend** (`.env`):
```bash
PORT=5000
SECRET_KEY=your_secret_key
API_TOKEN=your_sportmonks_token
```

**Frontend** (`.env`):
```bash
REACT_APP_API_URL=http://localhost:5000
```

---

## 📞 Quick Help

**Problem:** Teams not in predictions  
**Fix:** Run `npm run seed` in backend directory

**Problem:** Can't connect to backend  
**Fix:** Check backend is running: `http://localhost:5000/health`

**Problem:** Database locked  
**Fix:** Stop all servers, delete `cricket.db`, restart

---

**For full documentation, see:** `CRICKET_DATABASE_GUIDE.md`


