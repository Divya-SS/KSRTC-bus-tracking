# 🚂 Railway Deployment Guide - KSRTC Bus Tracking

## **Complete deployment in ~10 minutes using Railway + Vercel**

Railway is the easiest option - it handles both your backend AND database in one place, with no cold starts!

---

## 🎯 **What You'll Get**

- ✅ Backend API (Node.js/Express)
- ✅ MySQL Database (built-in)
- ✅ Real-time tracking (Socket.IO)
- ✅ No cold starts (always-on)
- ✅ $5 free credits per month
- ✅ Auto-deploy on git push

---

## 📋 **Prerequisites**

1. GitHub account with your code pushed
2. That's it! 

---

## 🚀 **Step-by-Step Deployment**

### **Part 1: Backend + Database on Railway (7 minutes)**

#### **Step 1: Sign Up**
1. Go to [railway.app](https://railway.app)
2. Click "Login" → "Login with GitHub"
3. Authorize Railway to access your repositories

#### **Step 2: Create New Project**
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your `ksrtc-bus-tracking` repository
4. Railway will start analyzing your project

#### **Step 3: Add MySQL Database**
1. In your project dashboard, click "New" → "Database" → "Add MySQL"
2. Railway will provision a MySQL database automatically
3. Wait ~30 seconds for it to be ready
4. You'll see a new "MySQL" service in your dashboard

#### **Step 4: Configure Backend Service**

Railway should auto-detect your backend. If it doesn't:
1. Click "New" → "GitHub Repo" → Select your repo
2. Set root directory to `backend`

Now configure the backend:

1. Click on your backend service
2. Go to "Settings" tab
3. **Set Root Directory**:
   - Root Directory: `backend`
4. **Custom Build Command** (Settings → Build):
   ```
   npm install && npx prisma generate
   ```
5. **Custom Start Command** (Settings → Deploy):
   ```
   npm start
   ```

#### **Step 5: Add Environment Variables**

1. In your backend service, click "Variables" tab
2. Click "New Variable" and add these one by one:

```env
DATABASE_URL=${{MySQL.DATABASE_URL}}
JWT_SECRET=your-super-secret-random-string-at-least-32-characters-long
FRONTEND_URL=https://your-app.vercel.app
NODE_ENV=production
```

**Important Notes:**
- For `DATABASE_URL`: Type `${{MySQL.DATABASE_URL}}` exactly - Railway will auto-fill from your MySQL service
- For `JWT_SECRET`: Generate a random string (e.g., use a password generator)
- For `FRONTEND_URL`: You'll update this after deploying frontend

3. Click "Add" for each variable

#### **Step 6: Deploy Backend**

1. Click "Deploy" or it will deploy automatically
2. Wait 2-3 minutes for build to complete
3. Check "Deployments" tab for status
4. Once deployed, click "Settings" → Find "Public Networking"
5. Click "Generate Domain" to get your backend URL
6. **Copy this URL** - you'll need it! (e.g., `https://ksrtc-backend-production.up.railway.app`)

#### **Step 7: Initialize Database**

After deployment, run migrations:

**Option A: From Railway Dashboard**
1. Click on your backend service
2. Go to "Settings" → "Service"
3. Scroll down and click "Deploy"
4. Once deployed, the database will be auto-initialized

**Option B: From Your Computer (Recommended)**
```bash
cd backend

# Create .env file with Railway database URL
# Get the DATABASE_URL from Railway MySQL service → Variables → Copy DATABASE_URL

# On Windows PowerShell:
echo "DATABASE_URL='<your-railway-database-url>'" | Out-File -FilePath .env -Encoding utf8

# Then run:
npx prisma db push
npx prisma db seed
```

---

### **Part 2: Frontend on Vercel (3 minutes)**

#### **Step 1: Sign Up & Import**
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" → "Continue with GitHub"
3. Click "Add New..." → "Project"
4. Import your `ksrtc-bus-tracking` repository
5. Click "Import"

#### **Step 2: Configure Build Settings**
Vercel should auto-detect, but verify:
```
Framework Preset: Vite
Root Directory: frontend
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

#### **Step 3: Add Environment Variables**
Click "Environment Variables" and add:

```env
VITE_API_URL=https://your-railway-backend-url.up.railway.app/api
VITE_SOCKET_URL=https://your-railway-backend-url.up.railway.app
VITE_GOOGLE_MAPS_API_KEY=<optional - leave empty to use OpenStreetMap>
```

**Replace** `your-railway-backend-url` with the URL from Step 6 above!

#### **Step 4: Deploy**
1. Click "Deploy"
2. Wait 1-2 minutes
3. Once deployed, you'll get a URL like `https://ksrtc-tracking.vercel.app`
4. **Copy this URL**

#### **Step 5: Update Backend with Frontend URL**
1. Go back to Railway dashboard
2. Click on your backend service
3. Go to "Variables" tab
4. Find `FRONTEND_URL` and update it to your Vercel URL
5. Service will auto-redeploy

---

## ✅ **Verification Checklist**

Test your deployed app:

1. **Visit your Vercel URL**
   - [ ] Page loads correctly
   
2. **Test Registration**
   - [ ] Click "Register"
   - [ ] Create a new account
   - [ ] Should see success message
   
3. **Test Login**
   - [ ] Login with your account
   - [ ] Should redirect to dashboard
   
4. **Check API Connection**
   - [ ] Open browser DevTools (F12)
   - [ ] Go to Network tab
   - [ ] Should see successful API calls to your Railway backend
   
5. **Test Real-time Features**
   - [ ] Console tab should show Socket.IO connection
   - [ ] No connection errors

---

## 🎛️ **Railway Dashboard Overview**

### **Your Project Structure**
```
📦 ksrtc-bus-tracking (Project)
├── 🚀 backend (Service)
│   ├── Settings: Node.js app
│   ├── Variables: Environment config
│   ├── Deployments: Build history
│   └── Metrics: Usage stats
└── 🗄️ MySQL (Service)
    ├── Data: Database tables
    ├── Variables: Connection strings
    └── Metrics: Database stats
```

### **Useful Railway Features**

1. **View Logs**
   - Click backend service → "Logs" tab
   - See real-time application logs
   - Debug errors

2. **Monitor Usage**
   - Project → "Usage" tab
   - Check credit consumption
   - $5/month free credits

3. **Database Management**
   - Click MySQL service
   - "Data" tab to view tables
   - Can run SQL queries

4. **Rollback Deployments**
   - Backend service → "Deployments"
   - Click any previous deployment → "Redeploy"

---

## 💰 **Railway Pricing & Limits**

### **Free Tier ($5 credits/month)**
- Enough for ~500 hours of runtime
- Perfect for development & small projects
- No credit card required initially

### **Usage Estimates**
- Backend API: ~$3-4/month (small traffic)
- MySQL Database: ~$1-2/month (5GB)
- Total: Under $5/month for small use

### **When You'll Need to Upgrade**
- High traffic (1000+ daily users)
- Large database (>5GB)
- Running out of $5 monthly credits
- Then: Add payment method, pay only what you use

---

## 🔧 **Configuration Files Explained**

### **railway.toml** (Already created for you)
```toml
# Tells Railway how to build and deploy your app
[build]
builder = "NIXPACKS"
buildCommand = "cd backend && npm install && npx prisma generate"

[deploy]
startCommand = "cd backend && npm start"
healthcheckPath = "/api/health"
```

This file is in your repo root - Railway reads it automatically!

---

## 🐛 **Troubleshooting**

### **Issue: Build Failed**
**Solution:**
1. Check Railway logs (Deployments → Click failed deployment → View logs)
2. Common issues:
   - Missing environment variables
   - Prisma generation failed
   - Port conflicts (Railway auto-assigns PORT)

### **Issue: Database Connection Failed**
**Solution:**
1. Verify `DATABASE_URL` is set to `${{MySQL.DATABASE_URL}}`
2. Make sure MySQL service is running (green dot)
3. Check MySQL service logs for errors

### **Issue: CORS Errors**
**Solution:**
1. Verify `FRONTEND_URL` matches your Vercel URL exactly
2. No trailing slashes
3. Use https:// not http://

### **Issue: Socket.IO Not Connecting**
**Solution:**
1. Check `VITE_SOCKET_URL` has no `/api` at the end
2. Check browser console for connection errors
3. Railway supports WebSocket by default - should work automatically

### **Issue: Running Out of Credits**
**Solution:**
1. Check usage in Railway dashboard
2. Optimize database queries
3. Consider adding payment method ($10 credit = $10 usage)
4. Or reduce usage/scale back

---

## 🔄 **Automatic Deployments**

Railway automatically deploys when you push to GitHub:

```bash
# Make changes to your code
git add .
git commit -m "Update feature"
git push origin main

# Railway automatically:
# 1. Detects the push
# 2. Rebuilds your backend
# 3. Deploys new version
# 4. Zero downtime!
```

Same with Vercel for frontend!

---

## 📊 **Monitoring Your App**

### **Railway Metrics**
- Backend: CPU, Memory, Network usage
- MySQL: Queries, Connections, Storage

### **Vercel Analytics** (Optional - Free)
1. Go to your Vercel project
2. Enable "Analytics"
3. See page views, performance, errors

### **Error Tracking** (Optional)
Consider free tiers of:
- Sentry.io (5k errors/month)
- LogRocket (1k sessions/month)

---

## 🎨 **Custom Domains (Optional)**

### **Add Custom Domain to Vercel**
1. Buy domain (Namecheap, GoDaddy, etc.)
2. Vercel project → "Settings" → "Domains"
3. Add your domain
4. Update DNS records as instructed
5. SSL certificate auto-generated

### **Add Custom Domain to Railway**
1. Railway backend service → "Settings" → "Public Networking"
2. Add custom domain
3. Update DNS CNAME record
4. SSL auto-generated

---

## 🚀 **Performance Tips**

1. **Enable Prisma Query Caching**
   ```javascript
   // In your Prisma queries
   const result = await prisma.user.findMany({
     cacheStrategy: { ttl: 60 }
   });
   ```

2. **Add Database Indexes**
   ```prisma
   // In schema.prisma
   model User {
     email String @unique
     @@index([email]) // Speeds up queries
   }
   ```

3. **Frontend Optimization**
   - Already using Vite (fast!)
   - Lazy load components
   - Optimize images

---

## 📞 **Getting Help**

### **Railway Support**
- Discord: [railway.app/discord](https://discord.gg/railway)
- Docs: [docs.railway.app](https://docs.railway.app)
- Status: [railway.statuspage.io](https://railway.statuspage.io)

### **Vercel Support**
- Discord: [vercel.com/discord](https://vercel.com/discord)
- Docs: [vercel.com/docs](https://vercel.com/docs)
- Support: support@vercel.com

---

## 🎉 **You're All Set!**

Your KSRTC Bus Tracking System is now:
- ✅ **Live on Railway + Vercel**
- ✅ **Always-on** (no cold starts)
- ✅ **Auto-deploying** from GitHub
- ✅ **Free** (under $5/month usage)
- ✅ **Scalable** for growth

### **Your URLs:**
- 🌐 Frontend: `https://your-app.vercel.app`
- 🔧 Backend: `https://your-app.up.railway.app`
- 🗄️ Database: Managed by Railway

### **Next Steps:**
1. Share your app URL with users
2. Add more routes and buses
3. Test real-time tracking
4. Monitor usage in dashboards
5. Keep building! 🚀

---

## 📚 **Additional Resources**

- [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) - Quick reference
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Alternative options
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Local development
- [GOOGLE_MAPS_SETUP.md](./GOOGLE_MAPS_SETUP.md) - Maps configuration

---

**Questions? Issues? Found a bug?**  
Open an issue on GitHub or check the troubleshooting section above.

**Happy bus tracking! 🚌✨**


