# EDRPAC - Early Disease Risk Predictor and Consultant

A modern, full-stack health assessment application that uses machine learning to predict disease risks based on user health data.

## Features

- 🏥 **Multi-Disease Prediction**: Diabetes, Heart Disease, Kidney Disease, Cancer, Piles
- 🎨 **4 Professional Themes**: Light, Dark, Professional, Wellness modes
- 📊 **Real-time Analytics**: Risk scores with AI-powered insights
- 📄 **PDF Reports**: Download comprehensive health reports
- 🔐 **Secure Authentication**: JWT-based user authentication
- 📱 **Fully Responsive**: Works seamlessly on mobile, tablet, desktop
- ⚡ **Smooth Animations**: Framer Motion for elegant UI transitions
- 💾 **Persistent History**: Track all assessments over time
- 🎯 **Personalized Recommendations**: Customized health tips based on results

## Tech Stack

### Frontend
- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **UI Components**: Shadcn/ui

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **PDF Generation**: PDFKit
- **Password Hashing**: Bcryptjs

### Deployment
- **Frontend**: Vercel
- **Backend**: Heroku / Railway / Any Node.js host
- **Database**: MongoDB Atlas

## Quick Start

### Development Setup

1. **Clone Repository**
   \`\`\`bash
   git clone <repo-url>
   cd edrpac
   \`\`\`

2. **Backend Setup**
   \`\`\`bash
   cd server
   npm install
   cp .env.example .env
   # Update .env with MongoDB URI and JWT secret
   npm run dev
   \`\`\`

3. **Frontend Setup** (in another terminal)
   \`\`\`bash
   npm install
   cp .env.local.example .env.local
   npm run dev
   \`\`\`

4. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

## Usage

### Register & Login
1. Navigate to http://localhost:3000
2. Click "Sign Up" to create account
3. Provide name, email, and password
4. Login with credentials

### Take Health Assessment
1. Go to any disease predictor page (Diabetes, Heart, etc.)
2. Fill in your health metrics using sliders
3. Click "Assess Risk"
4. View personalized results and recommendations

### Download Report
1. After getting results
2. Click "Download PDF Report"
3. Report includes your health data and recommendations

### View History
1. Go to History page
2. See all previous assessments
3. Download or delete past reports

## API Endpoints

### Authentication
\`\`\`
POST   /api/auth/register       - Register user
POST   /api/auth/login          - Login user
GET    /api/auth/me             - Get current user
\`\`\`

### Predictions
\`\`\`
GET    /api/predictions         - Get all user predictions
POST   /api/predictions         - Create new prediction
GET    /api/predictions/:id     - Get specific prediction
DELETE /api/predictions/:id     - Delete prediction
\`\`\`

### Reports
\`\`\`
GET    /api/reports             - Get all reports
POST   /api/reports/:predictionId - Generate PDF report
GET    /api/reports/:reportId/download - Download PDF
\`\`\`

### Health Data
\`\`\`
POST   /api/health/calculate-bmi - Calculate BMI
GET    /api/health/tips/:diseaseType - Get health tips
\`\`\`

## Disease Predictors

### 1. Diabetes Risk Assessment
- **Input**: Age, BMI, Glucose level, Family history, Lifestyle
- **Output**: Risk percentage with dietary recommendations

### 2. Heart Disease Predictor
- **Input**: Age, Cholesterol, Blood pressure, Smoking status
- **Output**: Cardiovascular risk score

### 3. Kidney Disease Predictor
- **Input**: Age, Blood pressure, Glucose, Creatinine levels
- **Output**: Renal function risk assessment

### 4. Cancer Risk Assessor
- **Input**: Age, Smoking, Alcohol consumption, Family history
- **Output**: Cancer probability with prevention tips

### 5. Piles Risk Assessor
- **Input**: Diet, Exercise level, Age, Stress
- **Output**: Hemorrhoid risk level

### 6. BMI Calculator
- **Input**: Height and weight
- **Output**: BMI value with health category

## Themes

Switch between 4 professional themes:
- **Light Theme**: Clean, bright interface with healthcare blue
- **Dark Theme**: Eye-friendly dark mode with vibrant accents
- **Professional Theme**: Corporate navy for institutional settings
- **Wellness Theme**: Calming green for health-focused experience

## Database Schema

### User Model
- Personal information (name, email, DOB, gender)
- Health metrics (height, weight, blood type)
- Medical history and allergies
- Lifestyle factors (exercise, diet, stress)
- Family disease history
- Vitals (BP, heart rate, glucose, cholesterol)

### Prediction Model
- User reference
- Disease type
- Input health data
- Risk score and level
- ML model used
- Recommendations and warnings
- Test recommendations

### Report Model
- User and prediction references
- PDF file data
- Generation status
- Download tracking
- Share history

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ HTTPS in production
- ✅ Secure session management
- ✅ Input validation and sanitization
- ✅ CORS protection
- ✅ SQL injection prevention

## Performance

- Optimized images with Next.js Image component
- Lazy loading of components
- API response caching with SWR
- Database indexing on frequently queried fields
- Pagination for history and reports
- Production-ready build optimization

## Project Structure

\`\`\`
edrpac/
├── app/                    # Next.js app directory
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   ├── diabetes/          # Disease predictor pages
│   ├── cancer/
│   ├── kidney/
│   ├── piles/
│   ├── bmi/
│   ├── history/
│   ├── profile/
│   └── settings/
├── components/
│   ├── layout/            # Header, Footer, Navigation
│   ├── pages/             # Page components
│   ├── ui/                # Reusable UI components
│   └── sections/          # Landing page sections
├── lib/
│   ├── api-client.ts      # API configuration
│   └── utils.ts           # Utility functions
├── hooks/
│   └── use-auth.ts        # Authentication hook
├── server/                # Backend
│   ├── routes/            # API route handlers
│   ├── models/            # MongoDB schemas
│   ├── middleware/        # Express middleware
│   ├── ml/                # ML prediction logic
│   ├── utils/             # Utilities (PDF generation)
│   └── server.js          # Entry point
└── public/                # Static assets
\`\`\`

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support & Contact

- 📧 Email: support@edrpac.com
- 💬 Discord: [Join Community](https://discord.gg/edrpac)
- 🐛 Issues: [GitHub Issues](https://github.com/edrpac/issues)
- 📖 Documentation: [Full Docs](https://docs.edrpac.com)

## Roadmap

- [ ] Integration with wearable devices
- [ ] Real-time health monitoring
- [ ] Online doctor consultation
- [ ] Expanded disease models (50+ diseases)
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Integration with national health records

## Acknowledgments

- Dataset sources: UCI Machine Learning, Kaggle
- ML algorithms: scikit-learn
- Icons: Lucide React
- UI Components: Shadcn/ui
- Animations: Framer Motion

---

**Built with ❤️ for better healthcare access**
