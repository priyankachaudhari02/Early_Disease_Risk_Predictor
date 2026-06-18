# Frontend Deployment to Vercel

## Prerequisites
- Vercel account (free at vercel.com)
- GitHub repository with your code

## One-Click Deploy

1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Set environment variables:
   \`\`\`
   NEXT_PUBLIC_API_URL=https://your-backend-api.com/api
   \`\`\`
4. Click Deploy

## Manual Deployment via CLI

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# For production
vercel --prod
\`\`\`

## Configuration

Create `vercel.json`:
\`\`\`json
{
  "env": {
    "NEXT_PUBLIC_API_URL": "@api_url"
  },
  "buildCommand": "npm run build",
  "outputDirectory": ".next"
}
\`\`\`

## Environment Variables in Vercel Dashboard

1. Go to Project Settings → Environment Variables
2. Add:
   - Key: `NEXT_PUBLIC_API_URL`
   - Value: Your backend API URL
   - Environments: Production, Preview, Development
3. Redeploy after adding variables

## Custom Domain

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. SSL certificate auto-provisions (free)

## Performance Optimization

- Vercel automatically optimizes images
- Enable ISR (Incremental Static Regeneration)
- Use Vercel Analytics for monitoring
- Enable Vercel Edge Functions if needed
