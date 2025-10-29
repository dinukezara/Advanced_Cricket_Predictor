import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Rankings.css';
import './Backgrounds.css';

function TeamRankings() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchTeamRankings = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/team-rankings', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTeams(response.data);
                setError('');
            } catch (error) {
                console.error('Error fetching team rankings:', error);
                setError('Failed to load team rankings');
            } finally {
                setLoading(false);
            }
        };

        fetchTeamRankings();
    }, []);

    const getRankBadgeColor = (ranking) => {
        if (ranking <=3) return '#FFD700'; // Gold
        if (ranking <= 5) return '#C0C0C0'; // Silver
        return '#CD7F32'; // Bronze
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
                    <h1>🏆 ICC Team Rankings</h1>
                    <p className="subtitle">International Cricket Council Official Rankings</p>
                </div>

                {error && <div className="error-message">{error}</div>}

                <div className="rankings-stats">
                    <div className="stat-card">
                        <div className="stat-value">{teams.length}</div>
                        <div className="stat-label">Total Teams</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value">
                            {teams.length > 0 ? teams[0].name : 'N/A'}
                        </div>
                        <div className="stat-label">Top Ranked</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value">
                            {teams.reduce((sum, team) => sum + (team.player_count || 0), 0)}
                        </div>
                        <div className="stat-label">Total Players</div>
                    </div>
                </div>

                <div className="rankings-table-container">
                    <table className="rankings-table">
                        <thead>
                            <tr>
                                <th>Rank</th>
                                <th>Team</th>
                                <th>Matches</th>
                                <th>Won</th>
                                <th>Lost</th>
                                <th>Win %</th>
                                <th>Players</th>
                            </tr>
                        </thead>
                        <tbody>
                            {teams.map((team) => (
                                <tr key={team.id} className="team-row">
                                    <td>
                                        <div 
                                            className="rank-badge"
                                            style={{ 
                                                background: getRankBadgeColor(team.ranking),
                                                color: team.ranking <= 3 ? '#000' : '#fff'
                                            }}
                                        >
                                            {team.ranking}
                                        </div>
                                    </td>
                                    <td>
                                        <div className="team-info">
                                            <span className="team-flag">🏏</span>
                                            <div>
                                                <div className="team-name">{team.name}</div>
                                                <div className="team-country">{team.country}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="stat-value">{team.matches_played}</td>
                                    <td className="stat-value success">{team.matches_won}</td>
                                    <td className="stat-value danger">{team.matches_lost}</td>
                                    <td>
                                        <div className="progress-container">
                                            <div className="progress-label">
                                                {team.win_percentage.toFixed(1)}%
                                            </div>
                                            <div className="progress-bar-small">
                                                <div 
                                                    className="progress-fill-small"
                                                    style={{ 
                                                        width: `${team.win_percentage}%`,
                                                        background: team.win_percentage >= 60 ? '#51cf66' : 
                                                                   team.win_percentage >= 50 ? '#ffd43b' : '#ff6b6b'
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="stat-value">{team.player_count || 0}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="rankings-insights">
                    <h3>📊 Key Insights</h3>
                    <div className="insights-grid">
                        <div className="insight-card">
                            <div className="insight-icon">🥇</div>
                            <div className="insight-content">
                                <div className="insight-title">Top Team</div>
                                <div className="insight-value">
                                    {teams.length > 0 && `${teams[0].name} with ${teams[0].win_percentage.toFixed(1)}% win rate`}
                                </div>
                            </div>
                        </div>
                        <div className="insight-card">
                            <div className="insight-icon">📈</div>
                            <div className="insight-content">
                                <div className="insight-title">Most Experienced</div>
                                <div className="insight-value">
                                    {teams.length > 0 && 
                                        `${teams.reduce((max, team) => team.matches_played > max.matches_played ? team : max, teams[0]).name} 
                                         (${teams.reduce((max, team) => team.matches_played > max.matches_played ? team : max, teams[0]).matches_played} matches)`
                                    }
                                </div>
                            </div>
                        </div>
                        <div className="insight-card">
                            <div className="insight-icon">⭐</div>
                            <div className="insight-content">
                                <div className="insight-title">Average Win Rate</div>
                                <div className="insight-value">
                                    {teams.length > 0 && 
                                        `${(teams.reduce((sum, team) => sum + team.win_percentage, 0) / teams.length).toFixed(1)}%`
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TeamRankings;

