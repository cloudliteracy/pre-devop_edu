# ngrok Setup Guide for CloudLiteracy Platform

## Table of Contents
1. [What is ngrok?](#what-is-ngrok)
2. [Why Single Tunnel Setup?](#why-single-tunnel-setup)
3. [How It Works](#how-it-works)
4. [Installation Instructions](#installation-instructions)
5. [Configuration Summary](#configuration-summary)
6. [Step-by-Step Usage](#step-by-step-usage)
7. [Troubleshooting](#troubleshooting)
8. [Free vs Paid Plans](#free-vs-paid-plans)

---

## What is ngrok?

ngrok is a tool that creates secure tunnels from the public internet to your local machine. It allows anyone in the world to access your locally running application through a public URL.

**Use Cases:**
- Share your local development with clients/testers worldwide
- Demo your application without deploying
- Test webhooks and payment integrations
- Collaborate with remote team members

**Official Website:** https://ngrok.com

---

## Why Single Tunnel Setup?

### The Problem
- **Frontend** runs on `http://localhost:3000`
- **Backend** runs on `http://localhost:5000`
- **ngrok Free Tier** = Only 1 public URL allowed
- Need both frontend and backend accessible to external users

### The Solution: React Proxy
Instead of exposing both ports, we:
1. Expose **only the frontend** (port 3000) via ngrok
2. Keep **backend local** (port 5000)
3. Use **React proxy** to forward API calls from frontend to backend internally

**Benefits:**
- ✅ Only 1 ngrok tunnel needed (free tier compatible)
- ✅ No hardcoded backend URLs in code
- ✅ Clean relative API paths (`/api/auth/login`)
- ✅ Works seamlessly locally and with ngrok

---

## How It Works

### Architecture Flow

```
User in Dubai/Philippines/Anywhere
         ↓
https://abc123.ngrok-free.app (ngrok public URL)
         ↓
http://localhost:3000 (React Frontend)
         ↓
/api/auth/login (Relative API call)
         ↓
React Proxy forwards to → http://localhost:5000/api/auth/login
         ↓
Backend processes request
         ↓
Response flows back through same path
```

### Key Components

1. **ngrok Tunnel:** `ngrok http 3000`
   - Creates public URL pointing to your local port 3000
   - Example: `https://abc123.ngrok-free.app`

2. **React Proxy:** `"proxy": "http://localhost:5000"` in `package.json`
   - Automatically forwards unknown requests to backend
   - Frontend calls `/api/login` → Proxy sends to `localhost:5000/api/login`

3. **Relative API Paths:** `const API_URL = '/api'`
   - No hardcoded `http://localhost:5000` in code
   - Works in all environments (local, ngrok, production)

---

## Installation Instructions

### Windows

**Method 1: Download Executable (Recommended)**
1. Go to https://ngrok.com/download
2. Click "Download for Windows"
3. Extract `ngrok.exe` from the ZIP file
4. Move `ngrok.exe` to a folder (e.g., `C:\ngrok\`)
5. Add to PATH (optional):
   - Right-click "This PC" → Properties → Advanced System Settings
   - Environment Variables → System Variables → Path → Edit
   - Add `C:\ngrok\` → OK

**Method 2: Chocolatey**
```bash
choco install ngrok
```

**Method 3: Scoop**
```bash
scoop install ngrok
```

**Verify Installation:**
```bash
ngrok version
```

---

### macOS

**Method 1: Homebrew (Recommended)**
```bash
brew install ngrok/ngrok/ngrok
```

**Method 2: Download Binary**
1. Go to https://ngrok.com/download
2. Click "Download for macOS"
3. Extract and move to `/usr/local/bin`:
```bash
unzip ~/Downloads/ngrok-v3-stable-darwin-amd64.zip
sudo mv ngrok /usr/local/bin/ngrok
sudo chmod +x /usr/local/bin/ngrok
```

**Verify Installation:**
```bash
ngrok version
```

---

### Linux (Ubuntu/Debian)

**Method 1: APT Repository (Recommended)**
```bash
curl -s https://ngrok-agent.s3.amazonaws.com/ngrok.asc | \
  sudo tee /etc/apt/trusted.gpg.d/ngrok.asc >/dev/null && \
  echo "deb https://ngrok-agent.s3.amazonaws.com buster main" | \
  sudo tee /etc/apt/sources.list.d/ngrok.list && \
  sudo apt update && sudo apt install ngrok
```

**Method 2: Download Binary**
```bash
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.tgz
tar xvzf ngrok-v3-stable-linux-amd64.tgz
sudo mv ngrok /usr/local/bin/ngrok
sudo chmod +x /usr/local/bin/ngrok
```

**Verify Installation:**
```bash
ngrok version
```

---

### Linux (CentOS/RHEL/Fedora)

**Method 1: YUM Repository**
```bash
curl -s https://ngrok-agent.s3.amazonaws.com/ngrok.asc | \
  sudo tee /etc/yum.repos.d/ngrok.repo && \
  sudo yum install ngrok
```

**Method 2: Download Binary**
```bash
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.tgz
tar xvzf ngrok-v3-stable-linux-amd64.tgz
sudo mv ngrok /usr/local/bin/ngrok
sudo chmod +x /usr/local/bin/ngrok
```

---

## Configuration Summary

### Changes Made to CloudLiteracy Platform

#### 1. Frontend Proxy Configuration
**File:** `frontend/package.json`
```json
{
  "proxy": "http://localhost:5000"
}
```
- Forwards all unknown requests to backend
- Enables relative API paths

#### 2. API Service Update
**File:** `frontend/src/services/api.js`
```javascript
const API_URL = '/api';  // Changed from 'http://localhost:5000/api'
```
- Uses relative paths instead of absolute URLs
- Works with proxy configuration

#### 3. Environment Files
**File:** `frontend/.env`
- No backend URL needed
- Proxy handles routing automatically

**File:** `backend/.env`
```env
FRONTEND_URL=http://localhost:3000  # For local development
# FRONTEND_URL=https://abc123.ngrok-free.app  # For ngrok
```
- Update with ngrok URL when sharing publicly

---

## Step-by-Step Usage

### Initial Setup (One-Time)

1. **Sign up for ngrok (Free)**
   ```bash
   # Visit https://dashboard.ngrok.com/signup
   # Create free account
   ```

2. **Get your authtoken**
   ```bash
   # Go to https://dashboard.ngrok.com/get-started/your-authtoken
   # Copy your authtoken
   ```

3. **Add authtoken to ngrok**
   ```bash
   ngrok config add-authtoken YOUR_AUTHTOKEN_HERE
   ```

---

### Running CloudLiteracy with ngrok

#### Step 1: Start Backend (Local)
```bash
cd backend
npm run dev
```
**Output:** Backend running on `http://localhost:5000`

---

#### Step 2: Start Frontend (Local)
Open a **new terminal**:
```bash
cd frontend
npm start
```
**Output:** Frontend running on `http://localhost:3000`

---

#### Step 3: Start ngrok Tunnel
Open a **new terminal**:
```bash
ngrok http 3000
```

**Output:**
```
ngrok                                                                    

Session Status                online
Account                       Your Name (Plan: Free)
Version                       3.x.x
Region                        United States (us)
Latency                       -
Web Interface                 http://127.0.0.1:4040
Forwarding                    https://abc123.ngrok-free.app -> http://localhost:3000

Connections                   ttl     opn     rt1     rt5     p50     p90
                              0       0       0.00    0.00    0.00    0.00
```

**Copy the Forwarding URL:** `https://abc123.ngrok-free.app`

---

#### Step 4: Update Backend Configuration
Edit `backend/.env`:
```env
FRONTEND_URL=https://abc123.ngrok-free.app
```

**Save the file.**

---

#### Step 5: Restart Backend
Go back to backend terminal:
- Press `Ctrl+C` to stop
- Run `npm run dev` again

---

#### Step 6: Share the URL
Send the ngrok URL to anyone worldwide:
```
https://abc123.ngrok-free.app
```

They can now:
- ✅ Browse the platform
- ✅ Register accounts
- ✅ Login (including super admin)
- ✅ Make payments
- ✅ Access all features

---

### Super Admin Login Credentials
```
Email: admin@cloudliteracy.com
Password: admin123
```

---

## Troubleshooting

### Issue 1: "Invalid Host header"
**Symptoms:** User sees "Invalid Host header" error when accessing ngrok URL

**Cause:** React dev server blocks requests from unknown hosts for security

**Solution:**
Already fixed in `package.json` start script:
```json
"start": "DANGEROUSLY_DISABLE_HOST_CHECK=true react-scripts start"
```

**If still seeing error:**
1. Stop frontend (Ctrl+C)
2. Restart: `npm start`
3. Verify the start script in `package.json` includes `DANGEROUSLY_DISABLE_HOST_CHECK=true`

---

### Issue 2: "ngrok: command not found"
**Solution:**
- Verify installation: Check if ngrok is in PATH
- Windows: Add ngrok folder to System PATH
- Mac/Linux: Move ngrok to `/usr/local/bin/`

---

### Issue 3: Login Fails / API Errors
**Symptoms:** User can see homepage but can't login

**Solution:**
1. Check if backend is running on port 5000
2. Verify `frontend/package.json` has `"proxy": "http://localhost:5000"`
3. Check browser console for errors (F12)
4. Ensure `backend/.env` has correct `FRONTEND_URL`
5. Restart both frontend and backend

---

### Issue 4: ngrok URL Changes Every Time
**Cause:** Free tier generates random URLs on each restart

**Solutions:**
- **Option 1:** Keep ngrok running (don't close terminal)
- **Option 2:** Upgrade to paid plan ($8/month) for permanent URLs
- **Option 3:** Use custom domain (paid feature)

---

### Issue 5: "ERR_NGROK_3200" or Tunnel Limit
**Cause:** Free tier allows only 1 tunnel at a time

**Solution:**
- Close any other running ngrok tunnels
- Check for background ngrok processes:
  ```bash
  # Windows
  tasklist | findstr ngrok
  taskkill /F /IM ngrok.exe
  
  # Mac/Linux
  ps aux | grep ngrok
  killall ngrok
  ```

---

### Issue 6: CORS Errors
**Symptoms:** API calls blocked by browser

**Solution:**
1. Ensure `backend/.env` has correct `FRONTEND_URL` (ngrok URL)
2. Restart backend after changing `FRONTEND_URL`
3. Clear browser cache (Ctrl+Shift+Delete)

---

### Issue 7: Payment Webhooks Not Working
**Cause:** Payment providers (Stripe, PayPal) need to send callbacks to your server

**Solution:**
- Update webhook URLs in payment provider dashboards
- Stripe: Dashboard → Developers → Webhooks → Add endpoint
  - URL: `https://abc123.ngrok-free.app/api/payments/stripe-webhook`
- PayPal: Similar process in PayPal Developer Dashboard

---

### Issue 8: Slow Performance
**Cause:** Free ngrok servers may have latency

**Solutions:**
- Choose nearest region: `ngrok http 3000 --region=eu` (Europe)
- Available regions: `us`, `eu`, `ap`, `au`, `sa`, `jp`, `in`
- Upgrade to paid plan for better performance

---

## Free vs Paid Plans

### Free Plan (Current Setup)
**Included:**
- ✅ 1 online ngrok process
- ✅ 4 tunnels/ngrok process
- ✅ 40 connections/minute
- ✅ Random URLs (changes on restart)
- ✅ HTTPS support
- ✅ Basic authentication

**Limitations:**
- ❌ URL changes every restart
- ❌ No custom domains
- ❌ Limited bandwidth
- ❌ Ngrok branding on pages

**Perfect for:** Testing, demos, temporary sharing

---

### Paid Plans (Optional)

#### Personal Plan - $8/month
- ✅ 3 online ngrok processes
- ✅ Custom/reserved domains
- ✅ Reserved TCP addresses
- ✅ No ngrok branding
- ✅ Better performance

#### Pro Plan - $20/month
- ✅ Everything in Personal
- ✅ IP whitelisting
- ✅ More bandwidth
- ✅ Priority support

**Upgrade at:** https://dashboard.ngrok.com/billing/plan

---

## Advanced Commands

### Custom Subdomain (Paid Feature)
```bash
ngrok http 3000 --subdomain=cloudliteracy
# URL: https://cloudliteracy.ngrok.io
```

### Specify Region
```bash
ngrok http 3000 --region=eu  # Europe
ngrok http 3000 --region=ap  # Asia Pacific
ngrok http 3000 --region=au  # Australia
```

### Basic Authentication
```bash
ngrok http 3000 --auth="username:password"
```

### Custom Domain (Paid Feature)
```bash
ngrok http 3000 --hostname=app.yourdomain.com
```

### Inspect Traffic
Visit `http://127.0.0.1:4040` while ngrok is running to see:
- All HTTP requests/responses
- Request headers and body
- Response status codes
- Replay requests

---

## Production Deployment Alternative

For permanent hosting, consider these free alternatives:

### Frontend Hosting
- **Vercel:** https://vercel.com (Free tier)
- **Netlify:** https://netlify.com (Free tier)
- **GitHub Pages:** https://pages.github.com (Free)

### Backend Hosting
- **Render:** https://render.com (Free tier)
- **Railway:** https://railway.app (Free tier)
- **Heroku:** https://heroku.com (Free tier discontinued, paid only)

### Full Stack
- **AWS Free Tier:** EC2 + S3 (12 months free)
- **Google Cloud:** App Engine (Free tier)
- **Azure:** App Service (Free tier)

---

## Quick Reference Card

```bash
# Install ngrok (Windows - download from ngrok.com)
# Install ngrok (Mac)
brew install ngrok/ngrok/ngrok

# Add authtoken (one-time)
ngrok config add-authtoken YOUR_TOKEN

# Start backend
cd backend && npm run dev

# Start frontend (new terminal)
cd frontend && npm start

# Start ngrok (new terminal)
ngrok http 3000

# Copy ngrok URL and update backend/.env
FRONTEND_URL=https://YOUR_NGROK_URL

# Restart backend
# Share ngrok URL with the world!
```

---

## Support

**ngrok Documentation:** https://ngrok.com/docs
**ngrok Dashboard:** https://dashboard.ngrok.com
**CloudLiteracy Issues:** Contact your development team

---

## Summary

With this single-tunnel ngrok setup:
- ✅ Free tier compatible (only 1 tunnel needed)
- ✅ No hardcoded URLs in code
- ✅ Works locally and globally
- ✅ Easy to share with anyone worldwide
- ✅ Backend stays secure on localhost
- ✅ Clean architecture with React proxy

**You're now ready to share CloudLiteracy with users anywhere in the world!** 🌍🚀
