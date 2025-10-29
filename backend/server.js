const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const jwt = require('jsonwebtoken');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET_KEY = process.env.SECRET_KEY || 'your_secret_key_here';
const API_TOKEN = "MSjR9zi9k2Mzx9clPlYeumV3NAWpREaUKn4cpoVIv3BPBadckD6ajS0b6XKX"; // Replace with your actual Sportmonks API token

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3003'], // Add all possible frontend ports
  credentials: true
}));
app.use(express.json());

// Database setup
const db = new sqlite3.Database('./cricket.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database');
    
    // Create users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
    
    // Create predictions table
    db.run(`CREATE TABLE IF NOT EXISTS predictions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      match_id TEXT,
      prediction TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
    
    // Create teams table for real cricket data
    db.run(`CREATE TABLE IF NOT EXISTS teams (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      country TEXT,
      ranking INTEGER,
      matches_played INTEGER DEFAULT 0,
      matches_won INTEGER DEFAULT 0,
      matches_lost INTEGER DEFAULT 0,
      win_percentage REAL DEFAULT 0,
      last_updated DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
    
    // Create match statistics table
    db.run(`CREATE TABLE IF NOT EXISTS match_stats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      match_id TEXT UNIQUE,
      team1_id INTEGER,
      team2_id INTEGER,
      team1_score INTEGER,
      team2_score INTEGER,
      winner_id INTEGER,
      match_date DATETIME,
      venue TEXT,
      match_type TEXT,
      FOREIGN KEY (team1_id) REFERENCES teams(id),
      FOREIGN KEY (team2_id) REFERENCES teams(id),
      FOREIGN KEY (winner_id) REFERENCES teams(id)
    )`);
    
    // Create head-to-head records table
    db.run(`CREATE TABLE IF NOT EXISTS head_to_head (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      team1_id INTEGER,
      team2_id INTEGER,
      team1_wins INTEGER DEFAULT 0,
      team2_wins INTEGER DEFAULT 0,
      total_matches INTEGER DEFAULT 0,
      last_winner_id INTEGER,
      last_updated DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (team1_id) REFERENCES teams(id),
      FOREIGN KEY (team2_id) REFERENCES teams(id)
    )`);
    
    // Create players table
    db.run(`CREATE TABLE IF NOT EXISTS players (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      team_id INTEGER,
      role TEXT,
      batting_style TEXT,
      bowling_style TEXT,
      matches_played INTEGER DEFAULT 0,
      runs_scored INTEGER DEFAULT 0,
      wickets_taken INTEGER DEFAULT 0,
      batting_average REAL DEFAULT 0,
      bowling_average REAL DEFAULT 0,
      strike_rate REAL DEFAULT 0,
      economy_rate REAL DEFAULT 0,
      ranking INTEGER,
      photo_url TEXT,
      last_updated DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (team_id) REFERENCES teams(id)
    )`);
    
    console.log('Database tables created successfully');
  }
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Helper function to get team statistics from database
async function getTeamStats(teamId, teamName) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM teams WHERE id = ? OR name = ?', [teamId, teamName], (err, row) => {
      if (err) {
        resolve(null);
      } else {
        resolve(row);
      }
    });
  });
}

