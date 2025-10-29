import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Rankings.css';
import './Backgrounds.css';
import PlayerAvatar from './PlayerAvatar';

function PlayerStats() {
    const [topPerformers, setTopPerformers] = useState({ topBatsmen: [], topBowlers: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchTopPerformers = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/top-performers', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTopPerformers(response.data);
                setError('');
            } catch (error) {
                console.error('Error fetching top performers:', error);
                setError('Failed to load player stats');
            } finally {
                setLoading(false);
            }
        };

        fetchTopPerformers();
    }, []);

    if (loading) {
        return (
            <div className="container">
                <div className="loading">
                    <div className="spinner"></div>
                </div>
            </div>
        );
    }

    const backgroundStyle = {
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.97), rgba(255, 255, 255, 0.97)), url(${process.env.PUBLIC_URL}/images/backgrounds/rankings-bg.jpg)`
    };

    return (
        <div className="container">
            <div className="rankings-container" style={backgroundStyle}>
                <div className="rankings-header">
                    <Link to="/" className="back-link">← Back to Home</Link>
                    <h1>📊 Player Statistics</h1>
                    <p className="subtitle">Top Performers in International Cricket</p>
                </div>

                {error && <div className="error-message">{error}</div>}

                {/* Top Batsmen */}
                <div className="performers-section">
                    <h2>🏏 Top Run Scorers</h2>
                    <div className="players-grid">
                        {topPerformers.topBatsmen.map((player, index) => (
                            <div key={player.id} className="player-card">
                                <div className="player-rank" style={{ background: '#667eea' }}>
                                    #{index + 1}
                                </div>
                                
                                <div className="player-header">
                                    <PlayerAvatar player={player} size={80} showHover={true} />
                                    <div className="player-basic-info">
                                        <h3>{player.name}</h3>
                                        <div className="player-team">{player.team_name}</div>
                                        <div 
                                            className="player-role-badge"
                                            style={{ background: '#667eea' }}
                                        >
                                            {player.role}
                                        </div>
                                    </div>
                                </div>

                                <div className="player-stats-grid">
                                    <div className="player-stat">
                                        <div className="stat-label">Total Runs</div>
                                        <div className="stat-value success">
                                            {player.runs_scored.toLocaleString()}
                                        </div>
                                    </div>
                                    <div className="player-stat">
                                        <div className="stat-label">Matches</div>
                                        <div className="stat-value">{player.matches_played}</div>
                                    </div>
                                    <div className="player-stat">
                                        <div className="stat-label">Average</div>
                                        <div className="stat-value">{player.batting_average.toFixed(2)}</div>
                                    </div>
                                    <div className="player-stat">
                                        <div className="stat-label">Strike Rate</div>
                                        <div className="stat-value">{player.strike_rate.toFixed(2)}</div>
                                    </div>
                                </div>

                                {player.batting_style && (
                                    <div className="player-style">
                                        <span>🏏 {player.batting_style}</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Bowlers */}
                <div className="performers-section">
                    <h2>⚡ Top Wicket Takers</h2>
                    <div className="players-grid">
                        {topPerformers.topBowlers.map((player, index) => (
                            <div key={player.id} className="player-card">
                                <div className="player-rank" style={{ background: '#f093fb' }}>
                                    #{index + 1}
                                </div>
                                
                                <div className="player-header">
                                    <PlayerAvatar player={player} size={80} showHover={true} />
                                    <div className="player-basic-info">
                                        <h3>{player.name}</h3>
                                        <div className="player-team">{player.team_name}</div>
                                        <div 
                                            className="player-role-badge"
                                            style={{ background: '#f093fb' }}
                                        >
                                            {player.role}
                                        </div>
                                    </div>
                                </div>

                                <div className="player-stats-grid">
                                    <div className="player-stat">
                                        <div className="stat-label">Total Wickets</div>
                                        <div className="stat-value danger">
                                            {player.wickets_taken}
                                        </div>
                                    </div>
                                    <div className="player-stat">
                                        <div className="stat-label">Matches</div>
                                        <div className="stat-value">{player.matches_played}</div>
                                    </div>
                                    <div className="player-stat">
                                        <div className="stat-label">Bowl Average</div>
                                        <div className="stat-value">{player.bowling_average.toFixed(2)}</div>
                                    </div>
                                    <div className="player-stat">
                                        <div className="stat-label">Economy</div>
                                        <div className="stat-value">{player.economy_rate.toFixed(2)}</div>
                                    </div>
                                </div>

                                {player.bowling_style && (
                                    <div className="player-style">
                                        <span>⚡ {player.bowling_style}</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Statistics Overview */}
                <div className="rankings-insights">
                    <h3>📈 Statistics Overview</h3>
                    <div className="insights-grid">
                        <div className="insight-card">
                            <div className="insight-icon">🏆</div>
                            <div className="insight-content">
                                <div className="insight-title">Leading Run Scorer</div>
                                <div className="insight-value">
                                    {topPerformers.topBatsmen.length > 0 && 
                                        `${topPerformers.topBatsmen[0].name} - ${topPerformers.topBatsmen[0].runs_scored.toLocaleString()} runs`
                                    }
                                </div>
                            </div>
                        </div>
                        <div className="insight-card">
                            <div className="insight-icon">🎯</div>
                            <div className="insight-content">
                                <div className="insight-title">Leading Wicket Taker</div>
                                <div className="insight-value">
                                    {topPerformers.topBowlers.length > 0 && 
                                        `${topPerformers.topBowlers[0].name} - ${topPerformers.topBowlers[0].wickets_taken} wickets`
                                    }
                                </div>
                            </div>
                        </div>
                        <div className="insight-card">
                            <div className="insight-icon">⭐</div>
                            <div className="insight-content">
                                <div className="insight-title">Total Players Tracked</div>
                                <div className="insight-value">
                                    {topPerformers.topBatsmen.length + topPerformers.topBowlers.length} Players
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <Link to="/player-rankings" className="btn" style={{ 
                        display: 'inline-block', 
                        textDecoration: 'none',
                        width: 'auto',
                        padding: '1rem 2rem'
                    }}>
                        View All Player Rankings →
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default PlayerStats;

