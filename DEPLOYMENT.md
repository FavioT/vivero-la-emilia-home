# Vercel Deployment Configuration for Florería Web

This project is configured to deploy on Vercel automatically.

## Deployment Steps

1. **Connect Repository**
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Import your repository (GitHub)

2. **Automatic Setup**
   - Vercel automatically detects Next.js
   - No additional configuration needed
   - Builds and deploys on every push to main

3. **Environment Variables** (if needed)
   - Add any `.env` variables in Vercel project settings
   - Go to: Project Settings → Environment Variables
   - They'll be automatically loaded during build and runtime

## What's Included

- `.vercelignore` - Files to exclude from deployment
- `.env.example` - Template for environment variables
- `package.json` - Configured for Vercel (npm run build, npm start)
- `next.config.js` - Next.js optimization settings

## Important Notes

✅ This is a static Next.js application, no backend needed
✅ Images are optimized automatically by Next.js
✅ QR codes are generated client-side
✅ All data is currently mockup (ready to connect Supabase)
✅ No database or external dependencies required

## If Deploy Fails

1. **Check Node version** - Vercel uses Node 18+ by default
2. **Clear build cache** - In Vercel: Settings → Advanced → Clear Build Cache
3. **Redeploy** - Click "Redeploy" button
4. **Check logs** - Full logs available in Deployment tab

---

For more info: [Vercel Next.js Documentation](https://vercel.com/docs/frameworks/nextjs)