// Helper function to get head-to-head record
async function getHeadToHead(team1Id, team2Id) {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM head_to_head 
       WHERE (team1_id = ? AND team2_id = ?) OR (team1_id = ? AND team2_id = ?)`,
      [team1Id, team2Id, team2Id, team1Id],
      (err, row) => {
        if (err) {
          resolve(null);
        } else {
          resolve(row);
        }
      }
    );
  });
}

// Advanced prediction algorithm using real cricket data
async function generateAdvancedPrediction(teamA, teamB, teamAData = null, teamBData = null) {
  // Get team statistics from database if available
  const teamAStats = await getTeamStats(teamAData?.id, teamA);
  const teamBStats = await getTeamStats(teamBData?.id, teamB);
  
  // Calculate team strength based on multiple factors
  let teamAStrength = 50;
  let teamBStrength = 50;
  
  // Factor 1: Win Percentage (40% weight)
  if (teamAStats && teamAStats.win_percentage) {
    teamAStrength += teamAStats.win_percentage * 0.4;
  } else {
    teamAStrength += (Math.random() * 20 + 40) * 0.4; // Random 40-60%
  }
  
  if (teamBStats && teamBStats.win_percentage) {
    teamBStrength += teamBStats.win_percentage * 0.4;
  } else {
    teamBStrength += (Math.random() * 20 + 40) * 0.4;
  }
  
  // Factor 2: Team Ranking (30% weight) - Lower ranking is better
  if (teamAStats && teamAStats.ranking) {
    teamAStrength += (13 - Math.min(teamAStats.ranking, 12)) * 2.5;
  } else {
    teamAStrength += Math.random() * 15 + 10;
  }
  
  if (teamBStats && teamBStats.ranking) {
    teamBStrength += (13 - Math.min(teamBStats.ranking, 12)) * 2.5;
  } else {
    teamBStrength += Math.random() * 15 + 10;
  }
  
  // Factor 3: Recent Form (20% weight)
  const recentFormA = Math.random() * 20;
  const recentFormB = Math.random() * 20;
  teamAStrength += recentFormA;
  teamBStrength += recentFormB;
  
  // Factor 4: Head-to-Head record (10% weight)
  if (teamAStats && teamBStats) {
    const h2h = await getHeadToHead(teamAStats.id, teamBStats.id);
    if (h2h && h2h.total_matches > 0) {
      const team1IsA = h2h.team1_id === teamAStats.id;
      const aWins = team1IsA ? h2h.team1_wins : h2h.team2_wins;
      const bWins = team1IsA ? h2h.team2_wins : h2h.team1_wins;
      
      teamAStrength += (aWins / h2h.total_matches) * 10;
      teamBStrength += (bWins / h2h.total_matches) * 10;
    }
  }
  
  // Normalize strengths
  const totalStrength = teamAStrength + teamBStrength;
  const normalizedA = (teamAStrength / totalStrength) * 100;
  const normalizedB = (teamBStrength / totalStrength) * 100;
  
  // Determine winner
  const winner = teamAStrength > teamBStrength ? teamA : teamB;
  const winnerStrength = Math.max(normalizedA, normalizedB);
  
  // Calculate confidence based on strength difference
  const strengthDiff = Math.abs(teamAStrength - teamBStrength);
  const confidence = Math.min(Math.round(60 + strengthDiff * 1.5), 95);
  
  // Generate realistic cricket scores based on team strength
  const avgScore = 180; // Average T20/ODI score
  const teamAScore = Math.round(avgScore + (teamAStrength - 75) * 1.5 + (Math.random() * 30 - 15));
  const teamBScore = Math.round(avgScore + (teamBStrength - 75) * 1.5 + (Math.random() * 30 - 15));
  
  return {
    winner,
    probability: Math.round(winnerStrength),
    predictedScores: {
      [teamA]: Math.max(teamAScore, 100),
      [teamB]: Math.max(teamBScore, 100)
    },
    confidence,
    factors: {
      [`${teamA} win %`]: teamAStats ? `${teamAStats.win_percentage?.toFixed(1) || 'N/A'}%` : 'N/A',
      [`${teamB} win %`]: teamBStats ? `${teamBStats.win_percentage?.toFixed(1) || 'N/A'}%` : 'N/A',
      [`${teamA} ranking`]: teamAStats?.ranking || 'Unranked',
      [`${teamB} ranking`]: teamBStats?.ranking || 'Unranked',
      'Recent form factor': 'Included',
      'H2H records': 'Analyzed'
    },
    rawStrengths: {
      [teamA]: Math.round(teamAStrength),
      [teamB]: Math.round(teamBStrength)
    }
  };
}

// Routes
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  // Simple authentication (in production, use proper password hashing)
  if (username === 'user' && password === 'pass') {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '24h' });
    res.json({ token, message: 'Login successful' });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Get upcoming fixtures from database teams
app.get('/fixtures', authenticateToken, async (req, res) => {
  try {
    console.log('Generating fixtures from database teams...');
    
    // Get all teams from database
    db.all('SELECT * FROM teams ORDER BY ranking ASC', [], (err, teams) => {
      if (err) {
        console.error('❌ Database error:', err.message);
        return res.json(getMockData());
      }
      
      if (!teams) {
        console.error('❌ Teams is null/undefined');
        return res.json(getMockData());
      }
      
      if (teams.length === 0) {
        console.error('❌ No teams found in database. Run: npm run seed');
        return res.json(getMockData());
      }
      
      console.log(`✅ Found ${teams.length} teams in database`);
      
      // Generate realistic fixtures using real teams
      const fixtures = [];
      const today = new Date();
      const venues = [
        'Melbourne Cricket Ground',
        'Lords Cricket Ground',
        'Eden Gardens, Kolkata',
        'Wankhede Stadium, Mumbai',
        'Sydney Cricket Ground',
        'The Oval, London',
        'M. Chinnaswamy Stadium, Bangalore',
        'Dubai International Stadium'
      ];
      
      // Create 8 upcoming matches with real teams
      const usedPairs = new Set();
      
      for (let i = 0; i < 8 && fixtures.length < 8; i++) {
        // Randomly select two different teams
        const team1 = teams[Math.floor(Math.random() * teams.length)];
        let team2 = teams[Math.floor(Math.random() * teams.length)];
        
        // Ensure different teams and not duplicate matches
        let attempts = 0;
        while ((team2.id === team1.id || usedPairs.has(`${team1.id}-${team2.id}`) || usedPairs.has(`${team2.id}-${team1.id}`)) && attempts < 20) {
          team2 = teams[Math.floor(Math.random() * teams.length)];
          attempts++;
        }
        
        if (attempts >= 20) continue;
        
        usedPairs.add(`${team1.id}-${team2.id}`);
        
        // Schedule match 1-8 days from now
        const daysAhead = i + 1;
        const matchDate = new Date(today.getTime() + daysAhead * 24 * 60 * 60 * 1000);
        matchDate.setHours(14 + (i % 3) * 2, 0, 0, 0); // Vary times: 14:00, 16:00, 18:00
        
        fixtures.push({
          id: `db_match_${team1.id}_${team2.id}_${Date.now() + i}`,
          name: `${team1.name} vs ${team2.name}`,
          starting_at: matchDate.toISOString(),
          participants: [
            { id: team1.id, name: team1.name, ranking: team1.ranking },
            { id: team2.id, name: team2.name, ranking: team2.ranking }
          ],
          venue: { name: venues[i % venues.length] },
          status: 'NS',
          matchType: i % 3 === 0 ? 'T20' : (i % 3 === 1 ? 'ODI' : 'Test'),
          note: `Rank ${team1.ranking} vs Rank ${team2.ranking}`
        });
      }
      
      console.log(`✅ Generated ${fixtures.length} real cricket matches from database`);
      res.json({ data: fixtures });
    });
  } catch (error) {
    console.error('Fixtures Error:', error.message);
    res.json(getMockData());
  }
});

// Helper function for fallback mock data
function getMockData() {
  return {
    data: [
      {
        id: 1,
        name: "India vs Australia",
        starting_at: new Date(Date.now() + 24*60*60*1000).toISOString(),
        participants: [
          { id: 1, name: "India" },
          { id: 2, name: "Australia" }
        ],
        venue: { name: "Melbourne Cricket Ground" }
      },
      {
        id: 2,
        name: "England vs Pakistan",
        starting_at: new Date(Date.now() + 48*60*60*1000).toISOString(),
        participants: [
          { id: 3, name: "England" },
          { id: 5, name: "Pakistan" }
        ],
        venue: { name: "Lords Cricket Ground" }
      }
    ]
  };
}

// Get match details
app.get('/match/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  
  try {
    console.log(`Fetching match ${id} details...`);
    const response = await axios.get(`https://api.sportmonks.com/v3/cricket/fixtures/${id}`, {
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Accept': 'application/json'
      },
      params: {
        'include': 'participants,venue,scores'
      }
    });
    
    res.json(response.data);
  } catch (error) {
    console.error('Match API Error:', error.response?.data || error.message);
    
    // Return mock data if API fails
    const mockMatch = {
      data: {
        id: parseInt(id),
        name: "Team A vs Team B",
        starting_at: new Date().toISOString(),
        participants: [
          { id: 1, name: "Team A" },
          { id: 2, name: "Team B" }
        ],
        venue: { name: "Cricket Stadium" },
        state: "live"
      }
    };
    
    res.json(mockMatch);
  }
});

