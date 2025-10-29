import React, { useState } from 'react';
import './Backgrounds.css';

function PlayerAvatar({ player, size = 80, showHover = true }) {
    const [imageError, setImageError] = useState(false);

    // Generate initials from player name
    const getInitials = (name) => {
        if (!name) return '?';
        const parts = name.split(' ');
        if (parts.length >= 2) {
            return parts[0][0] + parts[parts.length - 1][0];
        }
        return name[0];
    };

    // Get role-based gradient color
    const getRoleGradient = (role) => {
        switch(role) {
            case 'Batsman':
                return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            case 'Bowler':
                return 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
            case 'All-rounder':
                return 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
            default:
                return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }
    };

    // Check if player has a photo URL and it hasn't failed to load
    const hasPhoto = player?.photo_url && !imageError;

    const containerStyle = {
        width: `${size}px`,
        height: `${size}px`,
        position: 'relative',
        margin: '0 auto'
    };

    const fallbackStyle = {
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        background: getRoleGradient(player?.role),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: `${size / 2.5}px`,
        color: 'white',
        fontWeight: '700',
        border: '3px solid white',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
        transition: showHover ? 'transform 0.3s ease, box-shadow 0.3s ease' : 'none',
        cursor: showHover ? 'pointer' : 'default'
    };

    const imageStyle = {
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        objectFit: 'cover',
        border: '3px solid white',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
        transition: showHover ? 'transform 0.3s ease, box-shadow 0.3s ease' : 'none',
        cursor: showHover ? 'pointer' : 'default'
    };

    if (hasPhoto) {
        return (
            <div style={containerStyle}>
                <img 
                    src={player.photo_url}
                    alt={player.name}
                    style={imageStyle}
                    onError={() => setImageError(true)}
                    onMouseEnter={(e) => showHover && (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={(e) => showHover && (e.currentTarget.style.transform = 'scale(1)')}
                />
            </div>
        );
    }

    return (
        <div style={containerStyle}>
            <div 
                style={fallbackStyle}
                onMouseEnter={(e) => showHover && (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseLeave={(e) => showHover && (e.currentTarget.style.transform = 'scale(1)')}
            >
                {getInitials(player?.name)}
            </div>
        </div>
    );
}

export default PlayerAvatar;


