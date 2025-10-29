# 🚀 Deployment Guide

This guide will help you deploy the Advanced Cricket Predictor to production.

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Production database ready
- [ ] API keys secured
- [ ] CORS configured for production domain

## Deployment Options

### Option 1: Traditional Server (VPS/Dedicated)

#### Backend Deployment

1. **Prepare the Server**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2
```

2. **Deploy Backend**
```bash
# Clone repository
git clone <your-repo-url>
cd Advanced_Cricket_Predictor/backend

# Install dependencies
npm install --production

# Create .env file
nano .env
# Add your production environment variables

# Start with PM2
pm2 start server.js --name "cricket-backend"
pm2 save
pm2 startup
```

3. **Configure Nginx (Reverse Proxy)**
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Frontend Deployment

1. **Build for Production**
```bash
cd frontend

# Create production .env
nano .env.production
# Add: REACT_APP_API_URL=https://api.yourdomain.com

# Build
npm run build
```

2. **Deploy to Nginx**
```bash
# Copy build files
sudo cp -r build/* /var/www/cricket-predictor/

# Nginx configuration
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/cricket-predictor;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Option 2: Heroku

#### Backend on Heroku

1. **Prepare for Heroku**
```bash
cd backend

# Create Procfile
echo "web: node server.js" > Procfile

# Initialize git if not already
git init
```

2. **Deploy**
```bash
# Create Heroku app
heroku create cricket-predictor-api

# Set environment variables
heroku config:set SECRET_KEY=your_secret_key
heroku config:set API_TOKEN=your_api_token

# Deploy
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

#### Frontend on Vercel/Netlify

**Vercel:**
```bash
cd frontend
npm install -g vercel
vercel
# Follow prompts
```

**Netlify:**
```bash
cd frontend
npm run build
# Drag and drop 'build' folder to netlify.com
```

### Option 3: Docker

1. **Backend Dockerfile**
```dockerfile
# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
```

2. **Frontend Dockerfile**
```dockerfile
# frontend/Dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

3. **Docker Compose**
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - SECRET_KEY=${SECRET_KEY}
      - API_TOKEN=${API_TOKEN}
    volumes:
      - ./backend/cricket.db:/app/cricket.db

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
    environment:
      - REACT_APP_API_URL=http://localhost:5000
```

4. **Deploy**
```bash
docker-compose up -d
```

## Environment Variables

### Backend (.env)
```env
PORT=5000
SECRET_KEY=your_very_secure_secret_key
API_TOKEN=your_sportmonks_api_token
DB_PATH=./cricket.db
FRONTEND_URL=https://yourdomain.com
```

### Frontend (.env.production)
```env
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_ENV=production
```

## Database Setup

### SQLite (Current)
- Already configured
- Database file created automatically
- Backup regularly: `cp cricket.db cricket.db.backup`

### Upgrade to PostgreSQL (Optional)
```bash
# Install pg
npm install pg

# Update server.js to use PostgreSQL instead of SQLite
# Configure DATABASE_URL environment variable
```

## Security Best Practices

1. **Use HTTPS**
   - Get free SSL from Let's Encrypt
   - Force HTTPS redirects

2. **Secure Environment Variables**
   - Never commit .env files
   - Use secret management services

3. **Rate Limiting**
```javascript
// Add to server.js
const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});

app.use(limiter);
```

4. **Helmet.js for Security Headers**
```bash
npm install helmet
```
```javascript
const helmet = require('helmet');
app.use(helmet());
```

## Monitoring

### PM2 Monitoring
```bash
pm2 monit
pm2 logs cricket-backend
```

### Log Management
```bash
# Setup log rotation
pm2 install pm2-logrotate
```

## Backup Strategy

1. **Database Backups**
```bash
# Create cron job for daily backups
0 2 * * * cp /path/to/cricket.db /path/to/backups/cricket-$(date +\%Y\%m\%d).db
```

2. **Code Backups**
   - Use Git for version control
   - Regular commits and pushes

## Troubleshooting

### Backend not starting
```bash
pm2 logs cricket-backend
# Check for port conflicts, database access, etc.
```

### Frontend not connecting to backend
- Check CORS configuration
- Verify API URL in frontend .env
- Check network/firewall rules

### Database errors
```bash
# Check permissions
ls -la cricket.db

# Reset database
rm cricket.db
pm2 restart cricket-backend
```

## Performance Optimization

1. **Enable Gzip Compression**
```javascript
const compression = require('compression');
app.use(compression());
```

2. **Frontend Optimization**
   - Already minified in build
   - Consider CDN for static assets

3. **Caching**
```javascript
// Cache fixtures for 5 minutes
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 300 });
```

## Scaling

### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Multiple backend instances
- Shared database

### Vertical Scaling
- Upgrade server resources
- Optimize queries
- Add Redis for caching

---

## Support

For deployment issues, check:
- [README.md](README.md) - Main documentation
- [TESTING_CHECKLIST.md](TESTING_CHECKLIST.md) - Verify functionality
- Server logs
- Browser console

Good luck with your deployment! 🚀

