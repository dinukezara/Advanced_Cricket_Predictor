import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Backgrounds.css';

function Home() {
    const [fixtures, setFixtures] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchFixtures = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/fixtures', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setFixtures(response.data.data || []);
                setError('');
            } catch (error) {
                console.error('Error fetching fixtures:', error);
                setError('Failed to load fixtures. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchFixtures();
    }, []);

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

    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.reload();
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
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)), url(${process.env.PUBLIC_URL}/images/backgrounds/home-bg.jpg)`
    };

    return (
        <div className="container">
            <div className="home-container" style={backgroundStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1>Upcoming Cricket Matches</h1>
                    <button onClick={handleLogout} className="btn" style={{ width: 'auto' }}>
                        Logout
                    </button>
                </div>
                
                {error && <div className="error-message">{error}</div>}
                
                {fixtures.length === 0 && !loading && !error && (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                        <h3>No upcoming matches found</h3>
                        <p>Check back later for new fixtures!</p>
                    </div>
                )}
                
                <div className="fixtures-grid">
                    {fixtures.map(fixture => (
                        <div key={fixture.id} className="fixture-card">
                            <div className="match-teams">
                                {fixture.participants?.[0]?.name || 'Team 1'} vs {fixture.participants?.[1]?.name || 'Team 2'}
                            </div>
                            <div className="match-date">
                                📅 {formatDate(fixture.starting_at)}
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <span style={{ 
                                    background: fixture.status === 'NS' ? '#51cf66' : '#ffd43b',
                                    color: fixture.status === 'NS' ? 'white' : '#333',
                                    padding: '0.3rem 0.8rem',
                                    borderRadius: '15px',
                                    fontSize: '0.8rem',
                                    fontWeight: '500'
                                }}>
                                    {fixture.status === 'NS' ? 'Not Started' : fixture.status}
                                </span>
                            </div>
                            <Link to={`/match/${fixture.id}`} className="view-details-btn">
                                🔮 View Prediction
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Home;
