# Quick Start Guide - CloudLiteracy Setup

## Prerequisites (Required Tools)

### 1. Node.js & npm
**What it is:** JavaScript runtime for backend + package manager  
**Version Required:** v16.0.0 or higher  
**Download:** https://nodejs.org/

#### Installation Steps:

**Windows:**
1. Go to https://nodejs.org/
2. Download "LTS" version (recommended)
3. Run the installer (.msi file)
4. Click "Next" through all steps (keep default settings)
5. Click "Install" and wait for completion
6. Click "Finish"

**macOS:**
1. Go to https://nodejs.org/
2. Download "LTS" version
3. Open the .pkg file
4. Follow installation wizard
5. Enter password when prompted

**Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**Linux (CentOS/RHEL):**
```bash
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs
```

**Verify Installation:**
```bash
node --version
# Should show: v16.x.x or higher

npm --version
# Should show: 8.x.x or higher
```

---

### 2. Git
**What it is:** Version control system  
**Version Required:** Latest stable  
**Download:** https://git-scm.com/downloads

#### Installation Steps:

**Windows:**
1. Go to https://git-scm.com/download/win
2. Download the installer
3. Run the .exe file
4. Click "Next" through all steps (keep defaults)
5. Click "Install"
6. Click "Finish"

**macOS:**
```bash
# Install Homebrew first (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Git
brew install git
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install git
```

**Linux (CentOS/RHEL):**
```bash
sudo yum install git
```

**Verify Installation:**
```bash
git --version
# Should show: git version 2.x.x
```

---

### 3. Code Editor (VS Code - Recommended)
**What it is:** Code editor for development  
**Download:** https://code.visualstudio.com/

#### Installation Steps:

**Windows:**
1. Go to https://code.visualstudio.com/
2. Click "Download for Windows"
3. Run the installer
4. Accept license agreement
5. Click "Next" → "Next" → "Install"
6. Click "Finish"

**macOS:**
1. Go to https://code.visualstudio.com/
2. Click "Download for Mac"
3. Open the .zip file
4. Drag "Visual Studio Code" to Applications folder

**Linux (Ubuntu/Debian):**
```bash
sudo snap install --classic code
```

**Alternative:** Any text editor (Sublime Text, Atom, Notepad++)

---

## Cloud Services Setup

### Required Services (Must Have)
- MongoDB Atlas (Database)
- Stripe (Payment Gateway)
- Gmail App Password (Email Service)

### Optional Services (Add Later)
- MTN Mobile Money (Cameroon mobile payments)
- Orange Money (Cameroon mobile payments)
- PayPal (Alternative payment method)
- OpenAI API (AI QR Assistant feature)

---

### 4. MongoDB Atlas (Database)
**What it is:** Cloud-hosted MongoDB database  
**Cost:** FREE (M0 tier - 512MB)  
**Sign Up:** https://www.mongodb.com/cloud/atlas/register

#### Setup Steps:

1. **Create Account:**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Enter email, password
   - Click "Create your Atlas account"
   - Verify email

2. **Create Free Cluster:**
   - Click "Build a Database"
   - Select "FREE" (M0 Sandbox)
   - Choose cloud provider: AWS
   - Choose region: Closest to you
   - Cluster name: Keep default or name it "cloudliteracy"
   - Click "Create"

3. **Create Database User:**
   - Username: `cloudliteracy`
   - Password: Click "Autogenerate Secure Password" (SAVE THIS!)
   - Click "Create User"

4. **Setup Network Access:**
   - Click "Network Access" (left sidebar)
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere"
   - IP Address: `0.0.0.0/0`
   - Click "Confirm"

5. **Get Connection String:**
   - Click "Database" (left sidebar)
   - Click "Connect" button
   - Click "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://cloudliteracy:<password>@cluster0.xxxxx.mongodb.net/`)
   - Replace `<password>` with your actual password
   - Add `/cloudliteracy` before the `?` (final: `mongodb+srv://cloudliteracy:PASSWORD@cluster0.xxxxx.mongodb.net/cloudliteracy?retryWrites=true&w=majority`)
   - SAVE THIS CONNECTION STRING!

---

### 5. Stripe (Payment Gateway)
**What it is:** Credit/debit card payment processing  
**Cost:** FREE for testing  
**Sign Up:** https://dashboard.stripe.com/register

#### Setup Steps:

1. **Create Account:**
   - Go to https://dashboard.stripe.com/register
   - Enter email, password
   - Click "Create account"
   - Verify email

2. **Get API Keys:**
   - Click "Developers" (top right)
   - Click "API keys"
   - You'll see two keys:
     - **Publishable key**: Starts with `pk_test_...`
     - **Secret key**: Click "Reveal test key" - starts with `sk_test_...`
   - SAVE BOTH KEYS!

