import React, { useState } from 'react';
import axios from 'axios';
import './Backgrounds.css';

function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            const response = await axios.post('http://localhost:5000/login', { username, password });
            onLogin(response.data.token);
        } catch (error) {
            setError('Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const backgroundStyle = {
        backgroundImage: `linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%), url(${process.env.PUBLIC_URL}/images/backgrounds/login-bg.jpg)`
    };

    return (
        <div className="login-container" style={backgroundStyle}>
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Cricket Predictor</h2>
                <p style={{ marginBottom: '2rem', color: '#666' }}>
                    Demo credentials: username: <strong>user</strong>, password: <strong>pass</strong>
                </p>
                
                {error && <div className="error-message">{error}</div>}
                
                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input 
                        id="username"
                        type="text" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        placeholder="Enter username"
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input 
                        id="password"
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        placeholder="Enter password"
                        required
                    />
                </div>
                
                <button type="submit" className="btn" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>
        </div>
    );
}

export default Login;
