# MMQ TECH - Netlify Deployment Guide

This guide will help you deploy your MMQ TECH website to Netlify.

## 🚀 Quick Deployment Steps

### Method 1: Deploy via Git (Recommended)

#### 1. **Push to GitHub**
```bash
git add .
git commit -m "Ready for Netlify deployment"
git push origin main
```

#### 2. **Connect to Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Choose "GitHub" and authorize Netlify
4. Select your `mmq-tech-vision` repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `18` (in advanced settings)

#### 3. **Add Environment Variables**
In Netlify Dashboard → Site Settings → Environment Variables, add:
```
VITE_SUPABASE_URL=https://bhjnyvhuppcposzvenhc.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJoam55dmh1cHBjcG9zenZlbmhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5ODc2MzEsImV4cCI6MjA3MjU2MzYzMX0.CyIARZLW5SEhh1ee22MjGrkUWjxCElZ__lCt0DnuKHU
```

#### 4. **Deploy**
Click "Deploy site" - Netlify will automatically build and deploy your site!

### Method 2: Manual Deployment

#### 1. **Build the Project**
```bash
npm run build
```

#### 2. **Deploy to Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `dist` folder to Netlify
3. Your site will be deployed instantly!

## ⚙️ Configuration Files

### `netlify.toml` (Already Created)
- Configures build settings
- Sets up SPA redirects
- Adds security headers
- Optimizes caching

### Build Settings
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Node Version**: `18+`

## 🔧 Environment Variables Required

Make sure to add these in Netlify Dashboard:

| Variable | Value |
|----------|-------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key |

## 🎯 Post-Deployment Checklist

After deployment, verify:

- [ ] Website loads correctly
- [ ] All pages are accessible
- [ ] Contact form works (Supabase integration)
- [ ] Images load properly
- [ ] Social media links work
- [ ] Navigation functions correctly
- [ ] Mobile responsiveness
- [ ] Performance is good

## 🌐 Custom Domain (Optional)

### Add Custom Domain:
1. In Netlify Dashboard → Domain Settings
2. Add your custom domain
3. Update DNS records as instructed
4. SSL certificate will be automatically generated

## 🔒 Security Features Enabled

- **HTTPS by default**
- **Security headers**
- **XSS protection**
- **Content type validation**
- **Frame protection**

## 📊 Performance Optimizations

- **Asset caching** (1 year for static assets)
- **Gzip compression** (automatic)
- **CDN distribution** (global)
- **Image optimization** (automatic)

## 🚨 Troubleshooting

### Common Issues:

#### 1. **Build Fails**
- Check Node version (use 18+)
- Verify all dependencies are installed
- Check for TypeScript errors

#### 2. **Environment Variables**
- Ensure they start with `VITE_`
- Check they're set in Netlify Dashboard
- Restart deployment after adding

#### 3. **404 Errors**
- Verify `netlify.toml` redirects are set
- Check SPA routing configuration

#### 4. **Supabase Not Working**
- Verify environment variables are correct
- Check Supabase project is active
- Test database connection

## 📈 Monitoring

After deployment, monitor:
- **Analytics** (Netlify Analytics)
- **Performance** (Lighthouse scores)
- **Error tracking** (Netlify logs)
- **Form submissions** (Supabase dashboard)

## 🎉 Success!

Your MMQ TECH website will be live at:
`https://amazing-site-name.netlify.app`

You can customize the domain name in Netlify settings.

---

**Happy deploying! 🚀**
