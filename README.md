# 🏏 Advanced Cricket Predictor

An AI-powered cricket match prediction application that provides intelligent match outcome predictions based on team analysis and historical data patterns.

![Cricket Predictor](https://img.shields.io/badge/React-19.1.1-blue) ![Node.js](https://img.shields.io/badge/Node.js-Backend-green) ![SQLite](https://img.shields.io/badge/Database-SQLite-lightgrey)

## 🌟 Features

- **🔮 AI-Powered Predictions**: Get intelligent match outcome predictions with probability percentages
- **📊 Detailed Analysis**: View comprehensive prediction metrics including:
  - Win probability
  - Confidence scores
  - Predicted scores for both teams
  - Analysis factors breakdown
- **🏆 Match Fixtures**: Browse upcoming cricket matches with detailed information
- **💾 Save Predictions**: Save your predictions for future reference
- **📈 Prediction History**: Track all your saved predictions in one place
- **🔐 Secure Authentication**: JWT-based authentication system
- **🎨 Modern UI**: Beautiful, responsive design with smooth animations
- **📱 Mobile Responsive**: Works seamlessly on all device sizes

## 🚀 Technology Stack

### Frontend
- **React 19.1.1** - Modern UI framework
- **React Router 6.22.0** - Client-side routing
- **Axios** - HTTP client for API requests
- **CSS3** - Custom styling with gradients and animations

### Backend
- **Node.js** with Express 5.1.0 - Server framework
- **SQLite3** - Lightweight database
- **JWT (jsonwebtoken)** - Authentication
- **Axios** - External API integration
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **Git** (for cloning the repository)

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Advanced_Cricket_Predictor
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the backend server
npm start
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm start
```

The frontend application will open automatically at `http://localhost:3000`

## 🔑 Default Login Credentials

For demo purposes, use these credentials:
- **Username**: `user`
- **Password**: `pass`

## 📁 Project Structure

```
Advanced_Cricket_Predictor/
├── backend/
│   ├── server.js              # Express server and API routes
│   ├── cricket.db             # SQLite database
│   ├── package.json           # Backend dependencies
│   └── node_modules/
│
├── frontend/
│   ├── public/                # Static files
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home.js        # Main fixtures page
│   │   │   ├── Login.js       # Login component
│   │   │   ├── MatchDetail.js # Match details & predictions
│   │   │   └── PredictionHistory.js # Saved predictions
│   │   ├── api/
│   │   │   └── axios.js       # Axios configuration
│   │   ├── App.js             # Main app component
│   │   ├── App.css            # Global styles
│   │   └── index.js           # App entry point
│   ├── package.json           # Frontend dependencies
│   └── node_modules/
│
└── README.md                  # This file
```

## 🎯 Usage Guide

### 1. Login
- Open the application
- Enter the default credentials (username: `user`, password: `pass`)
- Click "Login"

### 2. View Matches
- After logging in, you'll see a list of upcoming cricket matches
- Each match card shows:
  - Teams playing
  - Match date and time
  - Match status
- Click "🔮 View Prediction" to see detailed analysis

### 3. View Predictions
- On the match detail page, you'll see:
  - Match information (venue, date, type)
  - AI prediction analysis with:
    - Predicted winner
    - Win probability (with progress bar)
    - Confidence score
    - Predicted scores for both teams
    - Analysis factors
- Click "💾 Save This Prediction" to save for later

### 4. Check Prediction History
- Click "📊 My Predictions" in the navigation bar
- View all your saved predictions
- Click on any prediction to see match details again

### 5. Logout
- Click "Logout" button on the home page
- You'll be redirected to the login screen

## 🔧 API Endpoints

### Authentication
- `POST /login` - User login

### Matches
- `GET /fixtures` - Get upcoming matches (requires auth)
- `GET /match/:id` - Get specific match details (requires auth)

### Predictions
- `GET /predict/:matchId` - Get AI prediction for a match (requires auth)
- `POST /predictions` - Save a prediction (requires auth)
- `GET /predictions` - Get user's saved predictions (requires auth)

### Health
- `GET /health` - Server health check

## ⚙️ Configuration

### Backend Configuration

The backend can be configured through environment variables or directly in `server.js`:

- `PORT` - Server port (default: 5000)
- `SECRET_KEY` - JWT secret key
- `API_TOKEN` - Sportmonks API token (stored in `Project - Cricket.txt`)

### Frontend Configuration

The frontend can be configured through environment variables:

- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:5000)

## 🎨 Features in Detail

### AI Prediction Algorithm

The application uses a sophisticated prediction algorithm that considers:
- Team strength calculations
- Historical performance patterns
- Random factors to simulate real-world unpredictability
- Score predictions based on team capabilities

### Real-time Data

The application integrates with the Sportmonks Cricket API to fetch:
- Live match fixtures
- Match details and statistics
- Team information
- Venue details

Note: If the API is unavailable, the application falls back to mock data to ensure continuous functionality.

## 🐛 Troubleshooting

### Port Already in Use

If you get a "port already in use" error:

**Backend:**
```bash
# Change the port in server.js or set environment variable
PORT=5001 npm start
```

**Frontend:**
```bash
# The app will prompt to use a different port, accept it
```

### Database Errors

If you encounter database errors:
```bash
cd backend
rm cricket.db
npm start  # Database will be recreated automatically
```

### Authentication Issues

If you're having login issues:
- Clear your browser's localStorage
- Restart both frontend and backend servers
- Use the correct credentials (user/pass)

## 🚀 Future Enhancements

- [ ] Real-time score updates
- [ ] Advanced ML-based predictions
- [ ] Player statistics integration
- [ ] Match commentary
- [ ] Social sharing features
- [ ] Multiple user accounts
- [ ] Email notifications
- [ ] Historical match analysis

## 📄 License

This project is for educational purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, please open an issue in the repository.

---

Made with ❤️ and ☕ by the Cricket Predictor Team

