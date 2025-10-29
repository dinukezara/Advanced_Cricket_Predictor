/**
 * Player Database Seeding Script
 * Adds real cricket players with statistics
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

// Real cricket players data (Top players from each team)
const realPlayers = [
  // India (team_id: 1)
  { name: 'Virat Kohli', team_id: 1, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: 'Right-arm medium', matches_played: 274, runs_scored: 13848, wickets_taken: 4, batting_average: 58.18, bowling_average: 166.25, strike_rate: 93.54, economy_rate: 6.45, ranking: 1, photo_url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&h=150&fit=crop&crop=faces' },
  { name: 'Rohit Sharma', team_id: 1, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: 'Right-arm offbreak', matches_played: 251, runs_scored: 10709, wickets_taken: 8, batting_average: 49.12, bowling_average: 61.25, strike_rate: 89.32, economy_rate: 5.56, ranking: 4, photo_url: 'https://images.unsplash.com/photo-1512719994953-eabf50895df7?w=150&h=150&fit=crop&crop=faces' },
  { name: 'Jasprit Bumrah', team_id: 1, role: 'Bowler', batting_style: 'Right-hand bat', bowling_style: 'Right-arm fast', matches_played: 143, runs_scored: 156, wickets_taken: 297, batting_average: 6.00, bowling_average: 24.06, strike_rate: 54.0, economy_rate: 4.63, ranking: 2, photo_url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&h=150&fit=crop&crop=faces' },
  { name: 'Ravindra Jadeja', team_id: 1, role: 'All-rounder', batting_style: 'Left-hand bat', bowling_style: 'Slow left-arm orthodox', matches_played: 185, runs_scored: 2756, wickets_taken: 220, batting_average: 32.06, bowling_average: 36.82, strike_rate: 87.13, economy_rate: 4.92, ranking: 5, photo_url: 'https://images.unsplash.com/photo-1593766787879-e8c78e09cec8?w=150&h=150&fit=crop&crop=faces' },
  { name: 'KL Rahul', team_id: 1, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: null, matches_played: 155, runs_scored: 5987, wickets_taken: 0, batting_average: 44.96, bowling_average: 0, strike_rate: 89.34, economy_rate: 0, ranking: 12, photo_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=150&fit=crop&crop=faces' },
  
  // Australia (team_id: 2)
  { name: 'Steve Smith', team_id: 2, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: 'Leg break', matches_played: 158, runs_scored: 5271, wickets_taken: 30, batting_average: 43.34, bowling_average: 43.80, strike_rate: 87.22, economy_rate: 5.23, ranking: 3, photo_url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=150&h=150&fit=crop&crop=faces' },
  { name: 'Pat Cummins', team_id: 2, role: 'Bowler', batting_style: 'Right-hand bat', bowling_style: 'Right-arm fast', matches_played: 122, runs_scored: 768, wickets_taken: 256, batting_average: 14.21, bowling_average: 25.99, strike_rate: 92.45, economy_rate: 4.98, ranking: 1, photo_url: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=150&h=150&fit=crop&crop=faces' },
  { name: 'David Warner', team_id: 2, role: 'Batsman', batting_style: 'Left-hand bat', bowling_style: 'Leg break googly', matches_played: 168, runs_scored: 6932, wickets_taken: 1, batting_average: 45.30, bowling_average: 117.00, strike_rate: 95.43, economy_rate: 7.96, ranking: 8, photo_url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&h=150&fit=crop&crop=top' },
  { name: 'Glenn Maxwell', team_id: 2, role: 'All-rounder', batting_style: 'Right-hand bat', bowling_style: 'Right-arm offbreak', matches_played: 136, runs_scored: 3758, wickets_taken: 55, batting_average: 33.39, bowling_average: 44.13, strike_rate: 124.21, economy_rate: 5.28, ranking: 8, photo_url: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=150&h=150&fit=crop&crop=faces' },
  { name: 'Mitchell Starc', team_id: 2, role: 'Bowler', batting_style: 'Left-hand bat', bowling_style: 'Left-arm fast', matches_played: 119, runs_scored: 709, wickets_taken: 251, batting_average: 14.86, bowling_average: 27.00, strike_rate: 78.43, economy_rate: 5.22, ranking: 4, photo_url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&h=150&fit=crop&crop=top' },
  
  // England (team_id: 3)
  { name: 'Joe Root', team_id: 3, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: 'Right-arm offbreak', matches_played: 166, runs_scored: 6636, wickets_taken: 31, batting_average: 47.76, bowling_average: 47.35, strike_rate: 88.12, economy_rate: 5.32, ranking: 2, photo_url: 'https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=150&h=150&fit=crop&crop=faces' },
  { name: 'Ben Stokes', team_id: 3, role: 'All-rounder', batting_style: 'Left-hand bat', bowling_style: 'Right-arm fast-medium', matches_played: 123, runs_scored: 3199, wickets_taken: 138, batting_average: 38.54, bowling_average: 35.34, strike_rate: 94.23, economy_rate: 5.73, ranking: 1, photo_url: 'https://images.unsplash.com/photo-1512719994953-eabf50895df7?w=150&h=150&fit=crop&crop=top' },
  { name: 'Jos Buttler', team_id: 3, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: null, matches_played: 189, runs_scored: 5187, wickets_taken: 0, batting_average: 40.85, bowling_average: 0, strike_rate: 119.05, economy_rate: 0, ranking: 6, photo_url: 'https://images.unsplash.com/photo-1593766787879-e8c78e09cec8?w=150&h=150&fit=crop&crop=top' },
  { name: 'Jofra Archer', team_id: 3, role: 'Bowler', batting_style: 'Right-hand bat', bowling_style: 'Right-arm fast', matches_played: 72, runs_scored: 346, wickets_taken: 156, batting_average: 12.00, bowling_average: 23.65, strike_rate: 98.45, economy_rate: 5.43, ranking: 7, photo_url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=150&h=150&fit=crop&crop=top' },
  { name: 'Jonny Bairstow', team_id: 3, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: 'Right-arm medium', matches_played: 108, runs_scored: 3780, wickets_taken: 0, batting_average: 47.22, bowling_average: 0, strike_rate: 104.67, economy_rate: 0, ranking: 15, photo_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=150&fit=crop&crop=top' },
  
  // New Zealand (team_id: 4)
  { name: 'Kane Williamson', team_id: 4, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: 'Right-arm offbreak', matches_played: 167, runs_scored: 6857, wickets_taken: 40, batting_average: 47.59, bowling_average: 38.30, strike_rate: 82.59, economy_rate: 4.98, ranking: 5, photo_url: 'https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=150&h=150&fit=crop&crop=top' },
  { name: 'Trent Boult', team_id: 4, role: 'Bowler', batting_style: 'Right-hand bat', bowling_style: 'Left-arm fast-medium', matches_played: 131, runs_scored: 445, wickets_taken: 243, batting_average: 8.78, bowling_average: 27.56, strike_rate: 65.43, economy_rate: 5.11, ranking: 3, photo_url: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=150&h=150&fit=crop&crop=top' },
  { name: 'Ross Taylor', team_id: 4, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: 'Right-arm offbreak', matches_played: 236, runs_scored: 8607, wickets_taken: 7, batting_average: 47.91, bowling_average: 67.71, strike_rate: 81.46, economy_rate: 5.23, ranking: 11, photo_url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&h=150&fit=crop&crop=center' },
  { name: 'Tim Southee', team_id: 4, role: 'Bowler', batting_style: 'Right-hand bat', bowling_style: 'Right-arm fast-medium', matches_played: 162, runs_scored: 811, wickets_taken: 245, batting_average: 10.79, bowling_average: 33.38, strike_rate: 78.32, economy_rate: 5.67, ranking: 9, photo_url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&h=150&fit=crop&crop=center' },
  
  // Pakistan (team_id: 5)
  { name: 'Babar Azam', team_id: 5, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: null, matches_played: 111, runs_scored: 5729, wickets_taken: 0, batting_average: 59.16, bowling_average: 0, strike_rate: 90.35, economy_rate: 0, ranking: 1, photo_url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=150&h=150&fit=crop&crop=center' },
  { name: 'Shaheen Afridi', team_id: 5, role: 'Bowler', batting_style: 'Left-hand bat', bowling_style: 'Left-arm fast', matches_played: 78, runs_scored: 186, wickets_taken: 167, batting_average: 7.14, bowling_average: 23.22, strike_rate: 67.23, economy_rate: 5.42, ranking: 5, photo_url: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=150&h=150&fit=crop&crop=center' },
  { name: 'Mohammad Rizwan', team_id: 5, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: null, matches_played: 102, runs_scored: 3258, wickets_taken: 0, batting_average: 42.84, bowling_average: 0, strike_rate: 88.45, economy_rate: 0, ranking: 13, photo_url: 'https://images.unsplash.com/photo-1512719994953-eabf50895df7?w=150&h=150&fit=crop&crop=center' },
  { name: 'Shadab Khan', team_id: 5, role: 'All-rounder', batting_style: 'Right-hand bat', bowling_style: 'Leg break googly', matches_played: 87, runs_scored: 1289, wickets_taken: 125, batting_average: 21.48, bowling_average: 29.54, strike_rate: 98.76, economy_rate: 5.65, ranking: 14, photo_url: 'https://images.unsplash.com/photo-1593766787879-e8c78e09cec8?w=150&h=150&fit=crop&crop=center' },
  
  // South Africa (team_id: 6)
  { name: 'Quinton de Kock', team_id: 6, role: 'Batsman', batting_style: 'Left-hand bat', bowling_style: null, matches_played: 145, runs_scored: 6418, wickets_taken: 0, batting_average: 44.55, bowling_average: 0, strike_rate: 96.76, economy_rate: 0, ranking: 7, photo_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=150&fit=crop&crop=center' },
  { name: 'Kagiso Rabada', team_id: 6, role: 'Bowler', batting_style: 'Right-hand bat', bowling_style: 'Right-arm fast', matches_played: 103, runs_scored: 345, wickets_taken: 190, batting_average: 8.88, bowling_average: 28.73, strike_rate: 72.34, economy_rate: 5.32, ranking: 6, photo_url: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=150&h=150&fit=crop&crop=center' },
  { name: 'Temba Bavuma', team_id: 6, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: null, matches_played: 112, runs_scored: 3056, wickets_taken: 0, batting_average: 34.85, bowling_average: 0, strike_rate: 81.23, economy_rate: 0, ranking: 18, photo_url: 'https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=150&h=150&fit=crop&crop=center' },
  
  // West Indies (team_id: 7)
  { name: 'Nicholas Pooran', team_id: 7, role: 'Batsman', batting_style: 'Left-hand bat', bowling_style: null, matches_played: 98, runs_scored: 2532, wickets_taken: 0, batting_average: 32.73, bowling_average: 0, strike_rate: 105.76, economy_rate: 0, ranking: 14, photo_url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&h=150&fit=crop&crop=entropy' },
  { name: 'Jason Holder', team_id: 7, role: 'All-rounder', batting_style: 'Right-hand bat', bowling_style: 'Right-arm fast-medium', matches_played: 150, runs_scored: 2572, wickets_taken: 171, batting_average: 22.60, bowling_average: 34.05, strike_rate: 78.45, economy_rate: 5.02, ranking: 12, photo_url: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=150&h=150&fit=crop&crop=entropy' },
  { name: 'Alzarri Joseph', team_id: 7, role: 'Bowler', batting_style: 'Right-hand bat', bowling_style: 'Right-arm fast', matches_played: 52, runs_scored: 134, wickets_taken: 89, batting_average: 8.06, bowling_average: 33.43, strike_rate: 87.23, economy_rate: 6.21, ranking: 15, photo_url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&h=150&fit=crop&crop=entropy' },
  
  // Bangladesh (team_id: 8)
  { name: 'Shakib Al Hasan', team_id: 8, role: 'All-rounder', batting_style: 'Left-hand bat', bowling_style: 'Slow left-arm orthodox', matches_played: 237, runs_scored: 7570, wickets_taken: 313, batting_average: 37.49, bowling_average: 29.80, strike_rate: 84.35, economy_rate: 4.64, ranking: 3, photo_url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=150&h=150&fit=crop&crop=entropy' },
  { name: 'Mushfiqur Rahim', team_id: 8, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: null, matches_played: 256, runs_scored: 7570, wickets_taken: 0, batting_average: 36.83, bowling_average: 0, strike_rate: 79.36, economy_rate: 0, ranking: 16, photo_url: 'https://images.unsplash.com/photo-1512719994953-eabf50895df7?w=150&h=150&fit=crop&crop=entropy' },
  { name: 'Mustafizur Rahman', team_id: 8, role: 'Bowler', batting_style: 'Left-hand bat', bowling_style: 'Left-arm fast-medium', matches_played: 78, runs_scored: 145, wickets_taken: 140, batting_average: 6.38, bowling_average: 23.81, strike_rate: 68.34, economy_rate: 5.02, ranking: 11, photo_url: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=150&h=150&fit=crop&crop=entropy' },
  
  // Sri Lanka (team_id: 9)
  { name: 'Wanindu Hasaranga', team_id: 9, role: 'All-rounder', batting_style: 'Right-hand bat', bowling_style: 'Leg break googly', matches_played: 72, runs_scored: 1123, wickets_taken: 125, batting_average: 21.02, bowling_average: 17.69, strike_rate: 129.34, economy_rate: 6.87, ranking: 7, photo_url: 'https://images.unsplash.com/photo-1593766787879-e8c78e09cec8?w=150&h=150&fit=crop&crop=entropy' },
  { name: 'Kusal Mendis', team_id: 9, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: null, matches_played: 145, runs_scored: 4352, wickets_taken: 0, batting_average: 34.03, bowling_average: 0, strike_rate: 83.45, economy_rate: 0, ranking: 19, photo_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=150&fit=crop&crop=entropy' },
  { name: 'Maheesh Theekshana', team_id: 9, role: 'Bowler', batting_style: 'Right-hand bat', bowling_style: 'Right-arm offbreak', matches_played: 45, runs_scored: 145, wickets_taken: 78, batting_average: 10.36, bowling_average: 24.15, strike_rate: 89.23, economy_rate: 6.84, ranking: 13, photo_url: 'https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=150&h=150&fit=crop&crop=entropy' },
  
  // Afghanistan (team_id: 10)
  { name: 'Rashid Khan', team_id: 10, role: 'All-rounder', batting_style: 'Right-hand bat', bowling_style: 'Leg break googly', matches_played: 98, runs_scored: 1281, wickets_taken: 170, batting_average: 17.27, bowling_average: 18.67, strike_rate: 112.45, economy_rate: 4.42, ranking: 2, photo_url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&h=150&fit=crop&crop=edges' },
  { name: 'Mohammad Nabi', team_id: 10, role: 'All-rounder', batting_style: 'Right-hand bat', bowling_style: 'Right-arm offbreak', matches_played: 153, runs_scored: 3549, wickets_taken: 158, batting_average: 29.49, bowling_average: 32.46, strike_rate: 87.34, economy_rate: 4.72, ranking: 10, photo_url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&h=150&fit=crop&crop=edges' },
  { name: 'Rahmanullah Gurbaz', team_id: 10, role: 'Batsman', batting_style: 'Right-hand bat', bowling_style: null, matches_played: 54, runs_scored: 1678, wickets_taken: 0, batting_average: 36.48, bowling_average: 0, strike_rate: 123.45, economy_rate: 0, ranking: 20, photo_url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=150&h=150&fit=crop&crop=edges' }
];

// Seed players
function seedPlayers() {
  return new Promise((resolve, reject) => {
    console.log('\n👥 Seeding cricket players...');
    let completed = 0;
    let errors = 0;

    realPlayers.forEach(player => {
      db.run(
        `INSERT OR REPLACE INTO players 
         (name, team_id, role, batting_style, bowling_style, matches_played, runs_scored, wickets_taken, 
          batting_average, bowling_average, strike_rate, economy_rate, ranking, photo_url, last_updated)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
        [player.name, player.team_id, player.role, player.batting_style, player.bowling_style, 
         player.matches_played, player.runs_scored, player.wickets_taken, player.batting_average,
         player.bowling_average, player.strike_rate, player.economy_rate, player.ranking, player.photo_url],
        (err) => {
          if (err) {
            console.error(`   ❌ Error seeding ${player.name}:`, err.message);
            errors++;
          } else {
            console.log(`   ✅ ${player.name} (${player.role}) - ${player.team_id === 1 ? 'India' : player.team_id === 2 ? 'Australia' : player.team_id === 3 ? 'England' : player.team_id === 4 ? 'New Zealand' : player.team_id === 5 ? 'Pakistan' : player.team_id === 6 ? 'South Africa' : player.team_id === 7 ? 'West Indies' : player.team_id === 8 ? 'Bangladesh' : player.team_id === 9 ? 'Sri Lanka' : 'Afghanistan'}`);
          }
          completed++;

          if (completed === realPlayers.length) {
            console.log(`\n✅ Players seeded: ${realPlayers.length - errors}/${realPlayers.length}`);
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
  console.log('🌱 Starting player database seeding...');
  console.log('=' .repeat(50));

  try {
    await seedPlayers();

    console.log('\n' + '='.repeat(50));
    console.log('🎉 Player seeding completed successfully!');
    console.log('\n📈 Summary:');
    console.log(`   • ${realPlayers.length} cricket players added`);
    console.log(`   • Top players from all 10 teams`);
    console.log(`   • Real statistics and rankings`);
    console.log('\n✅ Your database now has real player data!');
    console.log('\n💡 Next steps:');
    console.log('   1. Restart the backend: npm start');
    console.log('   2. Refresh frontend to see player rankings');
    console.log('   3. Explore player stats pages!');
    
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

