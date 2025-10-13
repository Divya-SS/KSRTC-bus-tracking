# Free Deployment Guide - KSRTC Bus Tracking System

This guide will help you deploy your bus tracking application completely **FREE** using modern hosting platforms.

## 📋 Prerequisites
- GitHub account
- Your code pushed to a GitHub repository

---

## 🗄️ Step 1: Database Setup (PlanetScale - FREE)

### Option A: PlanetScale (Recommended - True MySQL)

1. **Sign up** at [planetscale.com](https://planetscale.com)
2. **Create a new database**:
   - Click "New database"
   - Name: `ksrtc-bus-tracking`
   - Region: Choose closest to your users
3. **Get connection string**:
   - Go to "Connect"
   - Select "Prisma"
   - Copy the `DATABASE_URL`
   - **Important**: Add `?sslaccept=strict` at the end
4. **Free tier includes**:
   - 5 GB storage
   - 1 billion row reads/month
   - 10 million row writes/month

### Option B: Railway MySQL (Alternative)

1. Sign up at [railway.app](https://railway.app)
2. Create new project → Add MySQL
3. Copy connection string from MySQL service

---

## 🔧 Step 2: Backend Deployment (Render - FREE)

1. **Sign up** at [render.com](https://render.com)

2. **Create a new Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select your repository

3. **Configure the service**:
   ```
   Name: ksrtc-backend
   Region: Choose closest to your users
   Branch: main
   Root Directory: backend
   Runtime: Node
   Build Command: npm install && npx prisma generate
   Start Command: npm start
   ```

4. **Add Environment Variables** (in Render dashboard):
   ```
   DATABASE_URL=<your-planetscale-connection-string>
   JWT_SECRET=your-super-secret-random-string-at-least-32-chars
   FRONTEND_URL=https://your-app.vercel.app
   PORT=10000
   NODE_ENV=production
   ```

5. **Deploy** - Click "Create Web Service"

6. **Note your backend URL**: `https://ksrtc-backend.onrender.com`

### ⚠️ Important Notes for Render Free Tier:
- Service sleeps after 15 minutes of inactivity
- First request after sleep takes ~30 seconds to wake up
- 750 hours/month free (enough for 1 service)

---

## 🌐 Step 3: Frontend Deployment (Vercel - FREE)

1. **Sign up** at [vercel.com](https://vercel.com)

2. **Import your project**:
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Click "Import"

3. **Configure build settings**:
   ```
   Framework Preset: Vite
   Root Directory: frontend
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

4. **Add Environment Variables**:
   ```
   VITE_API_URL=https://ksrtc-backend.onrender.com/api
   VITE_SOCKET_URL=https://ksrtc-backend.onrender.com
   VITE_GOOGLE_MAPS_API_KEY=<your-google-maps-api-key>
   ```

5. **Deploy** - Click "Deploy"

6. **Your app will be live at**: `https://your-app.vercel.app`

### ✅ Vercel Free Tier Benefits:
- Unlimited bandwidth
- Automatic SSL
- Instant rollbacks
- Preview deployments for PRs
- Auto-deploy on git push

---

## 🔄 Step 4: Update Backend with Frontend URL

Go back to Render and update the environment variable:
```
FRONTEND_URL=https://your-app.vercel.app
```

Click "Manual Deploy" → "Deploy latest commit"

---

## 🗺️ Step 5: Google Maps API Setup (Optional but Recommended)

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable these APIs:
   - Maps JavaScript API
   - Geocoding API
   - Directions API
4. Create credentials → API Key
5. Restrict the API key:
   - Application restrictions: HTTP referrers
   - Add your Vercel URL: `https://your-app.vercel.app/*`
6. Add to Vercel environment variables

---

## 🎯 Alternative Hosting Options

### Option 2: All-in-One on Railway

**Railway** offers $5 free credits per month (enough for small apps):

1. Sign up at [railway.app](https://railway.app)
2. Create new project from GitHub
3. Add two services:
   - MySQL database (built-in)
   - Backend service (auto-detected)
4. Connect database to backend
5. Add environment variables
6. Deploy frontend to Vercel (same as above)

**Pros**: 
- Database + Backend in one place
- Better performance (no cold starts)
- Easier to manage

**Cons**: 
- Limited to $5/month usage
- May run out if high traffic

### Option 3: Backend on Fly.io

**Fly.io** offers generous free tier:
- 3 shared-cpu VMs
- 160GB bandwidth/month
- Requires Dockerfile

### Option 4: Netlify for Frontend (Vercel Alternative)

Same as Vercel but with different interface:
1. Sign up at [netlify.com](https://netlify.com)
2. Import from GitHub
3. Build: `npm run build`
4. Publish directory: `dist`
5. Base directory: `frontend`

---

## 🔧 Post-Deployment Setup

### 1. Initialize Database

After backend is deployed, run database migrations:

Option A: From local machine (recommended):
```bash
cd backend
# Set DATABASE_URL to your PlanetScale connection string
npx prisma db push
npx prisma db seed
```

Option B: From Render Shell:
- Go to your Render service
- Click "Shell" tab
- Run:
  ```bash
  npx prisma db push
  node prisma/seed.js
  ```

### 2. Test Your Deployment

1. Visit your frontend URL
2. Try to register a new user
3. Test login functionality
4. Check if API calls work

### 3. Monitor Your Services

**Render**:
- View logs in dashboard
- Check deployment status
- Monitor resource usage

**Vercel**:
- View deployment logs
- Check analytics
- Monitor performance

**PlanetScale**:
- View database insights
- Check query performance
- Monitor storage usage

---

## 🚨 Common Issues & Solutions

### Issue 1: CORS Errors
**Solution**: Make sure `FRONTEND_URL` in backend matches your Vercel URL exactly

### Issue 2: Database Connection Failed
**Solution**: 
- Check DATABASE_URL is correct
- Ensure `?sslaccept=strict` is at the end
- Verify PlanetScale database is active

### Issue 3: Backend Sleeping (Render)
**Solution**: 
- First load will be slow (30s wake-up time)
- Consider upgrading to paid tier for always-on
- Or use Railway/Fly.io instead

### Issue 4: Socket.IO Not Connecting
**Solution**:
- Check `VITE_SOCKET_URL` points to backend URL (without /api)
- Ensure Render allows WebSocket connections (it does by default)
- Check browser console for errors

### Issue 5: Build Fails on Vercel
**Solution**:
- Check all environment variables are set
- Ensure `npm run build` works locally
- Check build logs for specific errors

---

## 💰 Cost Breakdown (FREE!)

| Service | Free Tier Limits | Cost |
|---------|------------------|------|
| **PlanetScale** | 5GB storage, 1B reads, 10M writes | $0 |
| **Render** | 750 hours, sleeps after 15min | $0 |
| **Vercel** | Unlimited bandwidth, 100GB-hours | $0 |
| **Total** | Perfect for development/testing | **$0/month** |

---

## 📈 When to Upgrade

Consider paid plans when:
- **PlanetScale**: Database > 5GB
- **Render**: Need always-on (no sleep) = $7/month
- **Railway**: Usage > $5/month
- **Vercel**: Need team features (stays free for personal)

---

## 🎓 Best Practices

1. **Use Git Branches**: 
   - Use `main` for production
   - Create `dev` branch for testing
   - Vercel creates preview URLs for PRs

2. **Environment Variables**:
   - Never commit `.env` files
   - Use platform dashboards to manage them
   - Keep production secrets secure

3. **Database Backups**:
   - PlanetScale has automatic backups
   - Export data periodically for safety

4. **Monitoring**:
   - Check Render logs regularly
   - Use Vercel Analytics (free)
   - Set up error tracking (Sentry has free tier)

5. **Performance**:
   - Optimize images before upload
   - Use lazy loading for maps
   - Consider CDN for static assets

---

## 🔗 Quick Links

- **Render Dashboard**: https://dashboard.render.com
- **Vercel Dashboard**: https://vercel.com/dashboard
- **PlanetScale Dashboard**: https://app.planetscale.com
- **Railway Dashboard**: https://railway.app/dashboard

---

## 📞 Need Help?

If you encounter issues:
1. Check platform status pages
2. Review deployment logs
3. Search platform documentation
4. Check community forums/Discord

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] PlanetScale database created
- [ ] Database connection string obtained
- [ ] Render backend deployed
- [ ] Backend environment variables set
- [ ] Vercel frontend deployed  
- [ ] Frontend environment variables set
- [ ] Database migrations run
- [ ] Database seeded with initial data
- [ ] Test user registration
- [ ] Test user login
- [ ] Test API calls
- [ ] Test real-time tracking
- [ ] Check CORS settings
- [ ] Verify Socket.IO connection

---

**🎉 Congratulations! Your bus tracking system is now live and accessible from anywhere!**

Remember: These free tiers are perfect for development, testing, and small-scale production use. As your app grows, you can gradually upgrade services as needed.


