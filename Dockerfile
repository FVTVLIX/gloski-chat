# Multi-stage build for React frontend
FROM node:18-alpine as frontend-build

WORKDIR /app

# Copy frontend package files
COPY package*.json ./
RUN npm ci --only=production

# Copy frontend source
COPY src/ ./src/
COPY public/ ./public/
COPY tailwind.config.js ./

# Build frontend
RUN npm run build

# Backend stage
FROM node:18-alpine as backend

WORKDIR /app

# Copy backend package files
COPY backend/package*.json ./
RUN npm ci --only=production

# Copy backend source
COPY backend/ ./

# Final stage
FROM node:18-alpine

WORKDIR /app

# Install serve to serve static files
RUN npm install -g serve

# Copy backend
COPY --from=backend /app ./backend/

# Copy frontend build
COPY --from=frontend-build /app/build ./frontend/

# Create startup script
RUN echo '#!/bin/sh' > start.sh && \
    echo 'cd /app/backend && node server.js &' >> start.sh && \
    echo 'cd /app/frontend && serve -s . -l 3000' >> start.sh && \
    chmod +x start.sh

EXPOSE 3000 3001

CMD ["./start.sh"]