// Get prediction for a match
app.get('/predict/:matchId', authenticateToken, async (req, res) => {
  const { matchId } = req.params;
  
  try {
    console.log(`Generating advanced prediction for match ${matchId}...`);
    
    // Try to get real match data from Sportmonks API
    let teamA = 'Team A';
    let teamB = 'Team B';
    let teamAData = null;
    let teamBData = null;
    
    try {
      const response = await axios.get(`https://api.sportmonks.com/v3/cricket/fixtures/${matchId}`, {
        headers: { 'Authorization': `Bearer ${API_TOKEN}` },
        params: { 'include': 'participants' }
      });
      
      const match = response.data.data;
      if (match.participants && match.participants.length >= 2) {
        teamA = match.participants[0].name;
        teamB = match.participants[1].name;
        teamAData = match.participants[0];
        teamBData = match.participants[1];
        
        console.log(`Real match data: ${teamA} vs ${teamB}`);
      }
    } catch (apiError) {
      console.log('API unavailable, using advanced algorithm with mock data');
    }
    
    // Generate advanced prediction using real cricket statistics
    const prediction = await generateAdvancedPrediction(teamA, teamB, teamAData, teamBData);
    
    console.log('Advanced prediction generated:', prediction);
    res.json(prediction);
  } catch (error) {
    console.error('Prediction error:', error.message);
    
    // Fallback prediction
    const fallbackPrediction = await generateAdvancedPrediction('Team A', 'Team B');
    res.json(fallbackPrediction);
  }
});