---

### 6. Gmail App Password (Email Service)
**What it is:** Email service for password resets  
**Cost:** FREE  
**Requirements:** Gmail account with 2FA enabled

#### Setup Steps:

1. **Enable 2-Step Verification:**
   - Go to https://myaccount.google.com/security
   - Scroll to "2-Step Verification"
   - Click "Get started"
   - Follow the setup wizard
   - Complete verification

2. **Generate App Password:**
   - Go to https://myaccount.google.com/apppasswords
   - Select app: "Mail"
   - Select device: "Other (Custom name)"
   - Type: "CloudLiteracy"
   - Click "Generate"
   - Copy the 16-character password (remove spaces)
   - SAVE THIS PASSWORD!

---

### 7. MTN Mobile Money (Optional - Cameroon)
**What it is:** Mobile money payment gateway for Cameroon  
**Cost:** FREE for sandbox, Production requires approval  
**Sign Up:** https://momodeveloper.mtn.com/

#### Setup Steps:

1. **Create Account:**
   - Go to https://momodeveloper.mtn.com/
   - Click "Sign Up"
   - Fill in registration form
   - Verify email

2. **Subscribe to Collection Product:**
   - Login to dashboard
   - Go to "Products"
   - Click "Collection" product
   - Click "Subscribe"
   - Select "Sandbox" environment

3. **Create API User (Sandbox):**
   - Go to "Sandbox User Provisioning"
   - Click "Create API User"
   - Save the API User UUID (looks like: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)
   - SAVE THIS UUID!

4. **Generate API Key:**
   - Click "Generate API Key" for your API User
   - Copy the API Key
   - SAVE THIS KEY!

5. **Get Subscription Key:**
   - Go to "Profile" or "Subscriptions"
   - Find "Collection" product
   - Copy "Primary Key" (Subscription Key)
   - SAVE THIS KEY!

**Note:** 
- Sandbox is for testing only
- For production (real payments), you need MTN approval (takes days/weeks)
- Production requires business registration in Cameroon

**Add to `.env`:**
```env
MTN_MOMO_BASE_URL=https://sandbox.momodeveloper.mtn.com
MTN_MOMO_SUBSCRIPTION_KEY=your_subscription_key
MTN_MOMO_API_USER=your_api_user_uuid
MTN_MOMO_API_KEY=your_api_key
MTN_MOMO_ENVIRONMENT=sandbox
MTN_MOMO_CURRENCY=EUR
MTN_MOMO_CALLBACK_URL=http://localhost:5000/api/payments/mtn-callback
```

---

### 8. Orange Money (Optional - Cameroon)
**What it is:** Mobile money payment gateway for Cameroon  
**Cost:** Requires business registration and merchant agreement  
**Contact:** Orange Cameroon business team

#### Setup Steps:

1. **Contact Orange Cameroon:**
   - Visit Orange Cameroon office or website
   - Request "Orange Money API Merchant Account"
   - Provide business registration documents

2. **Business Requirements:**
   - Registered business in Cameroon
   - Tax identification number
   - Business bank account
   - Legal documentation

3. **Get Credentials (After Approval):**
   - Merchant ID
   - Merchant Key
   - OAuth Client ID
   - OAuth Client Secret

4. **Developer Portal:**
   - Access: https://developer.orange.com/
   - Create developer account
   - Access Orange Money Web Pay API documentation

**Note:**
- Orange Money requires full business registration
- Process takes several weeks
- No sandbox/test environment readily available
- Primarily for production use in Cameroon

**Add to `.env` (After Approval):**
```env
ORANGE_MONEY_BASE_URL=https://api.orange.com/orange-money-webpay/cm
ORANGE_MONEY_MERCHANT_ID=your_merchant_id
ORANGE_MONEY_MERCHANT_KEY=your_merchant_key
ORANGE_MONEY_CLIENT_ID=your_oauth_client_id
ORANGE_MONEY_CLIENT_SECRET=your_oauth_client_secret
ORANGE_MONEY_ENVIRONMENT=production
ORANGE_MONEY_CURRENCY=XAF
ORANGE_MONEY_NOTIFY_URL=http://localhost:5000/api/payments/orange-callback
ORANGE_MONEY_RETURN_URL=http://localhost:3000/payment/success
```

---

## Project Installation

### Step 1: Download/Clone Project

**Option A: Download ZIP**
1. Download the project ZIP file
2. Extract to a folder (e.g., `C:\cloudliteracy_edu` or `~/cloudliteracy_edu`)

