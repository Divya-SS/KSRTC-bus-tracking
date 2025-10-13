# 🚂 Railway Quick Setup - Start Here!

## **Total Time: 10 minutes | Free $5/month credits**

This is the **easiest** way to deploy your KSRTC Bus Tracking app. Follow these steps exactly:

---

## ✅ **Part 1: Backend + Database (7 min)**

### **1. Sign Up for Railway**
→ Go to [railway.app](https://railway.app)  
→ Click "Login with GitHub"  
→ Authorize Railway

### **2. Create Project**
→ Click "New Project"  
→ Select "Deploy from GitHub repo"  
→ Choose `ksrtc-bus-tracking`

### **3. Add MySQL Database**
→ Click "New" → "Database" → "Add MySQL"  
→ Wait 30 seconds for it to provision

### **4. Configure Backend**
Click on your backend service, then:

**A. Set Root Directory:**
- Settings → Service → Root Directory: `backend`

**B. Add Environment Variables:**
- Click "Variables" tab → Add these:

```env
DATABASE_URL = ${{MySQL.DATABASE_URL}}
JWT_SECRET = make-this-a-very-long-random-secret-string-at-least-32-characters
FRONTEND_URL = https://your-app.vercel.app
NODE_ENV = production
```

**C. Generate Public Domain:**
- Settings → "Generate Domain"
- **Copy your backend URL** (like: `https://ksrtc-backend-production.up.railway.app`)

### **5. Initialize Database**
From your computer:
```bash
cd backend

# Create .env with Railway's MySQL URL (get from Railway MySQL service → Variables)
# Windows PowerShell:
echo "DATABASE_URL='<railway-mysql-url>'" | Out-File -FilePath .env -Encoding utf8

# Run migrations:
npx prisma db push
npx prisma db seed
```

---

## ✅ **Part 2: Frontend (3 min)**

### **1. Sign Up for Vercel**
→ Go to [vercel.com](https://vercel.com)  
→ Click "Continue with GitHub"

### **2. Import Project**
→ Click "Add New..." → "Project"  
→ Select `ksrtc-bus-tracking`  
→ Root Directory: `frontend`

### **3. Add Environment Variables**
```env
VITE_API_URL = https://your-railway-url.up.railway.app/api
VITE_SOCKET_URL = https://your-railway-url.up.railway.app
VITE_GOOGLE_MAPS_API_KEY = (leave empty to use OpenStreetMap)
```

### **4. Deploy**
→ Click "Deploy"  
→ Wait 1-2 minutes  
→ **Copy your Vercel URL**

### **5. Update Backend**
→ Go back to Railway  
→ Backend service → Variables  
→ Update `FRONTEND_URL` to your Vercel URL  
→ Service will redeploy automatically

---

## 🎉 **Done! Test Your App**

1. Visit your Vercel URL
2. Register a new account
3. Login and explore
4. Check that API calls work (F12 → Network tab)

---

## 💰 **Cost: $0** (until you use $5 credits)

Railway gives you **$5 free credits per month**. Your app will use approximately:
- Backend: $3/month
- Database: $1/month
- **Total: ~$4/month = FREE!**

---

## 🐛 **Troubleshooting**

**Backend won't deploy?**
- Check Railway logs: Backend service → Deployments → Click deployment → View logs

**Database connection error?**
- Make sure `DATABASE_URL` = `${{MySQL.DATABASE_URL}}` (exact text)

**CORS error?**
- Check `FRONTEND_URL` matches Vercel URL exactly (no trailing slash)

**Socket.IO not working?**
- Check `VITE_SOCKET_URL` has no `/api` at the end

---

## 📱 **Your Live URLs**

- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-app.up.railway.app
- **API**: https://your-app.up.railway.app/api

---

## 🔄 **Auto-Deploy**

Push to GitHub → Railway & Vercel automatically redeploy!

```bash
git add .
git commit -m "New feature"
git push
# Both services update automatically! 🚀
```

---

## 📚 **Need More Help?**

See [RAILWAY_DEPLOY.md](./RAILWAY_DEPLOY.md) for complete guide with troubleshooting.

---

**🎊 Congratulations! Your bus tracking app is live!**


