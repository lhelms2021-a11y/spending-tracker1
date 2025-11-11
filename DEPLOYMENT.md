# 🚀 Netlify Deployment Guide

This guide will help you deploy your Spending Tracker application to Netlify.

## Prerequisites

- GitHub account
- Netlify account (free tier works great!)
- Git installed on your machine

## Step 1: Prepare Your Repository

### Initialize Git (if not already done)

```bash
git init
git add .
git commit -m "Initial commit: Spending Tracker application"
```

### Create a GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it something like `spending-tracker`
3. Don't initialize with README (we already have one)

### Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/spending-tracker.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Netlify

### Option A: Manual Deploy via Netlify UI

1. **Log in to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign in with your GitHub account

2. **Import Project**
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Authorize Netlify to access your repositories
   - Select your `spending-tracker` repository

3. **Configure Build Settings**
   
   Netlify should auto-detect these settings from `netlify.toml`, but verify:
   
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** 18

4. **Deploy**
   - Click "Deploy site"
   - Wait for the build to complete (usually 1-2 minutes)
   - Your site will be live at a URL like `https://random-name-123456.netlify.app`

### Option B: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## Step 3: Custom Domain (Optional)

1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Follow the instructions to configure your domain

## Step 4: Verify Deployment

Once deployed, test these features:

- ✅ Add a transaction
- ✅ Edit a transaction
- ✅ Delete a transaction
- ✅ Filter by month
- ✅ Filter by category
- ✅ Check if data persists after page refresh (LocalStorage)
- ✅ Test on mobile device

## Configuration Files

### netlify.toml

This file is already configured with:

- **Build settings** - Correct build command and publish directory
- **SPA routing** - Redirects for single-page application
- **Security headers** - X-Frame-Options, XSS Protection, etc.
- **Cache headers** - Optimized caching for assets
- **Node version** - Node 18 for build environment

### .gitignore

Updated to exclude:

- `node_modules/` - Dependencies
- `dist/` - Build output
- `.env*` - Environment variables
- `.netlify/` - Netlify local folder
- Editor and OS files

## Continuous Deployment

Once connected to GitHub, Netlify will automatically:

- **Deploy on push** - Every push to `main` triggers a new deployment
- **Deploy previews** - Pull requests get preview URLs
- **Rollback** - Easy rollback to previous deployments

## Environment Variables (If Needed in Future)

If you add environment variables later:

1. Go to Site settings → Build & deploy → Environment
2. Add your variables (e.g., `VITE_API_KEY`)
3. Redeploy the site

**Note:** Vite requires env vars to be prefixed with `VITE_`

## Troubleshooting

### Build Fails

- Check build logs in Netlify dashboard
- Ensure all dependencies are in `package.json`
- Verify Node version compatibility

### 404 Errors on Refresh

- The `netlify.toml` redirects should handle this
- Verify the redirect rule is in place

### LocalStorage Not Working

- Ensure you're using HTTPS (Netlify provides this by default)
- Check browser console for errors

## Performance Optimization

Your app is already optimized with:

- ✅ Vite's optimized production build
- ✅ Code splitting
- ✅ Asset minification
- ✅ Cache headers for static assets
- ✅ Lazy loading where applicable

## Monitoring

Netlify provides:

- **Analytics** - Page views, unique visitors
- **Build logs** - Detailed build information
- **Deploy notifications** - Email/Slack notifications
- **Forms** - If you add forms later

## Cost

- **Free tier includes:**
  - 100 GB bandwidth/month
  - 300 build minutes/month
  - Automatic HTTPS
  - Continuous deployment
  - Deploy previews

This is more than enough for a personal spending tracker!

## Next Steps After Deployment

1. **Share the URL** with friends or colleagues
2. **Set up custom domain** (optional)
3. **Enable Netlify Analytics** for insights
4. **Add to home screen** on mobile for app-like experience

---

## Quick Deploy Checklist

- [ ] Git repository initialized
- [ ] Code pushed to GitHub
- [ ] Netlify account created
- [ ] Repository connected to Netlify
- [ ] Build settings verified
- [ ] Site deployed successfully
- [ ] All features tested on live site
- [ ] Mobile responsiveness verified

**Your Spending Tracker is now live! 🎉**

For support, check [Netlify Documentation](https://docs.netlify.com)
