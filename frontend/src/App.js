import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import Home from './components/Home';
import MatchDetail from './components/MatchDetail';
import PredictionHistory from './components/PredictionHistory';
import TeamRankings from './components/TeamRankings';
import PlayerRankings from './components/PlayerRankings';
import PlayerStats from './components/PlayerStats';

function App() {
    const [token, setToken] = useState(localStorage.getItem('token'));

    const handleLogin = (newToken) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
    };

    if (!token) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <Router>
            <div className="App">
                <nav>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700', fontSize: '1.2rem' }}>
                            🏏 Cricket Predictor
                        </Link>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                            <Link to="/team-rankings" style={{ fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500' }}>
                                🏆 Team Rankings
                            </Link>
                            <Link to="/player-rankings" style={{ fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500' }}>
                                ⭐ Player Rankings
                            </Link>
                            <Link to="/player-stats" style={{ fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500' }}>
                                📊 Player Stats
                            </Link>
                            <Link to="/history" style={{ fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500' }}>
                                📈 My Predictions
                            </Link>
                        </div>
                    </div>
                </nav>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/match/:id" element={<MatchDetail />} />
                    <Route path="/history" element={<PredictionHistory />} />
                    <Route path="/team-rankings" element={<TeamRankings />} />
                    <Route path="/player-rankings" element={<PlayerRankings />} />
                    <Route path="/player-stats" element={<PlayerStats />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
