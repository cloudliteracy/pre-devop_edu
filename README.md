# CloudLiteracy - DevOps Educational Platform

A full-stack educational platform for pre-DevOps learning with payment integration for MTN Mobile Money, Orange Money, Visa/Mastercard, and PayPal.

## Features

### Core Learning Features
- 7 Pre-DevOps learning modules with structured content
- PDF and video content per module
- Interactive quizzes with scoring and passing requirements
- Progress tracking system (videos 40%, PDFs 30%, quizzes 30%)
- Color-coded progress indicators (red <30%, yellow 30-70%, green >70%)

### Payment & Access
- Multi-payment gateway support (MTN MoMo, Orange Money, Stripe, PayPal)
- Secure payment verification and module access control
- Donation system with custom amounts and all payment gateways
- USD currency for all transactions

### User Experience
- User authentication with JWT tokens
- Two-Factor Authentication (TOTP) with authenticator apps
- Role-based access control (user/admin/super admin)
- Black (#000000, #1a1a1a) and gold (#FFD700) themed UI
- Password visibility toggles and drag-drop captcha
- Password reset via email with secure tokens (1-hour expiry)
- 5-star rating system with hover effects
- Responsive navigation with animated hover effects

### Admin Dashboard
- Comprehensive overview with stats cards (users, enrollments, revenue, completion)
- User management with search and pagination
- Detailed user progress tracking with expandable module breakdowns
- Module analytics and performance metrics
- Recent activity feed (registrations, payments, quiz completions)
- Real-time online users tracking with geolocation
- Password change functionality in Settings tab

### Admin Management System (Super Admin Only)
- Create new admins with auto-generated temporary passwords
- Suspend/reinstate admins with real-time access revocation
- Force password change on first login for new admins
- Admin status monitoring and management
- Super admin cannot be suspended

### AWS Exam Vouchers System (Super Admin Only)
- Encrypted voucher storage with AES-256 encryption
- Single and bulk voucher upload (CSV/Excel)
- Assign vouchers to learners
- Voucher lifecycle tracking (unused → assigned → redeemed → expired)
- Automated expiration via daily cron job
- Complete audit trail with activity logs
- Learner redemption interface with instructions
- Support for 6 AWS certification exams

### AI QR Assistant (Super Admin Only)
- Multi-provider AI support (Groq, OpenAI, Grok)
- Real-time streaming responses with word-by-word display
- Voice input/output with Web Speech API (FREE, no external costs)
  - Speech-to-text: Microphone button (🎤) with visual feedback
  - Text-to-speech: Speaker button (🔊) on each AI message
  - Auto-read toggle: Automatically speak AI responses
  - Voice settings: Adjustable speed, pitch, and 13 languages
- Complete codebase knowledge (auto-indexed project files)
- PDF document upload for custom knowledge base
- Platform-specific Q&A (features, infrastructure, operations)
- Conversation history with persistent storage
- Out-of-scope detection for non-platform questions
- FREE Groq AI integration with fast inference

### Statefile System (Super Admin Only)
- Complete platform state snapshots (all database collections)
- AWS S3 cloud storage with AES-256 encryption
- Daily automated backups at 2:00 AM
- Manual snapshot creation on-demand
- Full rollback/restoration capability with password confirmation
- Compare two statefiles to track changes
- Download statefiles as JSON
- Platform metrics capture (users, revenue, enrollments)
- Audit trail with generation/restoration logs
- Cost: < $0.01/month on AWS S3

### Progressive Web App (PWA)
- Install to home screen (works like native app)
- Offline access to cached modules
- Background sync for progress tracking
- Push notification infrastructure
- Fast loading with service worker caching
- App-like experience without app store

### Multi-Factor Authentication (MFA)
- TOTP-based two-factor authentication
- QR code setup with authenticator apps
- 10 single-use backup codes
- Rate limiting (5 attempts per 15 minutes)
- AES-256 encryption for secrets
- Zero ongoing costs (no SMS fees)
- Support for Google Authenticator, Authy, Microsoft Authenticator

### Internationalization (i18n)
- 6 languages supported: English, French, Spanish, Portuguese, Arabic, Swahili
- Language selector in navbar with flag emojis
- RTL (Right-to-Left) support for Arabic
- Persistent language preference (localStorage + database)
- Auto-detection from browser settings
- 100% translated UI (auth, navigation, modules, MFA)
- Zero ongoing costs (no external APIs)

### Additional Pages
- About Us page with mission and vision
- Contact Us page with form submission
- Privacy Policy with comprehensive data protection information

## Tech Stack

**Backend:**
- Node.js + Express
- MongoDB
- JWT Authentication
- TOTP (speakeasy, qrcode)
- Socket.io (real-time features)
- Nodemailer (email service)
- Stripe, PayPal, MTN MoMo, Orange Money APIs
- Groq AI / OpenAI / Grok AI (AI QR Assistant)
- AWS S3 (statefile storage)

**Frontend:**
- React 18
- Vite (build tool with auto-open browser)
- React Router
- Axios
- Socket.io-client
- Web Speech API (voice features)
- Service Workers (PWA)
- i18next + react-i18next (internationalization)

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account (free tier)
- Gmail account (for password reset emails)
- Payment gateway accounts (see detailed setup below)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Setup MongoDB Atlas (Free Tier):
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up and create a FREE M0 cluster
   - Create database user (username: `cloudliteracy`, save password)
   - Whitelist IP: Add `0.0.0.0/0` (allow from anywhere)
   - Get connection string from "Connect" → "Connect your application"
   - Replace `<password>` in connection string with your actual password

4. Setup Gmail for Password Reset Emails:
   - Go to https://myaccount.google.com/security
   - Enable "2-Step Verification" if not already enabled
   - Go to https://myaccount.google.com/apppasswords
   - Select App: "Mail" and Device: "Other (Custom name)" - type "CloudLiteracy"
   - Click "Generate" and copy the 16-character password
   - Save this for the `.env` file

5. Setup Payment Gateways:

   **Stripe (Visa/Mastercard) - Required for testing:**
   - Sign up at https://dashboard.stripe.com/register
   - Go to Developers → API Keys
   - Copy both Publishable key (`pk_test_...`) and Secret key (`sk_test_...`)

   **PayPal - Optional:**
   - Sign up at https://developer.paypal.com/
   - Create app in "My Apps & Credentials"
   - Copy Client ID and Secret

   **MTN Mobile Money (Cameroon) - Optional:**
   - Register at https://momodeveloper.mtn.com/
   - Subscribe to "Collection" product
   - Get sandbox credentials (takes time for approval)

   **Orange Money (Cameroon) - Optional:**
   - Contact Orange Cameroon business team
   - Request API merchant account
   - Requires business registration (takes weeks)

6. Create `.env` file (copy from `.env.example`):
```bash
copy .env.example .env
```

7. Update `.env` with your credentials:
```env
# MongoDB
MONGODB_URI=mongodb+srv://cloudliteracy:<password>@cluster0.xxxxx.mongodb.net/cloudliteracy

# JWT
JWT_SECRET=your_random_secret_key_minimum_32_characters

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Email (Gmail)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_16_character_app_password
EMAIL_FROM=CloudLiteracy <your_email@gmail.com>

# Voucher Encryption (Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
VOUCHER_ENCRYPTION_KEY=your_64_character_hex_string_here

# MFA Encryption (Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
MFA_ENCRYPTION_KEY=your_64_character_hex_string_here

# Admin Creation Security (Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
ADMIN_MASTER_KEY=your_64_character_hex_string_here

# AI Provider (optional - choose: groq, openai, or grok)
AI_PROVIDER=groq

# Groq AI - FREE with fast inference (recommended)
GROQ_API_KEY=your_groq_api_key_from_console.groq.com
GROQ_MODEL=llama-3.3-70b-versatile

# OpenAI (alternative)
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4o-mini

# Grok AI (alternative - requires X.AI credits)
GROK_API_KEY=your_grok_api_key
GROK_MODEL=grok-beta

# AWS S3 - Statefile Storage (optional - for backup/restore)
AWS_ACCESS_KEY_ID=your_aws_access_key_id
AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key
AWS_REGION=us-east-1
AWS_S3_BUCKET=cloudliteracy-statefiles

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

8. Seed the database with initial modules:
```bash
node seedModules.js
```

9. Create super admin account:
```bash
node updateSuperAdmin.js
```

**Two-Layer Security System:**
- **Layer 1:** Script prompts for master key (from `.env` file)
- **Layer 2:** Script prompts for admin password (if admin exists)
- Script uses `require('dotenv').config()` to load `.env`
- Reads master key via `process.env.ADMIN_MASTER_KEY`
- Compares your input with `.env` value before proceeding
- Prevents unauthorized admin creation even with codebase access

**First-time setup:** Only requires master key (no admin exists yet)  
**Subsequent runs:** Requires both master key AND admin password

10. Start the server:
```bash
npm run dev
```

Backend runs on: http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend runs on: http://localhost:5173

**Note:** Frontend now uses Vite instead of Create React App for faster builds, better performance, and auto-opens browser on `npm run dev`.

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- PUT `/api/auth/change-password` - Change password (requires auth)
- POST `/api/auth/forgot-password` - Request password reset
- POST `/api/auth/reset-password/:token` - Reset password with token

### Modules
- GET `/api/modules` - Get all modules
- GET `/api/modules/:id` - Get module by ID (requires auth + payment)
- POST `/api/modules` - Create module (admin)

### Payments
- POST `/api/payments/initiate` - Initiate payment (supports donations with isDonation flag)
- GET `/api/payments/verify/:id` - Verify payment status
- POST `/api/payments/verify-stripe` - Verify Stripe payment
- POST `/api/payments/verify-paypal` - Verify PayPal payment

### Quiz
- GET `/api/quiz/:moduleId` - Get quiz (requires auth + payment)
- POST `/api/quiz/:moduleId/submit` - Submit quiz answers

### Progress Tracking
- POST `/api/progress/track` - Track video/PDF progress (requires auth)
- GET `/api/progress/:moduleId` - Get user progress for module (requires auth)
- PUT `/api/progress/:moduleId/quiz` - Update quiz completion (requires auth)

### Ratings
- POST `/api/ratings` - Submit or update rating (requires auth)
- GET `/api/ratings/stats` - Get average rating and total count

### Admin (requires admin role)
- GET `/api/admin/stats` - Dashboard statistics
- GET `/api/admin/users` - Get all users with progress (paginated, searchable)
- GET `/api/admin/users/:id` - Get user details
- GET `/api/admin/modules/analytics` - Module performance analytics
- GET `/api/admin/activity` - Recent activity feed
- POST `/api/admin/create-admin` - Create new admin (super admin only)
- GET `/api/admin/admins` - Get all admins (super admin only)
- PUT `/api/admin/admins/:id/toggle-suspension` - Suspend/reinstate admin (super admin only)

### AI QR Assistant (super admin only)
- POST `/api/ai-qr/chat/send-stream` - Send message with streaming response
- POST `/api/ai-qr/chat/send` - Send message (non-streaming)
- GET `/api/ai-qr/chat/conversation` - Get conversation history
- DELETE `/api/ai-qr/chat/conversation` - Clear conversation
- POST `/api/ai-qr/documents/upload` - Upload PDF to knowledge base
- GET `/api/ai-qr/documents` - Get all documents
- GET `/api/ai-qr/documents/:id/download` - Download document
- DELETE `/api/ai-qr/documents/:id` - Delete document
- POST `/api/ai-qr/knowledge/refresh` - Refresh knowledge base
- GET `/api/ai-qr/knowledge/stats` - Get knowledge base statistics

### AWS Exam Vouchers
**Super Admin Only:**
- POST `/api/vouchers/upload-single` - Upload single voucher
- POST `/api/vouchers/upload-bulk` - Bulk upload (CSV/Excel)
- GET `/api/vouchers/all` - Get all vouchers
- POST `/api/vouchers/assign` - Assign voucher to user
- POST `/api/vouchers/:id/revoke` - Revoke voucher

**All Admins:**
- GET `/api/vouchers/stats` - Get statistics
- GET `/api/vouchers/activity-logs` - Get activity logs

**Learners:**
- GET `/api/vouchers/my-vouchers` - Get assigned vouchers
- POST `/api/vouchers/:id/redeem` - Mark voucher as redeemed

### Statefile System (super admin only)
- POST `/api/statefile/create` - Create new statefile
- GET `/api/statefile/list` - Get all statefiles (paginated)
- GET `/api/statefile/statistics` - Get statistics
- GET `/api/statefile/:id` - Get single statefile
- GET `/api/statefile/:id/download` - Download statefile (pre-signed URL)
- POST `/api/statefile/:id/restore` - Restore from statefile (requires password)
- DELETE `/api/statefile/:id` - Delete statefile
- GET `/api/statefile/compare/:id1/:id2` - Compare two statefiles

## Project Structure

```
cloudliteracy_edu/
├── backend/
│   ├── config/          # Database configuration
│   ├── models/          # Mongoose schemas (User, Module, Payment, Rating, Progress, Voucher, Statefile)
│   ├── routes/          # API routes (auth, modules, payments, quiz, ratings, admin, progress, vouchers, statefile)
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth & admin access control
│   ├── services/        # Email, S3, statefile services
│   ├── utils/           # Encryption utilities
│   ├── server.js        # Entry point with Socket.io
│   ├── cronJobs.js      # Automated tasks (voucher expiration, daily statefiles)
│   ├── seedModules.js   # Database seeding script
│   ├── updateSuperAdmin.js  # Super admin setup script
│   └── .env.example     # Environment variables template
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/  # Navbar, Footer, DonateModal, ProgressBar, VoucherManagement
│       ├── pages/       # Home, Login, Register, ModuleList, ModuleDetail, AdminDashboard, Vouchers, etc.
│       ├── services/    # API services (auth, modules, payments, ratings, socket)
│       ├── context/     # AuthContext for user state management
│       └── App.js       # Main app with routing
└── uploads/             # Content storage
    ├── pdfs/
    ├── videos/
    └── vouchers/        # Bulk upload files
```

## Getting Started

### Quick Setup (10 minutes)
1. ✅ Install dependencies (backend & frontend)
2. ✅ Setup MongoDB Atlas free tier
3. ✅ Setup Gmail App Password for email service
4. ✅ Configure Stripe for card payments (minimum requirement)
5. ✅ Seed initial module data
6. ✅ Create super admin account: `node backend/updateSuperAdmin.js`
7. ✅ Start backend: `npm run dev` (in backend folder)
8. ✅ Start frontend: `npm run dev` (in frontend folder)
9. ✅ Access app at: http://localhost:5173

### Primary Super Admin Access
- Email: `admin@cloudliteracy.com`
- Password: `***`
- Access admin dashboard at: http://localhost:5173/admin
- Access AI QR Assistant at: http://localhost:5173/ai-qr

### Admin Management Features
- **Create Admins**: Super admin can create new admins from Admin Management tab
- **Temporary Passwords**: New admins receive auto-generated passwords
- **Force Password Change**: New admins must change password on first login
- **Suspend Admins**: Super admin can suspend/reinstate admins in real-time
- **Real-time Revocation**: Suspended admins are immediately logged out
- **Two-Layer Security**: Admin creation scripts require master key + password verification
- See `ADMIN_SECURITY_GUIDE.md` for detailed security documentation

### Next Steps
1. 📝 Upload your Pre-DevOps course content (PDFs, videos)
2. 📝 Add quiz questions to modules
3. 📝 Test complete user flow: Register → Browse → Pay → Learn → Track Progress
4. 📝 Test password reset functionality
5. 📝 Test admin management features
6. 🔄 Setup MTN MoMo & Orange Money (optional, for mobile money)
7. 🚀 Deploy to production

## Email Service Configuration

### Gmail (Recommended for Testing)
- Free and easy to set up
- Suitable for development and small-scale production
- Daily sending limit: 500 emails

### Production Email Services
For production, consider these alternatives:
- **SendGrid**: Free tier (100 emails/day), easy integration
- **AWS SES**: Very cheap, highly reliable, requires AWS account
- **Mailgun**: Good for high volume, flexible pricing
- **Postmark**: Excellent deliverability, transactional email focused

To switch to custom SMTP, update `.env`:
```env
EMAIL_SERVICE=smtp
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASSWORD=your_sendgrid_api_key
EMAIL_FROM=CloudLiteracy <noreply@cloudliteracy.com>
```

## Payment Integration Status

- ✅ Stripe (Visa/Mastercard) - Ready (requires API keys)
- ✅ PayPal - Ready (requires API keys)
- ⏳ MTN Mobile Money - Framework ready (requires account approval - can take days/weeks)
- ⏳ Orange Money - Framework ready (requires merchant account - can take weeks)

## Important Notes

### For Immediate Testing:
- **MongoDB Atlas**: Free tier is sufficient for development and small-scale production
- **Gmail**: Free App Password for email service
- **Stripe**: Test mode works immediately, no business verification needed for testing
- **PayPal**: Sandbox mode available immediately

### For Production in Cameroon:
- **Email**: Consider SendGrid or AWS SES for better deliverability
- **Stripe**: Requires business verification for live payments
- **MTN MoMo**: Requires approval from MTN (register at momodeveloper.mtn.com)
- **Orange Money**: Requires merchant agreement with Orange Cameroon
- Both mobile money options require business registration in Cameroon

### Recommended Setup Order:
1. Start with MongoDB Atlas + Gmail + Stripe (can test immediately)
2. Add PayPal if needed
3. Apply for MTN MoMo and Orange Money in parallel (they take time)
4. While waiting for mobile money approval, upload your content and test with Stripe
5. Before production, switch to professional email service (SendGrid/AWS SES)

## Security Features

- JWT token authentication with 7-day expiry
- Password hashing with bcrypt
- Password reset tokens with 1-hour expiry
- Role-based access control (user/admin/super admin)
- Real-time admin suspension with forced logout
- Secure payment processing through trusted gateways
- Input validation and sanitization
- **Two-layer admin creation security** (master key + password verification)
  - Master key stored in `.env` (loaded via `process.env.ADMIN_MASTER_KEY`)
  - Script prompts for key and compares with `.env` value
  - Prevents unauthorized admin creation even with codebase access
- AES-256 encryption for sensitive data (vouchers)

## Real-time Features

- Online users tracking with Socket.io
- Live geolocation display (country and city)
- Real-time progress updates
- Instant admin suspension notifications
- Live activity monitoring

## License

Proprietary - All rights reserved | CloudLiteracy
