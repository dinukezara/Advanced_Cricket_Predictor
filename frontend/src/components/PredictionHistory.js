import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function PredictionHistory() {
    const [predictions, setPredictions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPredictions = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/predictions', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setPredictions(response.data);
                setError('');
            } catch (error) {
                console.error('Error fetching predictions:', error);
                setError('Failed to load prediction history.');
            } finally {
                setLoading(false);
            }
        };

        fetchPredictions();
    }, []);

    const formatDate = (dateString) => {
        if (!dateString) return 'Unknown date';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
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

    return (
        <div className="container">
            <div className="home-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1>My Prediction History</h1>
                    <Link to="/" className="btn" style={{ width: 'auto', textDecoration: 'none' }}>
                        ← Back to Home
                    </Link>
                </div>
                
                {error && <div className="error-message">{error}</div>}
                
                {predictions.length === 0 && !loading && !error && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
                        <h3>No Predictions Yet</h3>
                        <p>Start making predictions on upcoming matches!</p>
                        <Link to="/" className="btn" style={{ 
                            display: 'inline-block', 
                            marginTop: '1rem',
                            width: 'auto',
                            textDecoration: 'none'
                        }}>
                            View Matches
                        </Link>
                    </div>
                )}
                
                <div className="predictions-grid">
                    {predictions.map((pred) => (
                        <div key={pred.id} className="prediction-history-card">
                            <div className="prediction-header">
                                <h3>Match #{pred.match_id}</h3>
                                <span className="prediction-date">
                                    {formatDate(pred.created_at)}
                                </span>
                            </div>
                            
                            <div className="prediction-content">
                                <div className="winner-section">
                                    <span className="label">Predicted Winner:</span>
                                    <span className="winner-name">{pred.prediction.winner}</span>
                                </div>
                                
                                <div className="stats-row">
                                    <div className="stat">
                                        <span className="stat-label">Win Probability</span>
                                        <span className="stat-value">{pred.prediction.probability}%</span>
                                    </div>
                                    <div className="stat">
                                        <span className="stat-label">Confidence</span>
                                        <span className="stat-value">{pred.prediction.confidence}%</span>
                                    </div>
                                </div>
                                
                                {pred.prediction.predictedScores && (
                                    <div className="scores-section">
                                        <h4>Predicted Scores:</h4>
                                        {Object.entries(pred.prediction.predictedScores).map(([team, score]) => (
                                            <div key={team} className="score-row">
                                                <span>{team}</span>
                                                <span className="score">{score}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            
                            <Link to={`/match/${pred.match_id}`} className="view-match-btn">
                                View Match Details →
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PredictionHistory;

