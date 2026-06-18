# EDRPAC - Complete Setup Guide

## Project Overview

EDRPAC (Early Disease Risk Predictor and Consultant) is a comprehensive web application that combines:
- Modern React/Next.js frontend with Framer Motion animations
- Node.js/Express backend with ML-powered disease prediction
- MongoDB database for user data persistence
- PDF report generation
- Secure authentication system

## Prerequisites

- Node.js 18+ and npm
- MongoDB 5.0+ (local or MongoDB Atlas)
- Git

## Installation

### 1. Clone the Repository

\`\`\`bash
git clone <repository-url>
cd edrpac
\`\`\`

### 2. Frontend Setup

\`\`\`bash
# Install dependencies
npm install

# Create environment file
cp .env.local.example .env.local

# Update .env.local with your backend API URL
# NEXT_PUBLIC_API_URL=http://localhost:5000/api
\`\`\`

### 3. Backend Setup

\`\`\`bash
cd server

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your settings
# MONGODB_URI=mongodb://localhost:27017/edrpac
# JWT_SECRET=your-secret-key-here
# PORT=5000
\`\`\`

### 4. MongoDB Setup

**Option A: Local MongoDB**
\`\`\`bash
# Install MongoDB
# macOS with Homebrew:
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Windows: Download from https://www.mongodb.com/try/download/community
# Linux: Follow distribution-specific instructions
\`\`\`

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string
5. Update MONGODB_URI in .env

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
\`\`\`bash
cd server
npm run dev
# Server runs on http://localhost:5000
\`\`\`

**Terminal 2 - Frontend:**
\`\`\`bash
npm run dev
# Frontend runs on http://localhost:3000
\`\`\`

### Testing

1. Open http://localhost:3000 in your browser
2. Click "Sign Up" to create an account
3. Fill in registration details
4. Login with your credentials
5. Navigate to any disease predictor page
6. Enter health data and submit
7. View results with AI-powered recommendations

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Predictions
- `GET /api/predictions` - Get all user predictions
- `POST /api/predictions` - Create new prediction
- `GET /api/predictions/:id` - Get specific prediction
- `DELETE /api/predictions/:id` - Delete prediction

### Reports
- `GET /api/reports` - Get all reports
- `POST /api/reports/:predictionId` - Generate PDF report
- `GET /api/reports/:reportId/download` - Download PDF

### Health Data
- `POST /api/health/calculate-bmi` - Calculate BMI
- `GET /api/health/tips/:diseaseType` - Get health tips

## Disease Predictors Implemented

1. **Diabetes Predictor** - `/diabetes`
   - Input: Age, BMI, Glucose level, Family history
   - Output: Risk score with personalized recommendations

2. **Heart Disease Predictor** - `/heart`
   - Input: Age, Cholesterol, BP, Smoking status
   - Output: Cardiovascular risk assessment

3. **Kidney Disease Predictor** - `/kidney`
   - Input: Age, BP, Glucose, Creatinine levels
   - Output: Renal function risk score

4. **Cancer Risk Assessor** - `/cancer`
   - Input: Age, Smoking, Alcohol, Family history
   - Output: Cancer risk probability

5. **Piles Assessor** - `/piles`
   - Input: Age, Diet, Exercise, Stress
   - Output: Hemorrhoid risk level

6. **BMI Calculator** - `/bmi`
   - Input: Height, Weight
   - Output: BMI category with recommendations

## Features

✅ User Authentication with JWT tokens
✅ 4 Professional Themes (Light, Dark, Professional, Wellness)
✅ Real-time disease risk prediction
✅ Framer Motion smooth animations
✅ Fully responsive mobile design
✅ PDF report generation and download
✅ Assessment history tracking
✅ User profile management
✅ Health tips and recommendations
✅ Secure data storage in MongoDB

## Deployment

### Deploy Frontend to Vercel

\`\`\`bash
# Login to Vercel
npm install -g vercel
vercel login

# Deploy
vercel
\`\`\`

### Deploy Backend to Heroku

\`\`\`bash
# Create Heroku account at heroku.com
# Install Heroku CLI

# Login and create app
heroku login
heroku create your-app-name

# Deploy
git push heroku main

# Set environment variables
heroku config:set MONGODB_URI=your-mongo-url
heroku config:set JWT_SECRET=your-secret
\`\`\`

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or check MongoDB Atlas connection string
- Verify MONGODB_URI in .env file

### API Requests Failing
- Check if backend is running on http://localhost:5000
- Verify NEXT_PUBLIC_API_URL in .env.local

### Authentication Issues
- Clear browser localStorage: `localStorage.clear()`
- Ensure JWT_SECRET is set consistently
- Check token expiration (default: 7 days)

### CORS Errors
- Backend CORS is configured for localhost:3000
- Update allowed origins in production

## Technologies Used

**Frontend:**
- Next.js 16 with App Router
- Tailwind CSS v4
- Framer Motion
- Lucide Icons
- Axios

**Backend:**
- Node.js
- Express.js
- MongoDB & Mongoose
- JWT Authentication
- PDFKit for reports
- Bcryptjs for password hashing

**Deployment:**
- Vercel (Frontend)
- Heroku (Backend)
- MongoDB Atlas (Database)

## Contributing

1. Create feature branches
2. Make changes with meaningful commits
3. Push to repository
4. Create pull request

## Support

For issues and questions:
- Check documentation in README.md
- Review API endpoints in server/README.md
- Check browser console for errors
- Review server logs

## License

MIT License - see LICENSE file for details