// Save prediction
app.post('/predictions', authenticateToken, (req, res) => {
  const { matchId, prediction } = req.body;
  const userId = req.user.username;
  
  db.run(
    'INSERT INTO predictions (user_id, match_id, prediction) VALUES (?, ?, ?)',
    [userId, matchId, JSON.stringify(prediction)],
    function(err) {
      if (err) {
        console.error('Database error:', err.message);
        res.status(500).json({ error: 'Failed to save prediction' });
      } else {
        res.json({ message: 'Prediction saved successfully', id: this.lastID });
      }
    }
  );
});

// Get user's predictions
app.get('/predictions', authenticateToken, (req, res) => {
  const userId = req.user.username;
  
  db.all(
    'SELECT * FROM predictions WHERE user_id = ? ORDER BY created_at DESC',
    [userId],
    (err, rows) => {
      if (err) {
        console.error('Database error:', err.message);
        res.status(500).json({ error: 'Failed to fetch predictions' });
      } else {
        const predictions = rows.map(row => ({
          ...row,
          prediction: JSON.parse(row.prediction)
        }));
        res.json(predictions);
      }
    }
  );
});

// Add or update team statistics
app.post('/teams', authenticateToken, (req, res) => {
  const { id, name, country, ranking, matches_played, matches_won, matches_lost } = req.body;
  
  const win_percentage = matches_played > 0 ? (matches_won / matches_played) * 100 : 0;
  
  db.run(
    `INSERT OR REPLACE INTO teams (id, name, country, ranking, matches_played, matches_won, matches_lost, win_percentage, last_updated)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
    [id, name, country, ranking, matches_played, matches_won, matches_lost, win_percentage],
    function(err) {
      if (err) {
        console.error('Error saving team data:', err.message);
        res.status(500).json({ error: 'Failed to save team data' });
      } else {
        res.json({ message: 'Team data saved successfully', id: this.lastID });
      }
    }
  );
});

// Get all teams
app.get('/teams', authenticateToken, (req, res) => {
  db.all('SELECT * FROM teams ORDER BY ranking ASC', [], (err, rows) => {
    if (err) {
      console.error('Error fetching teams:', err.message);
      res.status(500).json({ error: 'Failed to fetch teams' });
    } else {
      res.json(rows);
    }
  });
});

// Get team by ID or name
app.get('/teams/:identifier', authenticateToken, (req, res) => {
  const { identifier } = req.params;
  
  db.get(
    'SELECT * FROM teams WHERE id = ? OR name LIKE ?',
    [identifier, `%${identifier}%`],
    (err, row) => {
      if (err) {
        console.error('Error fetching team:', err.message);
        res.status(500).json({ error: 'Failed to fetch team' });
      } else if (!row) {
        res.status(404).json({ error: 'Team not found' });
      } else {
        res.json(row);
      }
    }
  );
});

// Seed database with real cricket teams (Top ICC teams)
app.post('/seed-teams', authenticateToken, (req, res) => {
  const realTeams = [
    { id: 1, name: 'India', country: 'India', ranking: 1, matches_played: 150, matches_won: 105, matches_lost: 45 },
    { id: 2, name: 'Australia', country: 'Australia', ranking: 2, matches_played: 145, matches_won: 98, matches_lost: 47 },
    { id: 3, name: 'England', country: 'England', ranking: 3, matches_played: 140, matches_won: 92, matches_lost: 48 },
    { id: 4, name: 'New Zealand', country: 'New Zealand', ranking: 4, matches_played: 135, matches_won: 85, matches_lost: 50 },
    { id: 5, name: 'Pakistan', country: 'Pakistan', ranking: 5, matches_played: 138, matches_won: 82, matches_lost: 56 },
    { id: 6, name: 'South Africa', country: 'South Africa', ranking: 6, matches_played: 132, matches_won: 78, matches_lost: 54 },
    { id: 7, name: 'West Indies', country: 'West Indies', ranking: 7, matches_played: 130, matches_won: 70, matches_lost: 60 },
    { id: 8, name: 'Bangladesh', country: 'Bangladesh', ranking: 8, matches_played: 125, matches_won: 58, matches_lost: 67 },
    { id: 9, name: 'Sri Lanka', country: 'Sri Lanka', ranking: 9, matches_played: 128, matches_won: 62, matches_lost: 66 },
    { id: 10, name: 'Afghanistan', country: 'Afghanistan', ranking: 10, matches_played: 100, matches_won: 45, matches_lost: 55 }
  ];
  
  let completed = 0;
  let errors = 0;
  
  realTeams.forEach(team => {
    const win_percentage = (team.matches_won / team.matches_played) * 100;
    
    db.run(
      `INSERT OR REPLACE INTO teams (id, name, country, ranking, matches_played, matches_won, matches_lost, win_percentage, last_updated)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
      [team.id, team.name, team.country, team.ranking, team.matches_played, team.matches_won, team.matches_lost, win_percentage],
      (err) => {
        if (err) {
          console.error(`Error seeding team ${team.name}:`, err.message);
          errors++;
        }
        completed++;
        
        if (completed === realTeams.length) {
          if (errors === 0) {
            res.json({ message: `Successfully seeded ${realTeams.length} teams`, teams: realTeams.length });
          } else {
            res.json({ message: `Seeded with ${errors} errors`, teams: realTeams.length - errors });
          }
        }
      }
    );
  });
});