**Option B: Clone from Git**
```bash
git clone <repository-url>
cd cloudliteracy_edu
```

---

### Step 2: Backend Setup

1. **Navigate to Backend Folder:**
```bash
cd backend
```

2. **Install Dependencies:**
```bash
npm install
```
*This will take 2-5 minutes. Wait for completion.*

3. **Create Environment File:**

**Windows:**
```bash
copy .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

4. **Edit `.env` File:**

Open `backend/.env` in VS Code or any text editor and update:

```env
# MongoDB (REQUIRED)
MONGODB_URI=mongodb+srv://cloudliteracy:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/cloudliteracy?retryWrites=true&w=majority

# JWT Secret (REQUIRED) - Generate with command below
JWT_SECRET=paste_generated_secret_here

# Stripe (REQUIRED)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Email (REQUIRED)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_16_character_app_password
EMAIL_FROM=CloudLiteracy <your_email@gmail.com>

# Voucher Encryption (REQUIRED) - Generate with command below
VOUCHER_ENCRYPTION_KEY=paste_generated_key_here

# MTN Mobile Money (OPTIONAL - Cameroon)
MTN_MOMO_BASE_URL=https://sandbox.momodeveloper.mtn.com
MTN_MOMO_SUBSCRIPTION_KEY=your_subscription_key
MTN_MOMO_API_USER=your_api_user_uuid
MTN_MOMO_API_KEY=your_api_key
MTN_MOMO_ENVIRONMENT=sandbox
MTN_MOMO_CURRENCY=EUR
MTN_MOMO_CALLBACK_URL=http://localhost:5000/api/payments/mtn-callback

# Orange Money (OPTIONAL - Cameroon)
ORANGE_MONEY_BASE_URL=https://api.orange.com/orange-money-webpay/cm
ORANGE_MONEY_MERCHANT_ID=your_merchant_id
ORANGE_MONEY_MERCHANT_KEY=your_merchant_key
ORANGE_MONEY_CLIENT_ID=your_oauth_client_id
ORANGE_MONEY_CLIENT_SECRET=your_oauth_client_secret
ORANGE_MONEY_ENVIRONMENT=production
ORANGE_MONEY_CURRENCY=XAF
ORANGE_MONEY_NOTIFY_URL=http://localhost:5000/api/payments/orange-callback
ORANGE_MONEY_RETURN_URL=http://localhost:3000/payment/success

# Frontend URL (REQUIRED)
FRONTEND_URL=http://localhost:3000

# Server Port
PORT=5000
```

5. **Generate Secrets:**

**JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Copy the output and paste into `JWT_SECRET`

**Voucher Encryption Key:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Copy the output and paste into `VOUCHER_ENCRYPTION_KEY`

6. **Seed Database (Create Initial Data):**
```bash
node seedModules.js
```
*You should see: "7 modules seeded successfully"*

7. **Create Super Admin Account:**
```bash
node updateSuperAdmin.js
```
*You should see: "Super admin created/updated successfully"*

**Super Admin Credentials:**
- Email: `admin@cloudliteracy.com`
- Password: `admin123`

8. **Start Backend Server:**
```bash
npm run dev
```

**You should see:**
```
Server running on port 5000
MongoDB connected successfully
```

**Keep this terminal open!**

---

### Step 3: Frontend Setup

1. **Open NEW Terminal** (keep backend running)

2. **Navigate to Frontend Folder:**
```bash
cd frontend
```
*(If you're in backend folder, use: `cd ../frontend`)*

3. **Install Dependencies:**
```bash
npm install
```
*This will take 3-7 minutes. Wait for completion.*

4. **Create Environment File:**

**Windows:**
```bash
copy .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

5. **Edit `.env` File:**

Open `frontend/.env` and verify it has:

```env
# Disable host check for ngrok
DANGEROUSLY_DISABLE_HOST_CHECK=true
```

6. **Start Frontend Server:**
```bash
npm start
```

