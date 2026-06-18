# Backend Deployment Guide

## Heroku Deployment

### Prerequisites
- Heroku CLI installed
- Heroku account created
- MongoDB Atlas account for cloud database

### Steps

1. **Login to Heroku**
   \`\`\`bash
   heroku login
   \`\`\`

2. **Create Heroku App**
   \`\`\`bash
   heroku create your-app-name
   \`\`\`

3. **Set Environment Variables**
   \`\`\`bash
   heroku config:set MONGODB_URI=your-mongodb-atlas-url
   heroku config:set JWT_SECRET=your-secret-key
   heroku config:set NODE_ENV=production
   \`\`\`

4. **Deploy**
   \`\`\`bash
   git push heroku main
   \`\`\`

5. **Check Logs**
   \`\`\`bash
   heroku logs --tail
   \`\`\`

## Docker Deployment

### Create Dockerfile

\`\`\`dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["node", "server/server.js"]
\`\`\`

### Build and Run

\`\`\`bash
docker build -t edrpac-backend .
docker run -e MONGODB_URI=your-url -e JWT_SECRET=your-secret -p 5000:5000 edrpac-backend
\`\`\`

## Environment Variables for Production

\`\`\`
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/edrpac
JWT_SECRET=your-strong-secret-key
PORT=5000
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-url.com
\`\`\`

## API Base URL Configuration

Update frontend .env.local:
\`\`\`
NEXT_PUBLIC_API_URL=https://your-backend-url.herokuapp.com/api
\`\`\`