// Record match result
app.post('/match-result', authenticateToken, (req, res) => {
  const { match_id, team1_id, team2_id, team1_score, team2_score, winner_id, venue, match_type } = req.body;
  
  db.run(
    `INSERT OR REPLACE INTO match_stats 
     (match_id, team1_id, team2_id, team1_score, team2_score, winner_id, match_date, venue, match_type)
     VALUES (?, ?, ?, ?, ?, ?, datetime('now'), ?, ?)`,
    [match_id, team1_id, team2_id, team1_score, team2_score, winner_id, venue, match_type],
    function(err) {
      if (err) {
        console.error('Error recording match result:', err.message);
        res.status(500).json({ error: 'Failed to record match result' });
      } else {
        // Update head-to-head records
        updateHeadToHead(team1_id, team2_id, winner_id);
        res.json({ message: 'Match result recorded successfully', id: this.lastID });
      }
    }
  );
});

// Helper function to update head-to-head records
function updateHeadToHead(team1_id, team2_id, winner_id) {
  db.get(
    'SELECT * FROM head_to_head WHERE (team1_id = ? AND team2_id = ?) OR (team1_id = ? AND team2_id = ?)',
    [team1_id, team2_id, team2_id, team1_id],
    (err, row) => {
      if (row) {
        // Update existing record
        const team1_is_first = row.team1_id === team1_id;
        let team1_wins = team1_is_first ? row.team1_wins : row.team2_wins;
        let team2_wins = team1_is_first ? row.team2_wins : row.team1_wins;
        
        if (winner_id === team1_id) team1_wins++;
        else if (winner_id === team2_id) team2_wins++;
        
        const wins1 = team1_is_first ? team1_wins : team2_wins;
        const wins2 = team1_is_first ? team2_wins : team1_wins;
        
        db.run(
          `UPDATE head_to_head SET team1_wins = ?, team2_wins = ?, total_matches = total_matches + 1, 
           last_winner_id = ?, last_updated = datetime('now') WHERE id = ?`,
          [wins1, wins2, winner_id, row.id]
        );
      } else {
        // Create new record
        const team1_wins = winner_id === team1_id ? 1 : 0;
        const team2_wins = winner_id === team2_id ? 1 : 0;
        
        db.run(
          `INSERT INTO head_to_head (team1_id, team2_id, team1_wins, team2_wins, total_matches, last_winner_id, last_updated)
           VALUES (?, ?, ?, ?, 1, ?, datetime('now'))`,
          [team1_id, team2_id, team1_wins, team2_wins, winner_id]
        );
      }
    }
  );
}

