# GlowSkin AI - Deployment Guide

## Quick Start (Local Development)

1. **Install Dependencies**
   ```bash
   # Frontend
   npm install
   
   # Backend
   cd backend && npm install
   ```

2. **Start Development Servers**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev
   
   # Terminal 2 - Frontend
   npm start
   ```

3. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

## Production Deployment Options

### Option 1: Docker (Recommended)

1. **Build and Run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

2. **Access the Application**
   - Application: http://localhost:3000
   - API: http://localhost:3001

### Option 2: Manual Deployment

1. **Build Frontend**
   ```bash
   npm run build
   ```

2. **Start Backend**
   ```bash
   cd backend && npm start
   ```

3. **Serve Frontend**
   ```bash
   npx serve -s build -l 3000
   ```

### Option 3: Cloud Platforms

#### Vercel (Frontend) + Railway/Render (Backend)

**Frontend (Vercel):**
1. Connect your GitHub repository to Vercel
2. Set environment variables:
   - `REACT_APP_API_URL=https://your-backend-url.com`
3. Deploy automatically on push

**Backend (Railway/Render):**
1. Connect your GitHub repository
2. Set environment variables from `backend/.env`
3. Deploy the backend folder

#### Netlify (Frontend) + Heroku (Backend)

**Frontend (Netlify):**
1. Build command: `npm run build`
2. Publish directory: `build`
3. Environment variables: `REACT_APP_API_URL`

**Backend (Heroku):**
1. Create `Procfile`: `web: node backend/server.js`
2. Set environment variables
3. Deploy

## Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:3001
REACT_APP_APP_NAME=GlowSkin AI
REACT_APP_VERSION=1.0.0
```

### Backend (backend/.env)
```
PORT=3001
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

## Health Checks

- Backend Health: `GET /api/health`
- Expected Response: `{"status": "healthy", "timestamp": "...", "version": "1.0.0"}`

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure `FRONTEND_URL` in backend matches your frontend domain
   - Check CORS configuration in `backend/server.js`

2. **API Connection Failed**
   - Verify `REACT_APP_API_URL` points to correct backend URL
   - Check if backend is running and accessible

3. **Build Failures**
   - Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
   - Check Node.js version compatibility (requires Node 16+)

### Performance Optimization

1. **Enable Gzip Compression** (already configured)
2. **Use CDN** for static assets
3. **Implement Caching** headers
4. **Monitor with Health Checks**

## Security Considerations

- Rate limiting is enabled (100 requests per 15 minutes)
- Helmet.js for security headers
- CORS properly configured
- Environment variables for sensitive data

## Monitoring

The application includes:
- Health check endpoint
- Request logging with Morgan
- Error handling middleware
- Connection status indicators

## Scaling

For high traffic:
1. Use Docker with multiple replicas
2. Add Redis for session storage
3. Implement database for persistent storage
4. Use load balancer (nginx configuration included)