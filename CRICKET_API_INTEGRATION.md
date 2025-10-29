# 🌐 Real Cricket API Integration Guide

## 🏏 Available Cricket APIs

Your app is ready to connect to real cricket data! Here are the best options:

---

## ✅ **Option 1: CricAPI (Recommended - FREE)**

**Best for:** Real-time cricket data, free tier available

### Setup:

1. **Get API Key:**
   - Visit: https://www.cricapi.com/
   - Sign up for free account
   - Get your API key

2. **Update Backend:**

```javascript
// In backend/server.js, line 10, replace with:
const API_TOKEN = "YOUR_CRICAPI_KEY_HERE";
const API_BASE_URL = "https://api.cricapi.com/v1";
```

3. **Update Fixtures Endpoint:**

```javascript
// Get upcoming fixtures from CricAPI
app.get('/fixtures', authenticateToken, async (req, res) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/matches`, {
      params: {
        apikey: API_TOKEN,
        offset: 0
      }
    });
    
    // Transform CricAPI data to our format
    const matches = response.data.data.map(match => ({
      id: match.id,
      name: `${match.teams[0]} vs ${match.teams[1]}`,
      starting_at: match.dateTimeGMT,
      participants: [
        { id: 1, name: match.teams[0] },
        { id: 2, name: match.teams[1] }
      ],
      venue: { name: match.venue },
      status: match.matchType,
      matchType: match.matchType
    }));
    
    res.json({ data: matches });
  } catch (error) {
    console.error('CricAPI Error:', error.message);
    // Fallback to mock data
    res.json(mockData);
  }
});
```

**Free Tier:**
- 100 API calls/day
- Live scores
- Match schedules
- Player stats

---

## ✅ **Option 2: Cricbuzz Unofficial API (FREE)**

**Best for:** Live scores, no API key needed

### NPM Package:

```bash
npm install cricbuzz-api
```

### Implementation:

```javascript
const cricbuzz = require('cricbuzz-api');

// Get live matches
app.get('/fixtures', authenticateToken, async (req, res) => {
  try {
    const matches = await cricbuzz.getLiveMatches();
    
    const formattedMatches = matches.map(match => ({
      id: match.matchId,
      name: `${match.team1.name} vs ${match.team2.name}`,
      starting_at: match.startTime,
      participants: [
        { id: match.team1.id, name: match.team1.name },
        { id: match.team2.id, name: match.team2.name }
      ],
      venue: { name: match.venue },
      status: match.status
    }));
    
    res.json({ data: formattedMatches });
  } catch (error) {
    console.error('Cricbuzz Error:', error.message);
    res.json(mockData);
  }
});
```

---

## ✅ **Option 3: Sportmonks (Current - PAID)**

You already have Sportmonks configured! Your API token:
```
MSjR9zi9k2Mzx9clPlYeumV3NAWpREaUKn4cpoVIv3BPBadckD6ajS0b6XKX
```

**Check if it's working:**

Open browser console (F12) and run:

```javascript
fetch('http://localhost:5000/fixtures', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
})
.then(res => res.json())
.then(data => {
  console.log('API Response:', data);
  if (data.data && data.data[0]?.participants) {
    console.log('✅ Real API working!');
  } else {
    console.log('⚠️ Using mock data');
  }
});
```

---

## 🚀 **Quick Implementation: CricAPI (Easiest)**

### Step 1: Get Free API Key

Visit: https://www.cricapi.com/
- Sign up (free)
- Copy your API key

### Step 2: Install Package

```bash
cd backend
npm install axios
```

### Step 3: Create New API Integration File

Create `backend/cricket-api.js`:

```javascript
const axios = require('axios');

const CRICAPI_KEY = 'YOUR_API_KEY_HERE';
const CRICAPI_BASE = 'https://api.cricapi.com/v1';

// Get current matches
async function getCurrentMatches() {
  try {
    const response = await axios.get(`${CRICAPI_BASE}/currentMatches`, {
      params: { apikey: CRICAPI_KEY, offset: 0 }
    });
    return response.data.data || [];
  } catch (error) {
    console.error('CricAPI Error:', error.message);
    return [];
  }
}

// Get match info
async function getMatchInfo(matchId) {
  try {
    const response = await axios.get(`${CRICAPI_BASE}/match_info`, {
      params: { apikey: CRICAPI_KEY, id: matchId }
    });
    return response.data.data;
  } catch (error) {
    console.error('CricAPI Error:', error.message);
    return null;
  }
}

// Get match score
async function getMatchScore(matchId) {
  try {
    const response = await axios.get(`${CRICAPI_BASE}/match_scorecard`, {
      params: { apikey: CRICAPI_KEY, id: matchId }
    });
    return response.data.data;
  } catch (error) {
    console.error('CricAPI Error:', error.message);
    return null;
  }
}

module.exports = {
  getCurrentMatches,
  getMatchInfo,
  getMatchScore
};
```

### Step 4: Update server.js

```javascript
// At the top of server.js
const cricketAPI = require('./cricket-api');