**You should see:**
```
Compiled successfully!

You can now view cloudliteracy-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

**Your browser should automatically open to http://localhost:3000**

---

## Verify Installation

### Check Backend (Terminal 1)
You should see:
```
Server running on port 5000
MongoDB connected successfully
```

### Check Frontend (Terminal 2)
You should see:
```
Compiled successfully!
webpack compiled with 0 warnings
```

### Check Browser
1. Browser should open automatically to: http://localhost:3000
2. You should see the CloudLiteracy homepage
3. Black and gold theme
4. Navigation bar with Login/Register buttons

---

## Test the Application

### 1. Test Homepage
- Open browser: http://localhost:3000
- You should see the homepage with modules

### 2. Test Login (Super Admin)
- Click "Login" button
- Email: `admin@cloudliteracy.com`
- Password: `admin123`
- Drag "cloudliteracy" to the captcha box
- Click "Login"
- You should be redirected to Admin Dashboard

### 3. Test Registration (New User)
- Click "Register"
- Fill in the form
- Complete captcha
- Click "Register"
- You should see success message

### 4. Test Module Browsing
- Go to "Modules" page
- You should see 7 Pre-DevOps modules
- Click on any module to view details

---

## Common Issues & Solutions

### Issue 1: "npm: command not found"
**Solution:** Node.js not installed properly
- Reinstall Node.js from https://nodejs.org/
- Restart terminal/command prompt
- Verify: `node --version`

### Issue 2: "MongoDB connection failed"
**Solution:** Check MongoDB connection string
- Verify password in connection string (no `<` `>` brackets)
- Check IP whitelist: `0.0.0.0/0` in MongoDB Atlas
- Verify network connection

### Issue 3: "Port 5000 already in use"
**Solution:** Another app is using port 5000
- Change port in `backend/.env`: `PORT=5001`
- Restart backend server

### Issue 4: "Port 3000 already in use"
**Solution:** Another app is using port 3000
- When prompted, type `Y` to run on different port
- Or kill the process using port 3000

### Issue 5: Frontend shows blank page
**Solution:** Backend not running
- Check Terminal 1 - backend should be running
- Verify backend URL: http://localhost:5000
- Check browser console (F12) for errors

### Issue 6: "Cannot read properties of null"
**Solution:** Database not seeded
- Run: `node backend/seedModules.js`
- Restart backend server

---

## Quick Command Reference

### Start Development (Every Time)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Stop Servers
- Press `Ctrl + C` in each terminal

### Reset Database
```bash
cd backend
node seedModules.js
node updateSuperAdmin.js
```

### Generate New Secrets
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## URLs to Remember

| Service | URL | Credentials |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | - |
| **Backend API** | http://localhost:5000 | - |
| **Super Admin** | http://localhost:3000/admin | admin@cloudliteracy.com / admin123 |
| **MongoDB Atlas** | https://cloud.mongodb.com | Your account |
| **Stripe Dashboard** | https://dashboard.stripe.com | Your account |

---

## Next Steps

1. ✅ **Explore Admin Dashboard:**
   - Login as super admin
   - View analytics
   - Manage users
   - Upload content

2. ✅ **Test Payment Flow:**
   - Register as regular user
   - Try to purchase a module
   - Use Stripe test card: `4242 4242 4242 4242`
   - Expiry: Any future date
   - CVC: Any 3 digits

3. ✅ **Customize Content:**
   - Upload PDFs and videos
   - Create quiz questions
   - Add announcements

4. ✅ **Read Documentation:**
   - `README.md` - Project overview
   - `TECH_STACK.md` - Technical details
   - `NGROK.md` - Share with others

---

## Summary Checklist

### Required Installation (Must Complete):
- [ ] Node.js installed and verified
- [ ] Git installed and verified
- [ ] VS Code installed
- [ ] MongoDB Atlas cluster created
- [ ] Stripe account created with test keys
- [ ] Gmail App Password generated
- [ ] Backend dependencies installed (`npm install`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Backend `.env` configured (required fields)
- [ ] Frontend `.env` configured
- [ ] Database seeded (7 modules)
- [ ] Super admin created
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Browser shows homepage at http://localhost:3000
- [ ] Can login as super admin

### Optional Installation (Add When Needed):
- [ ] MTN Mobile Money account created (Cameroon)
- [ ] MTN MoMo credentials added to `.env`
- [ ] Orange Money merchant account approved (Cameroon)
- [ ] Orange Money credentials added to `.env`
- [ ] PayPal developer account created
- [ ] OpenAI API key obtained

### Payment Gateway Status:
- ✅ **Stripe**: Ready for testing (credit/debit cards)
- ⏳ **MTN MoMo**: Optional - Sandbox available, production requires approval
- ⏳ **Orange Money**: Optional - Requires business registration in Cameroon
- ⏳ **PayPal**: Optional - Can be added anytime

### Total Setup Time: 30-60 minutes
### Total Cost: $0 (All free tiers)

---

**🎉 Congratulations! Your CloudLiteracy platform is now running!**

**Need Help?**
- Check `README.md` for detailed features
- Check `TECH_STACK.md` for technical architecture
- Check browser console (F12) for frontend errors
- Check terminal for backend errors

**Ready to Deploy?**
- See `NGROK.md` for sharing with others
- See `NEW_PROJECT_STACK.md` for production deployment
