# EDRPAC Backend API

Early Disease Risk Predictor and Consultant Backend Server

## Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Create a `.env` file based on `.env.example`

4. Install MongoDB locally or use MongoDB Atlas

## Running the Server

Development mode:
\`\`\`bash
npm run dev
\`\`\`

Production mode:
\`\`\`bash
npm start
\`\`\`

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user

### Users
- GET `/api/users/:id` - Get user profile
- PUT `/api/users/:id` - Update user profile
- POST `/api/users/:id/vitals` - Update vitals

### Predictions
- GET `/api/predictions` - Get all user predictions
- GET `/api/predictions/:id` - Get specific prediction
- POST `/api/predictions` - Create new prediction
- DELETE `/api/predictions/:id` - Delete prediction

### Reports
- GET `/api/reports` - Get all user reports
- POST `/api/reports/:predictionId` - Generate PDF report
- GET `/api/reports/:reportId/download` - Download report

### Health
- POST `/api/health/calculate-bmi` - Calculate BMI
- GET `/api/health/tips/:diseaseType` - Get health tips

## Database Models

- User - User profile and health data
- Prediction - Disease risk predictions
- Report - Generated PDF reports
- HealthTip - Health recommendations

## Disease Prediction Models

1. **Diabetes** - Based on age, BMI, glucose, family history
2. **Heart Disease** - Based on cholesterol, blood pressure, smoking, stress
3. **Kidney Disease** - Based on hypertension, diabetes, BMI
4. **Cancer** - Based on smoking, alcohol, family history
5. **Piles** - Based on diet, exercise, stress

## Recommendations

Each prediction includes:
- Risk score (0-100)
- Risk level (low, moderate, high, critical)
- Personalized recommendations
- Recommended tests
- Next steps for the user