// Update fixtures endpoint
app.get('/fixtures', authenticateToken, async (req, res) => {
  try {
    console.log('Fetching real cricket matches...');
    const matches = await cricketAPI.getCurrentMatches();
    
    if (matches && matches.length > 0) {
      const formattedMatches = matches.map(match => ({
        id: match.id,
        name: match.name || `${match.teams[0]} vs ${match.teams[1]}`,
        starting_at: match.dateTimeGMT,
        participants: [
          { id: 1, name: match.teams[0] },
          { id: 2, name: match.teams[1] }
        ],
        venue: { name: match.venue || 'TBD' },
        status: match.status,
        matchType: match.matchType
      }));
      
      console.log(`✅ Found ${formattedMatches.length} real matches`);
      res.json({ data: formattedMatches });
    } else {
      console.log('⚠️ No matches found, using mock data');
      res.json(mockData);
    }
  } catch (error) {
    console.error('API Error:', error.message);
    res.json(mockData);
  }
});
```

---

## 🎯 **Quick Test Script**

Save this as `backend/test-api.js`:

```javascript
const axios = require('axios');

// Test CricAPI
async function testCricAPI() {
  const API_KEY = 'YOUR_KEY_HERE';
  
  try {
    const response = await axios.get('https://api.cricapi.com/v1/currentMatches', {
      params: { apikey: API_KEY, offset: 0 }
    });
    
    console.log('✅ CricAPI Working!');
    console.log('Matches found:', response.data.data.length);
    console.log('\nFirst match:', response.data.data[0]);
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testCricAPI();
```

Run test:
```bash
node test-api.js
```

---

## 📊 **API Comparison**

| API | Free Tier | Live Scores | Match Schedule | Player Stats | API Key Required |
|-----|-----------|-------------|----------------|--------------|------------------|
| **CricAPI** | ✅ 100/day | ✅ | ✅ | ✅ | Yes (Free) |
| **Cricbuzz** | ✅ Unlimited | ✅ | ✅ | ✅ | No |
| **Sportmonks** | ❌ Paid | ✅ | ✅ | ✅ | Yes (Paid) |
| **RapidAPI Cricket** | ✅ 100/day | ✅ | ✅ | ✅ | Yes (Free) |

---

## 🔥 **Recommended: RapidAPI Cricket Live (FREE)**

### Setup:

1. Go to: https://rapidapi.com/cricketapi/api/cricket-live-data/
2. Sign up (FREE)
3. Subscribe to FREE plan
4. Copy API key

### Installation:

```bash
npm install axios
```

### Code:

```javascript
// backend/server.js
const RAPIDAPI_KEY = 'YOUR_RAPIDAPI_KEY';
const RAPIDAPI_HOST = 'cricket-live-data.p.rapidapi.com';

app.get('/fixtures', authenticateToken, async (req, res) => {
  try {
    const response = await axios.get('https://cricket-live-data.p.rapidapi.com/fixtures', {
      headers: {
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': RAPIDAPI_HOST
      }
    });
    
    const matches = response.data.results.map(match => ({
      id: match.id,
      name: `${match.home.name} vs ${match.away.name}`,
      starting_at: match.start_date,
      participants: [
        { id: match.home.id, name: match.home.name },
        { id: match.away.id, name: match.away.name }
      ],
      venue: { name: match.venue },
      status: match.status
    }));
    
    res.json({ data: matches });
  } catch (error) {
    console.error('API Error:', error.message);
    res.json(mockData);
  }
});
```

---

## 🎮 **Using Your Seeded Database**

You already have real team data in your database! To use it:

```javascript
// Get fixtures with database teams
app.get('/fixtures', authenticateToken, async (req, res) => {
  try {
    // Get teams from database
    db.all('SELECT * FROM teams ORDER BY ranking ASC LIMIT 10', [], (err, teams) => {
      if (err || !teams) {
        return res.json(mockData);
      }
      
      // Create realistic fixtures from database teams
      const fixtures = [];
      const today = new Date();
      
      // Create 5 upcoming matches
      for (let i = 0; i < 5; i++) {
        const team1 = teams[Math.floor(Math.random() * teams.length)];
        let team2 = teams[Math.floor(Math.random() * teams.length)];
        
        // Ensure different teams
        while (team2.id === team1.id) {
          team2 = teams[Math.floor(Math.random() * teams.length)];
        }
        
        const matchDate = new Date(today.getTime() + (i + 1) * 24 * 60 * 60 * 1000);
        
        fixtures.push({
          id: `match_${i + 1}`,
          name: `${team1.name} vs ${team2.name}`,
          starting_at: matchDate.toISOString(),
          participants: [
            { id: team1.id, name: team1.name },
            { id: team2.id, name: team2.name }
          ],
          venue: { name: `Cricket Stadium ${i + 1}` },
          status: 'NS',
          matchType: 'T20'
        });
      }
      
      console.log(`✅ Generated ${fixtures.length} matches from database teams`);
      res.json({ data: fixtures });
    });
  } catch (error) {
    console.error('Error:', error.message);
    res.json(mockData);
  }
});
```

---

## 🚀 **Ready-to-Use Solution**

I'll create a complete integration file for you. Choose:

1. **CricAPI** (Free, 100 calls/day)
2. **RapidAPI** (Free, 100 calls/day, better data)
3. **Database Teams** (Already working, use your seeded data)

Which would you like me to implement?

---

## 📞 **Next Steps:**

1. Choose an API (I recommend CricAPI or Database Teams)
2. I'll update your code
3. Restart backend
4. See REAL cricket matches!

**Which API would you like to use?**


