# CHA-Onboarding Platform - Ubuntu Installation Guide

Complete installation guide for Ubuntu 20.04/22.04/24.04 LTS systems.

---

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Install Development Tools](#install-development-tools)
3. [Setup MongoDB Atlas](#setup-mongodb-atlas)
4. [Setup Stripe (Required)](#setup-stripe-required)
5. [Setup Gmail for Emails](#setup-gmail-for-emails)
6. [Setup Payment Gateways (Optional)](#setup-payment-gateways-optional)
7. [Install CHA-Onboarding Platform](#install-cha-onboarding-platform)
8. [Troubleshooting](#troubleshooting)

---

## System Requirements

- Ubuntu 20.04 LTS or newer
- 4GB RAM minimum (8GB recommended)
- 10GB free disk space
- Internet connection
- Terminal access

---

## Install Development Tools

### 1. Update System Packages

```bash
sudo apt update && sudo apt upgrade -y
```

### 2. Install Node.js 18 LTS

```bash
# Install Node.js from NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version  # Should show v18.x.x
npm --version   # Should show 9.x.x or higher
```

### 3. Install Git

```bash
sudo apt install -y git

# Verify installation
git --version
```

### 4. Install VS Code (Optional but Recommended)

```bash
# Download and install via snap
sudo snap install code --classic

# Or download .deb package
wget -O vscode.deb 'https://code.visualstudio.com/sha/download?build=stable&os=linux-deb-x64'
sudo apt install -y ./vscode.deb
rm vscode.deb
```

---

## Setup MongoDB Atlas

### 1. Create Free MongoDB Atlas Account

1. Open browser and go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google account
3. Choose **FREE M0 cluster** (512MB storage, shared)

### 2. Create Database Cluster

1. Click **"Build a Database"**
2. Select **"M0 FREE"** tier
3. Choose cloud provider: **AWS**
4. Select region closest to you (e.g., `eu-west-1` for Europe)
5. Cluster name: `cha-onboarding-cluster`
6. Click **"Create"**

### 3. Create Database User

1. Go to **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Authentication Method: **Password**
4. Username: `chaonboarding`
5. Password: Click **"Autogenerate Secure Password"** and **SAVE IT**
6. Database User Privileges: **"Read and write to any database"**
7. Click **"Add User"**

### 4. Whitelist IP Address

1. Go to **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"**
4. IP Address: `0.0.0.0/0` (auto-filled)
5. Click **"Confirm"**

### 5. Get Connection String

1. Go to **"Database"** (left sidebar)
2. Click **"Connect"** on your cluster
3. Select **"Connect your application"**
4. Driver: **Node.js**, Version: **4.1 or later**
5. Copy connection string (looks like):
   ```
   mongodb+srv://chaonboarding:<password>@cha-onboarding-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password
7. **SAVE THIS** - you'll need it for `.env` file

---

## Setup Stripe (Required)

### 1. Create Stripe Account

```bash
# Open browser
xdg-open https://dashboard.stripe.com/register
```

1. Sign up with email
2. Choose **"Individual"** account type
3. Complete basic information

### 2. Get Test API Keys

1. Go to **Developers** → **API Keys**
2. You'll see two keys in **Test mode**:
   - **Publishable key**: `pk_test_...`
   - **Secret key**: `sk_test_...` (click "Reveal test key")
3. **SAVE BOTH KEYS** - you'll need them for `.env` file

**Note**: Test mode works immediately, no verification needed.

---

## Setup Gmail for Emails

### 1. Enable 2-Step Verification

```bash
# Open browser
xdg-open https://myaccount.google.com/security
```

1. Scroll to **"2-Step Verification"**
2. Click **"Get Started"** and follow steps
3. Verify with phone number

### 2. Generate App Password

```bash
# Open browser
xdg-open https://myaccount.google.com/apppasswords
```

1. Select App: **"Mail"**
2. Select Device: **"Other (Custom name)"**
3. Type: `CHA-Onboarding`
4. Click **"Generate"**
5. Copy the **16-character password** (no spaces)
6. **SAVE THIS** - you'll need it for `.env` file

---

## Setup Payment Gateways (Optional)

### PayPal (Optional)

```bash
xdg-open https://developer.paypal.com/
```

1. Sign up for PayPal Developer account
2. Go to **"My Apps & Credentials"**
3. Create new app under **"REST API apps"**
4. Copy **Client ID** and **Secret** from Sandbox
5. **SAVE THESE** for `.env` file

### MTN Mobile Money (Optional - Cameroon)

```bash
xdg-open https://momodeveloper.mtn.com/
```

1. Sign up for MTN MoMo Developer account
2. Subscribe to **"Collection"** product
3. Go to **"Subscriptions"** → Select your subscription
4. Copy **Primary Key** (API Key)
5. Generate **API User** and **API Key** in Sandbox
6. **SAVE THESE** for `.env` file

**Note**: Production requires approval (can take days/weeks).

### Orange Money (Optional - Cameroon)

**Note**: Requires business registration in Cameroon.

1. Contact Orange Cameroon business team
2. Request API merchant account
3. Provide business registration documents
4. Wait for approval (can take weeks)

---

## Install CHA-Onboarding Platform

### 1. Clone or Download Project

**Option A: If you have Git repository**
```bash
cd ~
git clone <your-repo-url> cha-onboarding
cd cha-onboarding
```

**Option B: If you have ZIP file**
```bash
cd ~/Downloads
unzip cha-onboarding.zip
mv cha-onboarding ~
cd ~/cha-onboarding
```

### 2. Setup Backend

```bash
# Navigate to backend
cd ~/cha-onboarding/backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env file
nano .env
```

### 3. Configure Backend Environment Variables

Update `.env` file with your credentials:

```env
# MongoDB Atlas
MONGODB_URI=mongodb+srv://chaonboarding:<password>@cha-onboarding-cluster.xxxxx.mongodb.net/chaonboarding?retryWrites=true&w=majority

# JWT Secret (generate random 32+ character string)
JWT_SECRET=your_random_secret_key_minimum_32_characters_here

# Stripe (Required)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here

# Gmail for Password Reset
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_16_character_app_password_here
EMAIL_FROM=CHA-Onboarding <your_email@gmail.com>

# Voucher Encryption Key (generate with command below)
VOUCHER_ENCRYPTION_KEY=your_64_character_hex_string_here

# Frontend URL
FRONTEND_URL=http://localhost:3000

# PayPal (Optional)
PAYPAL_CLIENT_ID=your_paypal_client_id_here
PAYPAL_CLIENT_SECRET=your_paypal_client_secret_here
PAYPAL_MODE=sandbox

# MTN Mobile Money (Optional)
MTN_MOMO_SUBSCRIPTION_KEY=your_mtn_subscription_key_here
MTN_MOMO_API_USER=your_mtn_api_user_here
MTN_MOMO_API_KEY=your_mtn_api_key_here
MTN_MOMO_ENVIRONMENT=sandbox

# Orange Money (Optional)
ORANGE_MONEY_MERCHANT_KEY=your_orange_merchant_key_here
ORANGE_MONEY_MERCHANT_ID=your_orange_merchant_id_here
ORANGE_MONEY_ENVIRONMENT=test
```

**Generate Voucher Encryption Key:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Save and exit nano**: Press `Ctrl+X`, then `Y`, then `Enter`

### 4. Seed Database with Initial Data

```bash
# Still in ~/cha-onboarding/backend directory
node seedModules.js
```

**Expected output:**
```
Connected to MongoDB
Modules seeded successfully!
```

### 5. Create Super Admin Account

```bash
node updateSuperAdmin.js
```

**Expected output:**
```
Connected to MongoDB
Super admin created/updated successfully!
Email: admin@chaonboarding.com
Password: admin123
```

### 6. Start Backend Server

```bash
npm run dev
```

**Expected output:**
```
Server running on port 5000
MongoDB connected
```

**Keep this terminal open** - backend is now running.

### 7. Setup Frontend (New Terminal)

Open new terminal window (`Ctrl+Alt+T`):

```bash
# Navigate to frontend
cd ~/cha-onboarding/frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file (optional - defaults work for local development)
nano .env
```

**Frontend `.env` (optional configuration):**
```env
# Allow ngrok URLs (for remote access)
DANGEROUSLY_DISABLE_HOST_CHECK=true

# React App Port (default: 3000)
PORT=3000
```

**Save and exit**: `Ctrl+X`, `Y`, `Enter`

### 8. Start Frontend Server

```bash
npm start
```

**Expected output:**
```
Compiled successfully!

You can now view cha-onboarding in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

Browser should automatically open to `http://localhost:3000`

---

## Verify Installation

### 1. Check Frontend

Open browser: http://localhost:3000

You should see:
- ✅ CHA-Onboarding homepage with black/gold theme
- ✅ Navigation menu (Home, Modules, About, Contact)
- ✅ Login/Register buttons

### 2. Test Super Admin Login

1. Click **"Login"**
2. Email: `admin@chaonboarding.com`
3. Password: `admin123`
4. Click **"Login"**
5. You should be redirected to **Admin Dashboard**

### 3. Check Admin Dashboard

You should see:
- ✅ Statistics cards (Users, Enrollments, Revenue, Completion Rate)
- ✅ Tabs: Overview, Users, Modules, Activity, Settings, Admin Management, Vouchers
- ✅ No errors in browser console (`F12` → Console tab)

### 4. Test User Registration

1. Logout from admin account
2. Click **"Register"**
3. Fill in test user details
4. Complete drag-drop captcha
5. Click **"Register"**
6. You should see success message and be logged in

### 5. Check Backend Logs

In backend terminal, you should see:
```
POST /api/auth/register 201
POST /api/auth/login 200
GET /api/modules 200
```

---

## Troubleshooting

### Issue 1: "Cannot connect to MongoDB"

**Error**: `MongooseServerSelectionError: Could not connect to any servers`

**Solution**:
```bash
# Check MONGODB_URI in backend/.env
nano ~/cha-onboarding/backend/.env

# Verify:
# 1. Password is correct (no < > brackets)
# 2. Database name is included: /chaonboarding?retryWrites=true
# 3. IP whitelist includes 0.0.0.0/0 in MongoDB Atlas
```

### Issue 2: "Port 5000 already in use"

**Error**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Find process using port 5000
sudo lsof -i :5000

# Kill the process (replace PID with actual number)
kill -9 <PID>

# Or use different port in backend/.env
echo "PORT=5001" >> ~/cha-onboarding/backend/.env
```

### Issue 3: "Port 3000 already in use"

**Error**: `Something is already running on port 3000`

**Solution**:
```bash
# Find and kill process
sudo lsof -i :3000
kill -9 <PID>

# Or use different port
PORT=3001 npm start
```

### Issue 4: "npm: command not found"

**Solution**:
```bash
# Reinstall Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify
node --version
npm --version
```

### Issue 5: "Permission denied" errors

**Solution**:
```bash
# Fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc

# Reinstall packages
cd ~/cha-onboarding/backend && npm install
cd ~/cha-onboarding/frontend && npm install
```

### Issue 6: "Module not found" errors

**Solution**:
```bash
# Clear npm cache and reinstall
cd ~/cha-onboarding/backend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

cd ~/cha-onboarding/frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Issue 7: Email not sending

**Solution**:
```bash
# Verify Gmail settings in backend/.env
nano ~/cha-onboarding/backend/.env

# Check:
# 1. EMAIL_USER is correct Gmail address
# 2. EMAIL_PASSWORD is 16-character App Password (no spaces)
# 3. 2-Step Verification is enabled on Gmail account
# 4. App Password was generated correctly
```

### Issue 8: Stripe payments not working

**Solution**:
```bash
# Verify Stripe keys in backend/.env
nano ~/cha-onboarding/backend/.env

# Check:
# 1. STRIPE_SECRET_KEY starts with sk_test_
# 2. STRIPE_PUBLISHABLE_KEY starts with pk_test_
# 3. Both keys are from same Stripe account
# 4. Keys are in Test mode (not Live mode)
```

---

## Running in Background (Production)

### Using PM2 Process Manager

```bash
# Install PM2 globally
sudo npm install -g pm2

# Start backend
cd ~/cha-onboarding/backend
pm2 start server.js --name cha-backend

# Start frontend (production build)
cd ~/cha-onboarding/frontend
npm run build
sudo npm install -g serve
pm2 start "serve -s build -l 3000" --name cha-frontend

# View logs
pm2 logs

# List all processes
pm2 list

# Stop services
pm2 stop cha-backend cha-frontend

# Restart services
pm2 restart cha-backend cha-frontend

# Auto-start on system reboot
pm2 startup
pm2 save
```

---

## Remote Access with ngrok

### Install ngrok

```bash
# Download ngrok
cd ~
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.tgz
tar -xvzf ngrok-v3-stable-linux-amd64.tgz
sudo mv ngrok /usr/local/bin/
rm ngrok-v3-stable-linux-amd64.tgz

# Verify installation
ngrok version
```

### Setup ngrok Account

```bash
# Open browser to sign up
xdg-open https://dashboard.ngrok.com/signup

# After signup, get auth token from dashboard
xdg-open https://dashboard.ngrok.com/get-started/your-authtoken

# Add auth token
ngrok config add-authtoken <your-auth-token>
```

### Start Single Tunnel (Free Tier)

```bash
# Make sure both backend and frontend are running
# Then in new terminal:
ngrok http 3000
```

**Output**:
```
Forwarding  https://abc123.ngrok-free.app -> http://localhost:3000
```

**Update backend/.env**:
```bash
nano ~/cha-onboarding/backend/.env

# Change FRONTEND_URL to your ngrok URL
FRONTEND_URL=https://abc123.ngrok-free.app
```

**Restart backend**:
```bash
# In backend terminal: Ctrl+C to stop
npm run dev
```

Share the ngrok URL with others to access your platform remotely.

---

## Quick Reference Commands

### Start Development Servers

```bash
# Terminal 1: Backend
cd ~/cha-onboarding/backend && npm run dev

# Terminal 2: Frontend
cd ~/cha-onboarding/frontend && npm start
```

### View Logs

```bash
# Backend logs (if running with PM2)
pm2 logs cha-backend

# Frontend logs
pm2 logs cha-frontend

# MongoDB Atlas logs
# Go to: https://cloud.mongodb.com → Database → Metrics
```

### Update Code

```bash
# Pull latest changes (if using Git)
cd ~/cha-onboarding
git pull

# Reinstall dependencies if package.json changed
cd backend && npm install
cd ../frontend && npm install

# Restart servers
pm2 restart all
```

### Backup Database

```bash
# Export from MongoDB Atlas
# Go to: https://cloud.mongodb.com → Database → Browse Collections → Export
```

---

## Summary Checklist

- ✅ Node.js 18 LTS installed
- ✅ Git installed
- ✅ VS Code installed (optional)
- ✅ MongoDB Atlas cluster created (M0 Free)
- ✅ Database user created: `chaonboarding`
- ✅ IP whitelist configured: `0.0.0.0/0`
- ✅ Stripe test account created
- ✅ Stripe API keys obtained (pk_test_ and sk_test_)
- ✅ Gmail App Password generated
- ✅ Backend `.env` configured
- ✅ Database seeded with modules
- ✅ Super admin created: `admin@chaonboarding.com`
- ✅ Backend running on port 5000
- ✅ Frontend running on port 3000
- ✅ Admin dashboard accessible
- ✅ User registration working
- ✅ Payment integration tested (Stripe)

---

## Next Steps

1. **Upload Course Content**: Add PDFs and videos to modules
2. **Create Quiz Questions**: Add quizzes to each module
3. **Test Complete Flow**: Register → Browse → Pay → Learn → Track Progress
4. **Test Password Reset**: Verify email functionality
5. **Setup Mobile Money**: Apply for MTN MoMo and Orange Money (optional)
6. **Configure Domain**: Point custom domain to ngrok or deploy to VPS
7. **Production Deployment**: Consider AWS, DigitalOcean, or Heroku

---

## Support

For issues or questions:
- Check [TECH_STACK.md](./TECH_STACK.md) for technical details
- Check [NGROK.md](./NGROK.md) for remote access setup
- Review [INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md) for Windows/Mac instructions

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Platform**: CHA-Onboarding Educational Platform  
**OS**: Ubuntu 20.04/22.04/24.04 LTS
