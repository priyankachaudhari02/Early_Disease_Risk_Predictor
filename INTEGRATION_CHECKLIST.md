# EDRPAC Integration Checklist

## Complete Setup Guide - Step by Step

### Phase 1: Initial Setup

- [ ] Clone repository
- [ ] Install Node.js 18+
- [ ] Install MongoDB locally or create MongoDB Atlas account
- [ ] Fork/Clone the project repository
- [ ] Create feature branch for development

### Phase 2: Backend Setup

- [ ] Navigate to `server/` directory
- [ ] Run `npm install` to install dependencies
- [ ] Create `.env` file from `.env.example`
- [ ] Configure MongoDB URI:
  - [ ] Local: `mongodb://localhost:27017/edrpac`
  - [ ] Atlas: `mongodb+srv://username:password@cluster.mongodb.net/edrpac`
- [ ] Set JWT_SECRET to a strong random string
- [ ] Set PORT=5000
- [ ] Run `npm run dev` to start backend
- [ ] Verify server running on http://localhost:5000
- [ ] Test health endpoint: `curl http://localhost:5000/api/auth/me` (should fail without token)

### Phase 3: Frontend Setup

- [ ] In root directory, run `npm install`
- [ ] Create `.env.local` file from `.env.local.example`
- [ ] Set `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
- [ ] Run `npm run dev` to start frontend
- [ ] Verify frontend running on http://localhost:3000
- [ ] Check that theme switcher works

### Phase 4: API Integration Testing

- [ ] Test user registration:
  \`\`\`bash
  curl -X POST http://localhost:5000/api/auth/register \
    -H "Content-Type: application/json" \
    -d '{"name":"Test","email":"test@example.com","password":"password123","confirmPassword":"password123"}'
  \`\`\`
- [ ] Verify response contains JWT token
- [ ] Test user login with created credentials
- [ ] Store token for further testing
- [ ] Test authenticated endpoint with token header

### Phase 5: Frontend Authentication Testing

- [ ] Go to http://localhost:3000/auth/register
- [ ] Create new account with test credentials
- [ ] Verify redirect to dashboard on successful registration
- [ ] Logout and test login page
- [ ] Verify token stored in localStorage
- [ ] Test logout functionality
- [ ] Verify redirect to login on token expiration

### Phase 6: Disease Prediction Integration

- [ ] Go to http://localhost:3000/diabetes
- [ ] Fill in health metrics
- [ ] Click "Assess Risk"
- [ ] Verify API call to `/api/predictions`
- [ ] Check result displays risk score and level
- [ ] Repeat for other disease predictors:
  - [ ] Heart Disease (/heart)
  - [ ] Kidney Disease (/kidney)
  - [ ] Cancer (/cancer)
  - [ ] Piles (/piles)

### Phase 7: BMI Calculator Testing

- [ ] Go to http://localhost:3000/bmi
- [ ] Enter height and weight
- [ ] Click "Calculate BMI"
- [ ] Verify API call to `/api/health/calculate-bmi`
- [ ] Check result displays BMI and category

### Phase 8: PDF Report Generation

- [ ] Complete a disease prediction
- [ ] Click "Download PDF Report"
- [ ] Verify API call to `/api/reports/:predictionId`
- [ ] Confirm PDF downloads successfully
- [ ] Check PDF contains user data and recommendations

### Phase 9: History & Profile Testing

- [ ] Go to http://localhost:3000/history
- [ ] Verify list shows previous predictions
- [ ] Test delete functionality
- [ ] Go to http://localhost:3000/profile
- [ ] Update profile information
- [ ] Verify data persists after refresh
- [ ] Update health vitals
- [ ] Test form validation

### Phase 10: Theme Testing

- [ ] Test all 4 themes:
  - [ ] Light Theme
  - [ ] Dark Theme
  - [ ] Professional Theme
  - [ ] Wellness Theme
- [ ] Verify animations work smoothly
- [ ] Test on mobile viewport
- [ ] Verify responsive design

### Phase 11: Error Handling Testing

- [ ] Test with invalid credentials
- [ ] Verify error messages display
- [ ] Test network error handling
- [ ] Test with expired token (logout, wait 7 days, or manually expire)
- [ ] Verify redirect to login on 401 error
- [ ] Test missing required fields
- [ ] Verify input validation messages

### Phase 12: Database Verification

- [ ] Connect to MongoDB (local or Atlas)
- [ ] Verify users collection exists
- [ ] Check user document structure:
  - [ ] name, email, password (hashed)
  - [ ] health data fields
  - [ ] timestamps
- [ ] Verify predictions collection exists
- [ ] Check prediction document structure:
  - [ ] userId reference
  - [ ] diseaseType
  - [ ] riskScore, riskLevel
  - [ ] recommendations
- [ ] Verify reports collection exists

### Phase 13: Security Testing

- [ ] Verify passwords are hashed in database (not plain text)
- [ ] Test token refresh on each request
- [ ] Verify user can only access their own data
- [ ] Test SQL injection prevention (if applicable)
- [ ] Verify XSS prevention in forms
- [ ] Test CORS headers in responses
- [ ] Verify sensitive data not exposed in responses

### Phase 14: Performance Testing

- [ ] Measure prediction API response time (should be < 2 seconds)
- [ ] Test with multiple users simultaneously
- [ ] Verify database queries are indexed
- [ ] Check frontend bundle size
- [ ] Test lazy loading on History page
- [ ] Verify image optimization
- [ ] Check API response caching

### Phase 15: Mobile Testing

- [ ] Test on iOS (Safari)
- [ ] Test on Android (Chrome)
- [ ] Verify touch interactions work
- [ ] Test form inputs on mobile keyboard
- [ ] Verify all buttons are touch-friendly
- [ ] Test theme switcher on mobile
- [ ] Check landscape orientation

### Phase 16: Deployment Preparation

- [ ] Create GitHub repository
- [ ] Push code to GitHub (staging branch)
- [ ] Review environment variables for production
- [ ] Create Vercel account for frontend
- [ ] Create Heroku account for backend
- [ ] Create MongoDB Atlas for database
- [ ] Prepare production environment files
- [ ] Update CORS origin for production domain
- [ ] Set up custom domain (optional)

### Phase 17: Production Deployment

**Backend:**
- [ ] Deploy to Heroku/Railway
- [ ] Set production environment variables
- [ ] Verify backend running on production URL
- [ ] Test API endpoints on production
- [ ] Set up error monitoring (Sentry)
- [ ] Configure logging

**Frontend:**
- [ ] Update NEXT_PUBLIC_API_URL to production backend
- [ ] Deploy to Vercel
- [ ] Set production environment variables
- [ ] Verify frontend loads correctly
- [ ] Test user registration → login → prediction flow
- [ ] Verify HTTPS is enabled
- [ ] Set up custom domain (optional)

**Database:**
- [ ] MongoDB Atlas configured
- [ ] Whitelist production IP addresses
- [ ] Create backup strategy
- [ ] Set up monitoring alerts
- [ ] Test backup restoration

### Phase 18: Post-Deployment

- [ ] Monitor logs for errors
- [ ] Test user registration flow
- [ ] Verify email/notifications (if implemented)
- [ ] Set up automated backups
- [ ] Configure rate limiting
- [ ] Monitor API performance
- [ ] Set up analytics (Google Analytics, Vercel Analytics)
- [ ] Create support documentation

### Phase 19: Ongoing Maintenance

- [ ] Set up automated tests
- [ ] Create CI/CD pipeline
- [ ] Schedule security audits
- [ ] Monitor server performance
- [ ] Keep dependencies updated
- [ ] Review and optimize database queries
- [ ] Monitor user feedback
- [ ] Plan feature updates

## Testing Commands

### Backend Testing
\`\`\`bash
# Check if server is running
curl http://localhost:5000

# Test database connection
curl http://localhost:5000/api/health/calculate-bmi \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"height": 170, "weight": 70}'

# Test with authentication
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:5000/api/predictions
\`\`\`

### Frontend Testing
\`\`\`bash
# Build frontend
npm run build

# Start production server
npm start

# Run tests (if configured)
npm test
\`\`\`

## Troubleshooting Guide

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Check MONGODB_URI, ensure MongoDB is running |
| API calls return 401 | Verify JWT token in localStorage, check expiration |
| CORS error | Update CORS origin in backend, restart server |
| Predictions not calculated | Check ML predictor logic, verify input data |
| PDF generation fails | Ensure PDFKit is installed, check file permissions |
| Theme not persisting | Clear localStorage, check theme provider setup |
| Mobile layout broken | Check responsive breakpoints, test on actual device |
| Slow API responses | Check database indexes, optimize queries |

## Rollback Plan

If issues occur in production:

1. **Frontend Issues**
   - Revert to previous Vercel deployment
   - Check browser console for errors
   - Clear cache and CDN

2. **Backend Issues**
   - Revert to previous Heroku deployment
   - Check server logs
   - Verify environment variables

3. **Database Issues**
   - Restore from backup
   - Verify data integrity
   - Contact MongoDB support if needed

## Success Criteria

- [ ] All 6 disease predictors working
- [ ] User registration/login functioning
- [ ] PDF reports generating correctly
- [ ] Assessment history tracking working
- [ ] All 4 themes switching smoothly
- [ ] Mobile responsive on all devices
- [ ] No console errors in browser
- [ ] No server errors in logs
- [ ] Response time < 2 seconds for predictions
- [ ] All API endpoints returning correct status codes
- [ ] Deployed successfully to production
- [ ] SSL/HTTPS working
- [ ] User data persisting correctly
