/**
 * Database Seeding Script
 * Run this script to populate the database with real cricket team data
 * 
 * Usage: node seed-database.js
 */

const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./cricket.db', (err) => {
  if (err) {
    console.error('❌ Error opening database:', err.message);
    process.exit(1);
  } else {
    console.log('✅ Connected to SQLite database');
  }
});

// Create tables if they don't exist
function createTables() {
  return new Promise((resolve, reject) => {
    console.log('📋 Creating database tables...\n');
    
    // Create teams table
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
    )`, (err) => {
      if (err) {
        console.error('❌ Error creating teams table:', err.message);
        reject(err);
        return;
      }
      
      // Create match_stats table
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
      )`, (err) => {
        if (err) {
          console.error('❌ Error creating match_stats table:', err.message);
          reject(err);
          return;
        }
        
        // Create head_to_head table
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
        )`, (err) => {
          if (err) {
            console.error('❌ Error creating head_to_head table:', err.message);
            reject(err);
            return;
          }
          
          console.log('✅ Database tables created successfully\n');
          resolve();
        });
      });
    });
  });
}

// Real cricket teams data (Top 10 ICC teams)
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

// Sample head-to-head records for realistic predictions
const headToHeadData = [
  { team1_id: 1, team2_id: 2, team1_wins: 12, team2_wins: 15, total_matches: 27, last_winner_id: 2 }, // India vs Australia
  { team1_id: 1, team2_id: 3, team1_wins: 18, team2_wins: 14, total_matches: 32, last_winner_id: 1 }, // India vs England
  { team1_id: 1, team2_id: 5, team1_wins: 22, team2_wins: 18, total_matches: 40, last_winner_id: 1 }, // India vs Pakistan
  { team1_id: 2, team2_id: 3, team1_wins: 20, team2_wins: 17, total_matches: 37, last_winner_id: 2 }, // Australia vs England
  { team1_id: 2, team2_id: 4, team1_wins: 14, team2_wins: 11, total_matches: 25, last_winner_id: 2 }, // Australia vs New Zealand
  { team1_id: 3, team2_id: 4, team1_wins: 13, team2_wins: 10, total_matches: 23, last_winner_id: 3 }, // England vs New Zealand
  { team1_id: 5, team2_id: 6, team1_wins: 15, team2_wins: 12, total_matches: 27, last_winner_id: 5 }, // Pakistan vs South Africa
];

// Sample match results
const sampleMatches = [
  { match_id: 'IND_VS_AUS_2024_01', team1_id: 1, team2_id: 2, team1_score: 195, team2_score: 182, winner_id: 1, venue: 'Mumbai Stadium', match_type: 'T20' },
  { match_id: 'ENG_VS_NZ_2024_01', team1_id: 3, team2_id: 4, team1_score: 210, team2_score: 208, winner_id: 3, venue: 'Lords', match_type: 'ODI' },
  { match_id: 'PAK_VS_SA_2024_01', team1_id: 5, team2_id: 6, team1_score: 175, team2_score: 180, winner_id: 6, venue: 'Karachi Stadium', match_type: 'T20' },
];

// Seed teams
function seedTeams() {
  return new Promise((resolve, reject) => {
    console.log('\n📊 Seeding teams...');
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
            console.error(`   ❌ Error seeding ${team.name}:`, err.message);
            errors++;
          } else {
            console.log(`   ✅ ${team.name} (Rank ${team.ranking}, Win Rate: ${win_percentage.toFixed(1)}%)`);
          }
          completed++;

          if (completed === realTeams.length) {
            console.log(`\n✅ Teams seeded: ${realTeams.length - errors}/${realTeams.length}`);
            if (errors === 0) resolve();
            else reject(new Error(`${errors} errors occurred`));
          }
        }
      );
    });
  });
}

// Seed head-to-head records
function seedHeadToHead() {
  return new Promise((resolve, reject) => {
    console.log('\n🤝 Seeding head-to-head records...');
    let completed = 0;
    let errors = 0;

    headToHeadData.forEach(h2h => {
      db.run(
        `INSERT OR REPLACE INTO head_to_head (team1_id, team2_id, team1_wins, team2_wins, total_matches, last_winner_id, last_updated)
         VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`,
        [h2h.team1_id, h2h.team2_id, h2h.team1_wins, h2h.team2_wins, h2h.total_matches, h2h.last_winner_id],
        (err) => {
          if (err) {
            console.error(`   ❌ Error seeding H2H:`, err.message);
            errors++;
          } else {
            const team1 = realTeams.find(t => t.id === h2h.team1_id)?.name || 'Team1';
            const team2 = realTeams.find(t => t.id === h2h.team2_id)?.name || 'Team2';
            console.log(`   ✅ ${team1} vs ${team2}: ${h2h.team1_wins}-${h2h.team2_wins}`);
          }
          completed++;

          if (completed === headToHeadData.length) {
            console.log(`\n✅ H2H records seeded: ${headToHeadData.length - errors}/${headToHeadData.length}`);
            if (errors === 0) resolve();
            else reject(new Error(`${errors} errors occurred`));
          }
        }
      );
    });
  });
}

// Seed sample matches
function seedMatches() {
  return new Promise((resolve, reject) => {
    console.log('\n🏏 Seeding sample matches...');
    let completed = 0;
    let errors = 0;

    sampleMatches.forEach(match => {
      db.run(
        `INSERT OR REPLACE INTO match_stats (match_id, team1_id, team2_id, team1_score, team2_score, winner_id, match_date, venue, match_type)
         VALUES (?, ?, ?, ?, ?, ?, datetime('now'), ?, ?)`,
        [match.match_id, match.team1_id, match.team2_id, match.team1_score, match.team2_score, match.winner_id, match.venue, match.match_type],
        (err) => {
          if (err) {
            console.error(`   ❌ Error seeding match:`, err.message);
            errors++;
          } else {
            const team1 = realTeams.find(t => t.id === match.team1_id)?.name || 'Team1';
            const team2 = realTeams.find(t => t.id === match.team2_id)?.name || 'Team2';
            console.log(`   ✅ ${team1} ${match.team1_score} vs ${team2} ${match.team2_score} at ${match.venue}`);
          }
          completed++;

          if (completed === sampleMatches.length) {
            console.log(`\n✅ Matches seeded: ${sampleMatches.length - errors}/${sampleMatches.length}`);
            if (errors === 0) resolve();
            else reject(new Error(`${errors} errors occurred`));
          }
        }
      );
    });
  });
}

// Main seeding function
async function seedDatabase() {
  console.log('🌱 Starting database seeding...');
  console.log('=' .repeat(50));

  try {
    await createTables();
    await seedTeams();
    await seedHeadToHead();
    await seedMatches();

    console.log('\n' + '='.repeat(50));
    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📈 Summary:');
    console.log(`   • ${realTeams.length} cricket teams`);
    console.log(`   • ${headToHeadData.length} head-to-head records`);
    console.log(`   • ${sampleMatches.length} sample matches`);
    console.log('\n✅ Your database is ready for real-world predictions!');
    console.log('\n💡 Next steps:');
    console.log('   1. Start the backend: npm start');
    console.log('   2. Start the frontend: cd ../frontend && npm start');
    console.log('   3. Login and view predictions!');
    
    db.close((err) => {
      if (err) {
        console.error('Error closing database:', err.message);
      }
      process.exit(0);
    });
  } catch (error) {
    console.error('\n❌ Seeding failed:', error.message);
    db.close();
    process.exit(1);
  }
}

// Run the seeding
seedDatabase();

