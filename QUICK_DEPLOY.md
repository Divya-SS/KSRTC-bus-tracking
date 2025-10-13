# 🚀 Quick Deployment Guide - KSRTC Bus Tracking

Choose your preferred free hosting option and follow the steps below:

---

## 🏆 **RECOMMENDED: Render + PlanetScale + Vercel**

### **Total Time: ~15 minutes | 100% FREE**

### ✅ **Step 1: Database (5 min)**
1. Go to [planetscale.com](https://planetscale.com) → Sign up with GitHub
2. Click "Create database" → Name: `ksrtc-tracking`
3. Click "Connect" → Select "Prisma" → Copy the connection string
4. **Save this** - you'll need it!

### ✅ **Step 2: Backend (5 min)**
1. Go to [render.com](https://render.com) → Sign up with GitHub
2. Click "New +" → "Web Service" → Connect your repo
3. **Settings**:
   - Name: `ksrtc-backend`
   - Root Directory: `backend`
   - Build Command: `npm install && npx prisma generate`
   - Start Command: `npm start`
4. **Environment Variables** - Add these:
   ```
   DATABASE_URL = <paste your PlanetScale connection string>
   JWT_SECRET = <any random string, 32+ characters>
   FRONTEND_URL = https://your-app.vercel.app
   PORT = 10000
   ```
5. Click "Create Web Service"
6. **Copy your backend URL**: `https://ksrtc-backend-xxxx.onrender.com`

### ✅ **Step 3: Frontend (5 min)**
1. Go to [vercel.com](https://vercel.com) → Sign up with GitHub
2. Click "Add New..." → "Project" → Import your repo
3. **Settings**:
   - Framework: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
4. **Environment Variables** - Add these:
   ```
   VITE_API_URL = <your backend URL>/api
   VITE_SOCKET_URL = <your backend URL>
   VITE_GOOGLE_MAPS_API_KEY = <optional>
   ```
5. Click "Deploy"
6. **Your app is live!** 🎉

### ✅ **Step 4: Initialize Database**
From your computer, run:
```bash
cd backend
# Create .env file with your DATABASE_URL from PlanetScale
echo "DATABASE_URL='<your-connection-string>'" > .env
npx prisma db push
npx prisma db seed
```

**Done!** Visit your Vercel URL and start using your app.

---

## 🔄 **ALTERNATIVE: Railway (All-in-One)**

### **Easier but limited to $5/month usage**

1. Go to [railway.app](https://railway.app) → Sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway will detect your backend automatically
5. Click "Add Database" → Select "MySQL"
6. Add environment variables in backend service:
   ```
   JWT_SECRET = <random-string>
   FRONTEND_URL = https://your-app.vercel.app
   ```
7. Copy the backend URL
8. Deploy frontend on Vercel (same as Step 3 above)

---

## 📝 **Quick Checklist**

- [ ] Push your code to GitHub
- [ ] Sign up for PlanetScale/Railway (database)
- [ ] Sign up for Render/Railway (backend)
- [ ] Sign up for Vercel (frontend)
- [ ] Set environment variables on all platforms
- [ ] Run database migrations
- [ ] Test the deployed app

---

## 💡 **Important Notes**

### Render Free Tier Limitation:
- **Service sleeps after 15 minutes** of inactivity
- First request after sleep takes **~30 seconds** to wake up
- This is normal and expected on free tier
- **Solution**: Upgrade to $7/month for always-on, or use Railway

### Environment Variables:
Make sure URLs don't have trailing slashes:
- ✅ `https://backend.onrender.com`
- ❌ `https://backend.onrender.com/`

### Socket.IO:
- `VITE_SOCKET_URL` should point to backend root (no `/api`)
- Both Render and Railway support WebSocket by default

---

## 🆘 **Troubleshooting**

### "Database connection failed"
- Check DATABASE_URL is correct
- For PlanetScale, ensure it ends with `?sslaccept=strict`

### "CORS error"
- Backend `FRONTEND_URL` must match your Vercel URL exactly

### "Backend not responding"
- If using Render, wait 30s for service to wake up
- Check Render logs for errors

### "Build failed on Vercel"
- Check all environment variables are set
- Ensure `VITE_API_URL` has `/api` at the end

---

## 💰 **Costs (All FREE)**

| Service | What It Does | Free Tier | Cost |
|---------|--------------|-----------|------|
| PlanetScale | MySQL Database | 5GB storage | **$0** |
| Render | Backend API | 750 hours/month | **$0** |
| Vercel | Frontend hosting | Unlimited | **$0** |
| **TOTAL** | Full stack app | Good for 100s of users | **$0/month** |

---

## 🎯 **After Deployment**

1. **Test your app**: Register, login, create routes
2. **Share the URL**: Give it to friends/teammates
3. **Monitor usage**: Check dashboards for errors
4. **Keep code updated**: Push to GitHub → Auto-deploy

---

## 📚 **Full Documentation**

For detailed instructions, troubleshooting, and advanced setup, see:
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Complete guide
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Local development
- [GOOGLE_MAPS_SETUP.md](./GOOGLE_MAPS_SETUP.md) - Maps API

---

## 🎉 **You're Done!**

Your KSRTC Bus Tracking System is now:
- ✅ Deployed and live
- ✅ Accessible from anywhere
- ✅ Free to use
- ✅ Auto-deploys when you push to GitHub

**Share your app URL and start tracking buses! 🚌**

Need help? Check the full [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) or open an issue on GitHub.


