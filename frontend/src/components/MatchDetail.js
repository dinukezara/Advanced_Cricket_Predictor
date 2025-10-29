import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './Backgrounds.css';

function MatchDetail() {
    const { id } = useParams();
    const [match, setMatch] = useState({});
    const [prediction, setPrediction] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [saveMessage, setSaveMessage] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem('token');
                const config = {
                    headers: { Authorization: `Bearer ${token}` }
                };
                
                const matchResponse = await axios.get(`http://localhost:5000/match/${id}`, config);
                setMatch(matchResponse.data.data);
                const predResponse = await axios.get(`http://localhost:5000/predict/${id}`, config);
                setPrediction(predResponse.data);
                setError('');
            } catch (error) {
                console.error('Error fetching match data:', error);
                setError('Failed to load match details. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const formatDate = (dateString) => {
        if (!dateString) return 'Date TBD';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const savePrediction = async () => {
        try {
            setSaving(true);
            setSaveMessage('');
            await axios.post('http://localhost:5000/predictions', {
                matchId: id,
                prediction: prediction
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setSaveMessage('Prediction saved successfully!');
        } catch (error) {
            setSaveMessage('Error saving prediction. Please try again.');
        } finally {
            setSaving(false);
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

    if (error) {
        return (
            <div className="container">
                <div className="error-message">{error}</div>
                <Link to="/" className="btn" style={{ display: 'inline-block', marginTop: '1rem' }}>
                    ← Back to Home
                </Link>
            </div>
        );
    }

    const backgroundStyle = {
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0.96)), url(${process.env.PUBLIC_URL}/images/backgrounds/match-bg.jpg)`
    };

    return (
        <div className="container">
            <div className="match-detail-container" style={backgroundStyle}>
                <Link to="/" style={{ color: '#667eea', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>
                    ← Back to Home
                </Link>
                
                <div className="match-header">
                    <h1>{match.participants?.[0]?.name || 'Team 1'} vs {match.participants?.[1]?.name || 'Team 2'}</h1>
                </div>

                <div className="match-info">
                    <div className="info-card">
                        <h3>Status</h3>
                        <p>{match.status || 'Unknown'}</p>
                    </div>
                    <div className="info-card">
                        <h3>Date & Time</h3>
                        <p>{formatDate(match.starting_at)}</p>
                    </div>
                    <div className="info-card">
                        <h3>Venue</h3>
                        <p>{match.venue?.name || 'TBD'}</p>
                    </div>
                    <div className="info-card">
                        <h3>Type</h3>
                        <p>{match.type || 'Cricket Match'}</p>
                    </div>
                </div>

                {match.runs && match.runs.length > 0 && (
                    <div className="live-scores">
                        <h2>🏏 Live Scores</h2>
                        {match.runs.map((run, index) => (
                            <div key={index} className="score-item">
                                <div>
                                    <strong>{run.team?.name || `Team ${index + 1}`}</strong>
                                </div>
                                <div>
                                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                                        {run.score || 0}/{run.wickets || 0}
                                    </span>
                                    <span style={{ marginLeft: '1rem', color: '#666' }}>
                                        ({run.overs || 0} overs)
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="prediction-section">
                    <h2>🔮 AI Prediction Analysis</h2>
                    
                    <div className="prediction-winner">
                        <div className="trophy-icon">🏆</div>
                        <div className="winner-text">
                            <span className="winner-label">Predicted Winner</span>
                            <span className="winner-team">{prediction.winner || 'Unknown'}</span>
                        </div>
                    </div>
                    
                    <div className="prediction-metrics">
                        <div className="metric-card">
                            <div className="metric-icon">📊</div>
                            <div className="metric-content">
                                <span className="metric-label">Win Probability</span>
                                <span className="metric-value">{prediction.probability || 50}%</span>
                                <div className="progress-bar">
                                    <div 
                                        className="progress-fill" 
                                        style={{ width: `${prediction.probability || 50}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="metric-card">
                            <div className="metric-icon">🎯</div>
                            <div className="metric-content">
                                <span className="metric-label">Prediction Confidence</span>
                                <span className="metric-value">{prediction.confidence || 70}%</span>
                                <div className="progress-bar">
                                    <div 
                                        className="progress-fill confidence" 
                                        style={{ width: `${prediction.confidence || 70}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {prediction.predictedScores && (
                        <div className="predicted-scores">
                            <h3>📈 Predicted Scores</h3>
                            <div className="scores-grid">
                                {Object.entries(prediction.predictedScores).map(([team, score]) => (
                                    <div key={team} className="score-card">
                                        <span className="team-name">{team}</span>
                                        <span className="predicted-score">{score}</span>
                                        <span className="runs-label">runs</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {prediction.factors && (
                        <div className="analysis-factors">
                            <h3>🔍 Analysis Factors</h3>
                            <div className="factors-grid">
                                {Object.entries(prediction.factors).map(([factor, value]) => (
                                    <div key={factor} className="factor-item">
                                        <span className="factor-name">{factor}</span>
                                        <span className="factor-value">{value}/100</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {saveMessage && (
                        <div className={saveMessage.includes('Error') ? 'error-message' : 'success-message'}>
                            {saveMessage}
                        </div>
                    )}
                    
                    <button 
                        onClick={savePrediction} 
                        className="save-prediction-btn"
                        disabled={saving}
                    >
                        {saving ? 'Saving...' : '💾 Save This Prediction'}
                    </button>
                </div>

                {match.note && (
                    <div style={{ 
                        background: '#f8f9fa', 
                        padding: '1rem', 
                        borderRadius: '10px', 
                        marginTop: '2rem',
                        borderLeft: '4px solid #667eea'
                    }}>
                        <h3 style={{ marginBottom: '0.5rem', color: '#667eea' }}>Match Notes</h3>
                        <p>{match.note}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default MatchDetail;