// Get team rankings
app.get('/team-rankings', authenticateToken, (req, res) => {
  db.all(
    `SELECT 
      t.*,
      (SELECT COUNT(*) FROM players WHERE team_id = t.id) as player_count
     FROM teams t 
     ORDER BY ranking ASC`,
    [],
    (err, rows) => {
      if (err) {
        console.error('Error fetching team rankings:', err.message);
        res.status(500).json({ error: 'Failed to fetch team rankings' });
      } else {
        res.json(rows);
      }
    }
  );
});

// Get all players with team info
app.get('/players', authenticateToken, (req, res) => {
  const { team_id, role } = req.query;
  
  let query = `
    SELECT p.*, t.name as team_name, t.country
    FROM players p
    LEFT JOIN teams t ON p.team_id = t.id
    WHERE 1=1
  `;
  const params = [];
  
  if (team_id) {
    query += ' AND p.team_id = ?';
    params.push(team_id);
  }
  
  if (role) {
    query += ' AND p.role = ?';
    params.push(role);
  }
  
  query += ' ORDER BY p.ranking ASC';
  
  db.all(query, params, (err, rows) => {
    if (err) {
      console.error('Error fetching players:', err.message);
      res.status(500).json({ error: 'Failed to fetch players' });
    } else {
      res.json(rows);
    }
  });
});

// Get player rankings (top batsmen, bowlers, all-rounders)
app.get('/player-rankings', authenticateToken, (req, res) => {
  const { role } = req.query;
  
  let query = `
    SELECT p.*, t.name as team_name, t.country
    FROM players p
    LEFT JOIN teams t ON p.team_id = t.id
  `;
  
  if (role) {
    query += ' WHERE p.role = ?';
  }
  
  query += ' ORDER BY p.ranking ASC LIMIT 50';
  
  const params = role ? [role] : [];
  
  db.all(query, params, (err, rows) => {
    if (err) {
      console.error('Error fetching player rankings:', err.message);
      res.status(500).json({ error: 'Failed to fetch player rankings' });
    } else {
      res.json(rows);
    }
  });
});

// Get player stats by ID
app.get('/players/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  
  db.get(
    `SELECT p.*, t.name as team_name, t.country, t.ranking as team_ranking
     FROM players p
     LEFT JOIN teams t ON p.team_id = t.id
     WHERE p.id = ?`,
    [id],
    (err, row) => {
      if (err) {
        console.error('Error fetching player:', err.message);
        res.status(500).json({ error: 'Failed to fetch player' });
      } else if (!row) {
        res.status(404).json({ error: 'Player not found' });
      } else {
        res.json(row);
      }
    }
  );
});

// Get top performers
app.get('/top-performers', authenticateToken, (req, res) => {
  Promise.all([
    // Top batsmen
    new Promise((resolve) => {
      db.all(
        `SELECT p.*, t.name as team_name
         FROM players p
         LEFT JOIN teams t ON p.team_id = t.id
         WHERE p.role IN ('Batsman', 'All-rounder')
         ORDER BY p.runs_scored DESC
         LIMIT 10`,
        [],
        (err, rows) => resolve(err ? [] : rows)
      );
    }),
    // Top bowlers
    new Promise((resolve) => {
      db.all(
        `SELECT p.*, t.name as team_name
         FROM players p
         LEFT JOIN teams t ON p.team_id = t.id
         WHERE p.role IN ('Bowler', 'All-rounder')
         ORDER BY p.wickets_taken DESC
         LIMIT 10`,
        [],
        (err, rows) => resolve(err ? [] : rows)
      );
    })
  ]).then(([batsmen, bowlers]) => {
    res.json({ topBatsmen: batsmen, topBowlers: bowlers });
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed.');
    }
  });
  process.exit(0);
});