# 🚀 KSRTC Bus Tracking - Complete Backend Setup Guide

This comprehensive guide will walk you through setting up, running, and populating the backend with dummy data for the KSRTC Bus Tracking System.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **MySQL Server** (v8.0 or higher) - [Download here](https://dev.mysql.com/downloads/)
- **Git** (for cloning the repository)

## 🗄️ Step 1: MySQL Database Setup

### 1.1 Install MySQL Server

**Windows:**
```bash
# Download MySQL Installer from https://dev.mysql.com/downloads/installer/
# Or use Chocolatey
choco install mysql
```

**macOS:**
```bash
# Using Homebrew
brew install mysql
brew services start mysql
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql
```

### 1.2 Configure MySQL

1. **Start MySQL service**
2. **Set root password to 'admin'** (if not already set):
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'admin';
   FLUSH PRIVILEGES;
   ```

3. **Create the database:**
   ```sql
   CREATE DATABASE bustrack;
   SHOW DATABASES;
   ```

## 🔧 Step 2: Backend Setup

### 2.1 Navigate to Backend Directory
```bash
cd backend
```

### 2.2 Install Dependencies
```bash
npm install
```

### 2.3 Create Environment Configuration

Create a `.env` file in the backend directory:

**Windows (PowerShell):**
```powershell
# Create .env file with environment variables
@"
DATABASE_URL="mysql://root:admin@localhost:3306/bustrack"
JWT_SECRET="ksrtc-bus-tracking-super-secret-jwt-key-2024"
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"
"@ | Out-File -FilePath .env -Encoding UTF8
```

**Windows (Command Prompt):**
```cmd
echo DATABASE_URL="mysql://root:admin@localhost:3306/bustrack" > .env
echo JWT_SECRET="ksrtc-bus-tracking-super-secret-jwt-key-2024" >> .env
echo PORT=5000 >> .env
echo NODE_ENV="development" >> .env
echo FRONTEND_URL="http://localhost:5173" >> .env
echo EMAIL_HOST="smtp.gmail.com" >> .env
echo EMAIL_PORT=587 >> .env
echo EMAIL_USER="your-email@gmail.com" >> .env
echo EMAIL_PASS="your-app-password" >> .env
```

**macOS/Linux:**
```bash
cat > .env << EOF
DATABASE_URL="mysql://root:admin@localhost:3306/bustrack"
JWT_SECRET="ksrtc-bus-tracking-super-secret-jwt-key-2024"
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"
EOF
```

### 2.4 Setup MySQL Database
```bash
npm run setup:mysql
```

### 2.5 Generate Prisma Client
```bash
npm run db:generate
```

### 2.6 Push Database Schema
```bash
npm run db:push
```

## 🌱 Step 3: Generate Dummy Data

### 3.1 Seed Initial Data
```bash
npm run db:seed
```

### 3.2 Generate Sample Data (Optional - More Comprehensive)
```bash
node scripts/generateSampleData.js
```

This will create:
- ✅ 1 Admin user
- ✅ 5 Driver users
- ✅ 8 Passenger users
- ✅ 5 Buses with different capacities
- ✅ 10 Real Karnataka routes with waypoints
- ✅ 60 Trips (30 for today, 30 for tomorrow)
- ✅ 200+ Bookings with seat numbers
- ✅ Real-time location data for active trips

## 🚀 Step 4: Run the Backend Server

### 4.1 Development Mode (with auto-restart)
```bash
npm run dev
```

### 4.2 Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## 🔍 Step 5: Verify Setup

### 5.1 Check Server Status
Open your browser and visit:
- **API Health Check**: `http://localhost:5000/api/health`
- **API Documentation**: `http://localhost:5000/api`

### 5.2 Test Database Connection
```bash
# Check if database is connected
npm run db:generate
```

## 🔑 Step 6: Login Credentials

After running the dummy data generation, you can use these credentials:

### Admin Access
- **Email**: `admin@ksrtc.com`
- **Password**: `admin123`
- **Role**: Full system access

### Driver Access
- **Email**: `rajesh@ksrtc.com`
- **Password**: `driver123`
- **Role**: Trip management and tracking

### Passenger Access
- **Email**: `priya@example.com`
- **Password**: `passenger123`
- **Role**: Booking and tracking

## 📊 Available API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Routes
- `GET /api/routes` - Get all routes
- `POST /api/routes` - Create new route (Admin only)
- `GET /api/routes/:id` - Get specific route

### Buses
- `GET /api/buses` - Get all buses
- `POST /api/buses` - Add new bus (Admin only)
- `PUT /api/buses/:id` - Update bus details

### Trips
- `GET /api/trips` - Get all trips
- `POST /api/trips` - Create new trip (Admin only)
- `GET /api/trips/:id` - Get specific trip

### Bookings
- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create new booking
- `DELETE /api/bookings/:id` - Cancel booking

### Tracking
- `GET /api/tracking/:tripId` - Get trip location
- `POST /api/tracking/:tripId` - Update location (Driver only)

## 🛠️ Troubleshooting

### Common Issues

#### 1. MySQL Connection Error
```bash
# Check if MySQL is running
# Windows
net start mysql

# macOS
brew services start mysql

# Linux
sudo systemctl start mysql
```

#### 2. Port Already in Use
```bash
# Kill process on port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

#### 3. Database Permission Error
```sql
-- Grant permissions to root user
GRANT ALL PRIVILEGES ON bustrack.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

#### 4. Prisma Client Error
```bash
# Regenerate Prisma client
npm run db:generate
```

## 📝 Environment Variables Explained

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | MySQL connection string | `mysql://root:admin@localhost:3306/bustrack` |
| `JWT_SECRET` | Secret key for JWT tokens | `your-super-secret-key` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `EMAIL_HOST` | SMTP server for emails | `smtp.gmail.com` |
| `EMAIL_PORT` | SMTP port | `587` |
| `EMAIL_USER` | Email username | `your-email@gmail.com` |
| `EMAIL_PASS` | Email password/app password | `your-app-password` |

## 🔄 Reset Database (if needed)

To completely reset the database and start fresh:

```bash
# Reset database schema
npm run db:reset

# Or manually:
# 1. Drop and recreate database
# 2. Run setup commands again
npm run setup:mysql
npm run db:generate
npm run db:push
npm run db:seed
```

## 📱 Next Steps

1. **Start Frontend**: Navigate to `frontend` directory and run `npm run dev`
2. **Test Integration**: Login with the provided credentials
3. **Explore Features**: Test booking, tracking, and admin functions
4. **Customize**: Modify routes, buses, and users as needed

## 🆘 Support

If you encounter any issues:

1. Check the console output for error messages
2. Verify MySQL is running and accessible
3. Ensure all environment variables are set correctly
4. Check if ports 5000 and 3306 are available
5. Review the troubleshooting section above

---

**🎉 Congratulations!** Your KSRTC Bus Tracking backend is now fully set up and running with comprehensive dummy data!
