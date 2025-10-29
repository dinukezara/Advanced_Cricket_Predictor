import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Rankings.css';
import './Backgrounds.css';
import PlayerAvatar from './PlayerAvatar';

function PlayerRankings() {
    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedRole, setSelectedRole] = useState('');

    useEffect(() => {
        fetchPlayerRankings(selectedRole);
    }, [selectedRole]);

    const fetchPlayerRankings = async (role) => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const url = role 
                ? `http://localhost:5000/player-rankings?role=${role}`
                : 'http://localhost:5000/player-rankings';
            
            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPlayers(response.data);
            setError('');
        } catch (error) {
            console.error('Error fetching player rankings:', error);
            setError('Failed to load player rankings');
        } finally {
            setLoading(false);
        }
    };

    const getRoleColor = (role) => {
        switch(role) {
            case 'Batsman': return '#667eea';
            case 'Bowler': return '#f093fb';
            case 'All-rounder': return '#4facfe';
            default: return '#888';
        }
    };

    const getRoleIcon = (role) => {
        switch(role) {
            case 'Batsman': return '🏏';
            case 'Bowler': return '⚡';
            case 'All-rounder': return '⭐';
            default: return '👤';
        }
    };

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
                    <h1>⭐ Player Rankings</h1>
                    <p className="subtitle">Top International Cricket Players</p>
                </div>

                {error && <div className="error-message">{error}</div>}

                <div className="filter-tabs">
                    <button 
                        className={`filter-tab ${selectedRole === '' ? 'active' : ''}`}
                        onClick={() => setSelectedRole('')}
                    >
                        All Players
                    </button>
                    <button 
                        className={`filter-tab ${selectedRole === 'Batsman' ? 'active' : ''}`}
                        onClick={() => setSelectedRole('Batsman')}
                    >
                        🏏 Batsmen
                    </button>
                    <button 
                        className={`filter-tab ${selectedRole === 'Bowler' ? 'active' : ''}`}
                        onClick={() => setSelectedRole('Bowler')}
                    >
                        ⚡ Bowlers
                    </button>
                    <button 
                        className={`filter-tab ${selectedRole === 'All-rounder' ? 'active' : ''}`}
                        onClick={() => setSelectedRole('All-rounder')}
                    >
                        ⭐ All-Rounders
                    </button>
                </div>

                <div className="players-grid">
                    {players.map((player, index) => (
                        <div key={player.id} className="player-card">
                            <div className="player-rank" style={{ background: getRoleColor(player.role) }}>
                                #{player.ranking || index + 1}
                            </div>
                            
                            <div className="player-header">
                                <PlayerAvatar player={player} size={80} showHover={true} />
                                <div className="player-basic-info">
                                    <h3>{player.name}</h3>
                                    <div className="player-team">{player.team_name}</div>
                                    <div 
                                        className="player-role-badge"
                                        style={{ background: getRoleColor(player.role) }}
                                    >
                                        {player.role}
                                    </div>
                                </div>
                            </div>

                            <div className="player-stats-grid">
                                <div className="player-stat">
                                    <div className="stat-label">Matches</div>
                                    <div className="stat-value">{player.matches_played}</div>
                                </div>
                                
                                {(player.role === 'Batsman' || player.role === 'All-rounder') && (
                                    <>
                                        <div className="player-stat">
                                            <div className="stat-label">Runs</div>
                                            <div className="stat-value success">{player.runs_scored.toLocaleString()}</div>
                                        </div>
                                        <div className="player-stat">
                                            <div className="stat-label">Average</div>
                                            <div className="stat-value">{player.batting_average.toFixed(2)}</div>
                                        </div>
                                        <div className="player-stat">
                                            <div className="stat-label">Strike Rate</div>
                                            <div className="stat-value">{player.strike_rate.toFixed(2)}</div>
                                        </div>
                                    </>
                                )}

                                {(player.role === 'Bowler' || player.role === 'All-rounder') && (
                                    <>
                                        <div className="player-stat">
                                            <div className="stat-label">Wickets</div>
                                            <div className="stat-value danger">{player.wickets_taken}</div>
                                        </div>
                                        {player.role === 'Bowler' && (
                                            <>
                                                <div className="player-stat">
                                                    <div className="stat-label">Bowl Avg</div>
                                                    <div className="stat-value">{player.bowling_average.toFixed(2)}</div>
                                                </div>
                                                <div className="player-stat">
                                                    <div className="stat-label">Economy</div>
                                                    <div className="stat-value">{player.economy_rate.toFixed(2)}</div>
                                                </div>
                                            </>
                                        )}
                                    </>
                                )}
                            </div>

                            {player.batting_style && (
                                <div className="player-style">
                                    <span>🏏 {player.batting_style}</span>
                                    {player.bowling_style && <span> • ⚡ {player.bowling_style}</span>}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {players.length === 0 && !loading && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
                        <h3>No players found</h3>
                        <p>Try selecting a different filter</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PlayerRankings;

