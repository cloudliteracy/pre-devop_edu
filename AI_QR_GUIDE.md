# AI QR - Platform Knowledge Assistant
## Setup & Usage Guide for Super Admins

---

## 🎯 **Overview**

AI QR (Query & Response) is an intelligent assistant exclusively for Super Admins that answers questions about CloudLiteracy platform infrastructure, operations, features, and technical implementation.

### **Knowledge Sources**

The AI has access to:

1. **🔄 Auto-Indexed Project Files** (Automatic)
   - All source code (frontend & backend)
   - Configuration files (.env.example, package.json, etc.)
   - Documentation files (README.md, guides, etc.)
   - Model schemas, routes, controllers, components
   - Automatically re-indexed on every knowledge refresh

2. **📄 Uploaded PDF Documents** (Manual)
   - Additional documentation uploaded by super admins
   - Supplementary guides and specifications
   - External documentation

### **Key Features**
- ✅ **Super Admin Only Access**: Restricted to primary and regular super admins
- ✅ **Multi-Provider AI Support**: Choose between Groq (FREE), OpenAI, or Grok
- ✅ **Real-Time Streaming**: Word-by-word response display
- ✅ **Voice Input/Output**: Speech-to-text and text-to-speech (FREE Web Speech API)
  - 🎤 Microphone button for voice input with visual feedback
  - 🔊 Speaker button on each message for text-to-speech
  - Auto-read toggle to automatically speak AI responses
  - Voice settings: Adjustable speed, pitch, and 13 languages
- ✅ **Complete Codebase Access**: AI knows entire project structure
- ✅ **Code-Aware Responses**: Can reference specific files, functions, and code
- ✅ **Manual Knowledge Refresh**: Super admin controls when AI updates
- ✅ **Scope-Restricted Responses**: Only answers platform-related questions
- ✅ **Real-Time Chat Interface**: Industry-standard messaging with typing indicators
- ✅ **Delivery/Read Receipts**: Track message status
- ✅ **Document Management**: Upload, download, delete PDFs
- ✅ **Audit Trail**: Complete logging of all interactions

---

## 🔐 **Access Control**

### **Who Can Access AI QR?**
- ✅ **Primary Super Admin** (canCreateSuperAdmins: true)
- ✅ **Regular Super Admins** (isSuperAdmin: true)
- ❌ **Regular Admins** (No access)
- ❌ **Users/Learners** (No access)

### **How to Access**
1. Log in as Super Admin
2. Go to Admin Dashboard
3. Click **"🤖 AI QR"** tab in the navigation

---

## ⚙️ **Setup Instructions**

### **AI Provider Options**

Choose one of three AI providers:

#### **Option 1: Groq AI (Recommended - FREE)**

**Advantages:**
- ✅ Completely FREE API access
- ✅ Extremely fast inference (fastest in the market)
- ✅ Open-source models (LLaMA 3.3 70B)
- ✅ No credit card required
- ✅ Generous rate limits

**Setup:**
1. Visit https://console.groq.com
2. Sign up for free account
3. Go to API Keys section
4. Create new API key (starts with `gsk_`)
5. Copy the key

**Configuration (.env):**
```env
# AI Provider Selection
AI_PROVIDER=groq

# Groq Configuration
GROQ_API_KEY=gsk_your_groq_api_key_here
GROQ_MODEL=llama-3.3-70b-versatile
```

**Available Models:**
- `llama-3.3-70b-versatile` - Best overall (recommended)
- `llama-3.1-70b-versatile` - Alternative
- `mixtral-8x7b-32768` - Faster, smaller

---

#### **Option 2: OpenAI (Paid)**

**Advantages:**
- ✅ Most capable models (GPT-4)
- ✅ Excellent accuracy
- ✅ Well-documented

**Costs:**
- GPT-4 Turbo: $0.01/1K input tokens, $0.03/1K output tokens
- GPT-3.5 Turbo: $0.0005/1K input tokens, $0.0015/1K output tokens

**Setup:**
1. Visit https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)

**Configuration (.env):**
```env
# AI Provider Selection
AI_PROVIDER=openai

# OpenAI Configuration
OPENAI_API_KEY=sk_your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini
```

**Available Models:**
- `gpt-4o-mini` - Cost-effective (recommended)
- `gpt-4-turbo-preview` - Most capable
- `gpt-3.5-turbo` - Fastest, cheapest

---

#### **Option 3: Grok AI (Paid - X.AI)**

**Advantages:**
- ✅ Latest X.AI technology
- ✅ Good performance

**Costs:**
- Requires X.AI credits purchase
- Pricing varies by usage

**Setup:**
1. Visit https://console.x.ai
2. Create account and purchase credits
3. Generate API key (starts with `xai-`)

**Configuration (.env):**
```env
# AI Provider Selection
AI_PROVIDER=grok

# Grok Configuration
GROK_API_KEY=xai_your_grok_api_key_here
GROK_MODEL=grok-beta
```

---

### **Step 1: Choose and Configure Provider**

Add your chosen provider's configuration to `.env` file (see options above).

### **Step 2: Install Dependencies**

```bash
cd backend
npm install pdf-parse
```

### **Step 3: Restart Server**

```bash
npm run dev
```

### **Step 4: Verify Setup**

1. Go to Admin Dashboard → AI QR tab
2. You should see the chat interface
3. Try asking: "What is CloudLiteracy?"
4. If you get a response, setup is complete!

---

## 📚 **Building the Knowledge Base**

### **Automatic Project Indexing**

The AI automatically indexes:

**✅ Included Files:**
- `.js`, `.jsx`, `.ts`, `.tsx` - JavaScript/TypeScript code
- `.json` - Configuration and package files
- `.md`, `.txt` - Documentation
- `.env.example` - Environment configuration examples
- `.yml`, `.yaml` - CI/CD and config files

**❌ Excluded Directories:**
- `node_modules/` - Dependencies
- `.git/` - Version control
- `dist/`, `build/` - Build outputs
- `uploads/` - User uploads
- `.vscode/`, `.idea/` - IDE configs

**When Indexing Happens:**
- Every time you click "Refresh Knowledge"
- Scans entire project directory
- Reads all relevant files
- Combines with uploaded PDFs

### **What the AI Knows About Your Code**

The AI can answer questions about:

**Backend:**
- ✅ Models (User, Module, Payment, etc.)
- ✅ Controllers (auth, payment, admin, etc.)
- ✅ Routes and API endpoints
- ✅ Middleware (auth, access control)
- ✅ Services (email, socket, payment gateways)
- ✅ Database schemas and relationships

**Frontend:**
- ✅ React components
- ✅ Pages and routing
- ✅ Context providers
- ✅ API service calls
- ✅ Styling and UI structure

**Configuration:**
- ✅ Environment variables
- ✅ Package dependencies
- ✅ Server setup
- ✅ Database connection

**Documentation:**
- ✅ README files
- ✅ Setup guides
- ✅ Integration documentation
- ✅ API specifications

### **Uploading Additional PDFs**

While the AI auto-indexes all project files, you can upload PDFs for:
- ✅ External API documentation
- ✅ Business requirements
- ✅ Architecture diagrams (as PDF)
- ✅ Third-party integration guides
- ✅ Compliance documentation

**How to Upload:**
1. Go to **AI QR** → **Knowledge Base** tab
2. Click **"📄 Upload PDF"**
3. Select PDF file (max 50MB)
4. Wait for automatic indexing
5. Click **"Refresh Knowledge"** to activate

---

## 🔄 **Refreshing Knowledge Base**

### **Why Manual Refresh?**

Manual refresh ensures:
- ✅ **Governance**: Super admin controls what AI knows
- ✅ **Transparency**: Clear audit trail of knowledge updates
- ✅ **Accountability**: Documented who updated knowledge and when
- ✅ **Quality Control**: Review documents before activation

### **When to Refresh?**

Refresh knowledge base when:
- ✅ New code committed to repository
- ✅ Documentation files updated
- ✅ New PDFs uploaded
- ✅ PDFs deleted
- ✅ Configuration files changed
- ✅ Want AI to see latest codebase

### **How to Refresh**

1. Go to **Knowledge Base** tab
2. Review uploaded PDFs (if any)
3. Click **"🔄 Refresh Knowledge"**
4. Confirm the action
5. Wait for completion (usually 2-10 seconds)

**What Happens During Refresh:**
1. System scans entire project directory
2. Reads all code files, configs, and docs
3. Loads all indexed PDF documents
4. Combines everything into knowledge base
5. Updates AI's active knowledge
6. Records refresh timestamp and admin

**Refresh Results Show:**
- Project Files: Number of code/doc files indexed
- Uploaded PDFs: Number of PDF documents
- Total Documents: Combined count
- Total Size: Combined text size
- Duration: Time taken to refresh

---

## 💬 **Using the Chat Interface**

### **Voice Features**

#### **Voice Input (Speech-to-Text)**
1. Click the 🎤 microphone button in the input area
2. Allow browser microphone access (first time only)
3. Speak your question clearly
4. Button pulses while listening
5. Click again to stop recording
6. Text appears in input field automatically

**Supported Browsers:**
- ✅ Chrome/Edge (best support)
- ✅ Safari (good support)
- ⚠️ Firefox (limited support)

#### **Voice Output (Text-to-Speech)**

**Per-Message Playback:**
1. Click 🔊 speaker button on any AI message
2. Voice reads the message aloud
3. Button changes color while speaking
4. Click again to stop playback

**Auto-Read Mode:**
1. Toggle "Auto-read responses" switch in header
2. All new AI responses automatically spoken
3. Useful for hands-free operation

**Voice Settings:**
1. Click ⚙️ settings icon next to auto-read toggle
2. Adjust speech speed (0.5x - 2x)
3. Adjust pitch (0.5x - 2x)
4. Select language from 13 options:
   - English (US, UK, AU, IN)
   - Spanish, French, German, Italian, Portuguese
   - Chinese, Japanese, Korean
   - Arabic, Hindi, Russian

**Voice Features:**
- ✅ FREE - Uses browser's Web Speech API
- ✅ No external API costs
- ✅ Works offline (after initial load)
- ✅ Natural-sounding voices
- ✅ Customizable speed and pitch

### **Asking Questions**

**Code-Related Questions:**
- "Show me the User model schema"
- "What fields are in the Payment model?"
- "How is JWT authentication implemented?"
- "What routes are available in the admin API?"
- "Explain the quiz submission flow"
- "What React components are used in the dashboard?"
- "How does the progress tracking work?"
- "Show me the socket.io implementation"

**Architecture Questions:**
- "How does the payment system work?"
- "What's the database structure?"
- "Explain the authentication flow"
- "How are modules unlocked?"
- "What's the CSR access code system?"

**Configuration Questions:**
- "How to configure MTN Mobile Money?"
- "What environment variables are needed?"
- "What packages are installed?"
- "How to set up the database?"

**Implementation Questions:**
- "How is the admin dashboard structured?"
- "What middleware is used for authentication?"
- "How are files uploaded?"
- "Explain the voucher encryption"

**Bad Questions (Out of Scope):**
- "What's the weather today?"
- "Tell me a joke"
- "How to cook pasta?"
- "What is Python?" (general programming)
- "Who won the election?"

### **Out of Scope Response**

If you ask something outside the platform scope, AI will respond:

```
Sorry buddy! I can't answer that question right now! It's out of my scope.
```

This ensures AI stays focused on platform-specific assistance.

### **Chat Features**

**Typing Indicator:**
- Shows when AI is generating response
- Animated dots indicate processing

**Message Status:**
- ✓ - Sent
- ✓✓ - Delivered
- ✓✓ (green) - Read

**Clear Chat:**
- Click "🗑️ Clear Chat" to delete conversation history
- Useful for starting fresh or removing sensitive discussions

---

## 📊 **Knowledge Base Statistics**

### **Dashboard Metrics**

**Project Files:**
- Shows "Auto-Indexed" status
- All code and documentation files
- Automatically updated on refresh

**Uploaded PDFs:**
- Number of PDF documents in active knowledge
- Only counts PDFs included in last refresh

**Total Documents:**
- Combined count of project files + PDFs
- Shows complete knowledge base size

**Indexed PDFs:**
- PDFs successfully processed and ready

**Pending PDFs:**
- PDFs being processed or awaiting indexing

**Last Refreshed:**
- Timestamp of last knowledge base update
- Shows which super admin performed the refresh

**Needs Refresh Warning:**
- Appears when new PDFs are uploaded
- Indicates knowledge base should be updated

---

## 🔧 **Document Management**

### **Understanding the System**

**Auto-Indexed Files (No Management Needed):**
- All project code files
- Configuration files
- Documentation files
- Automatically included on every refresh
- No upload/download/delete needed

**Uploaded PDFs (Manual Management):**
- Additional documentation you upload
- Can be downloaded, deleted
- Requires manual refresh to activate

### **Download PDFs**

1. Go to **Knowledge Base** tab
2. Find PDF in table
3. Click **⬇️** download button
4. File downloads to your computer

**Use Cases:**
- Backup documentation
- Share with team members
- Review content before refresh

### **Delete PDFs**

1. Go to **Knowledge Base** tab
2. Find PDF in table
3. Click **🗑️** delete button
4. Confirm deletion
5. **Important**: Click "Refresh Knowledge" to update AI

**Warning:** Deletion is permanent! PDF is removed from:
- Database
- File system
- AI knowledge (after refresh)

---

## 🔒 **Security & Privacy**

### **Data Protection**

**What is Stored:**
- ✅ Uploaded PDF files (encrypted at rest)
- ✅ Extracted text content
- ✅ Chat conversation history
- ✅ Knowledge base versions
- ✅ Refresh audit logs

**What is NOT Stored:**
- ❌ OpenAI API key (only in environment variables)
- ❌ Raw API responses
- ❌ User passwords or sensitive credentials

### **API Key Security**

**Best Practices:**
- ✅ Store API key in `.env` file only
- ✅ Never commit `.env` to version control
- ✅ Use different keys for dev/staging/production
- ✅ Rotate keys periodically (every 90 days)
- ✅ Monitor API usage on OpenAI dashboard

**If Key is Compromised:**
1. Immediately revoke key on OpenAI dashboard
2. Generate new key
3. Update `.env` file
4. Restart server
5. Test AI QR functionality

### **Access Logs**

All AI QR interactions are logged:
- User ID and name
- Question asked
- Response generated
- Timestamp
- Knowledge base version used

**View Logs:**
- Check server console for real-time logs
- Logs include color-coded severity levels
- Integrate with logging service (Winston, Bunyan) for production

---

## 💰 **Cost Management**

### **Groq AI (FREE)**
- ✅ No costs - completely free
- ✅ No credit card required
- ✅ Generous rate limits
- ✅ Best option for most users

### **OpenAI Pricing (as of 2024)**

**GPT-4 Turbo:**
- Input: $0.01 per 1K tokens
- Output: $0.03 per 1K tokens

**GPT-3.5 Turbo:**
- Input: $0.0005 per 1K tokens
- Output: $0.0015 per 1K tokens

**Typical Costs:**
- Average question: 500-1000 tokens
- Average response: 300-800 tokens
- Cost per interaction: $0.01 - $0.05 (GPT-4)

### **Cost Optimization**

**Best Strategy:**
1. **Use Groq AI (FREE)** - No costs, excellent performance
2. Switch to OpenAI only if you need GPT-4 specific features
3. Monitor usage on provider dashboard

**If Using Paid Providers:**
1. Use GPT-3.5 Turbo for simple questions
2. Keep knowledge base concise (remove redundant docs)
3. Clear chat history regularly
4. Set usage limits on OpenAI dashboard
5. Monitor token usage in logs

**Set Budget Alerts:**
1. Go to OpenAI dashboard
2. Settings → Billing → Usage limits
3. Set monthly budget cap
4. Enable email notifications

---

## 🐛 **Troubleshooting**

### **Common Issues**

#### **1. "AI Provider API key not configured"**

**Solution:**
- Check `.env` file has correct provider configuration
- For Groq: `GROQ_API_KEY=gsk-...`
- For OpenAI: `OPENAI_API_KEY=sk-...`
- For Grok: `GROK_API_KEY=xai-...`
- Ensure `AI_PROVIDER` matches your configured provider
- Restart backend server
- Verify key is valid on provider dashboard

#### **2. "Failed to generate AI response"**

**Possible Causes:**
- Invalid API key
- Rate limit exceeded
- AI provider service down
- Network connectivity issues
- Knowledge base too large (Groq has smaller context limits)

**Solution:**
- Check provider status page
- Verify API key is active
- Check rate limits on provider dashboard
- If using Groq with large knowledge base, try OpenAI
- Review server logs for detailed error

#### **3. "Document indexing failed"**

**Possible Causes:**
- PDF is corrupted
- PDF is password-protected
- PDF contains only images (no text)
- File size exceeds 50MB

**Solution:**
- Ensure PDF has selectable text
- Remove password protection
- Use OCR for image-based PDFs
- Split large PDFs into smaller files

#### **4. "AI gives incorrect answers"**

**Solution:**
- Upload more comprehensive documentation
- Refresh knowledge base
- Verify uploaded documents contain correct information
- Ask more specific questions

#### **5. "Knowledge base not updating"**

**Solution:**
- Click "Refresh Knowledge" button
- Wait for confirmation message
- Check that documents are "Indexed" status
- Review server logs for errors

#### **6. "Voice input not working"**

**Solution:**
- Use Chrome or Edge browser (best support)
- Allow microphone permissions in browser
- Check system microphone is working
- Try refreshing the page
- Check browser console for errors

#### **7. "Voice output not working"**

**Solution:**
- Check system volume is not muted
- Try different browser (Chrome/Edge recommended)
- Check browser console for errors
- Verify text-to-speech is supported in your browser
- Try different voice language in settings

---

## 📈 **Best Practices**

### **Documentation Quality**

**Good Documentation:**
- ✅ Clear, concise language
- ✅ Well-structured with headings
- ✅ Includes examples and code snippets
- ✅ Up-to-date with current platform
- ✅ Covers common questions and scenarios

**Poor Documentation:**
- ❌ Vague or ambiguous descriptions
- ❌ Outdated information
- ❌ Missing critical details
- ❌ Inconsistent formatting
- ❌ Too technical or too simple

### **Knowledge Base Maintenance**

**Weekly:**
- Review chat logs for unanswered questions
- Identify documentation gaps
- Update outdated documents

**Monthly:**
- Audit all uploaded documents
- Remove obsolete documentation
- Add new feature documentation
- Refresh knowledge base

**Quarterly:**
- Comprehensive documentation review
- Reorganize document structure
- Update API key (security best practice)
- Review AI QR usage analytics

### **Question Formulation**

**Effective Questions:**
- Be specific: "How does MTN MoMo payment verification work?"
- Provide context: "In the admin dashboard, what does the CSR Management tab do?"
- Ask one thing at a time: Avoid multi-part questions

**Ineffective Questions:**
- Too vague: "How does it work?"
- Too broad: "Tell me everything about the platform"
- Multiple questions: "How do payments work and what about quizzes and modules?"

---

## 🚀 **Advanced Features**

### **Custom System Prompts**

Modify AI behavior by editing `aiQRService.js`:

```javascript
const systemPrompt = `You are an AI assistant for CloudLiteracy...
[Customize instructions here]
`;
```

### **Token Limit Adjustment**

Increase response length:

```javascript
this.maxTokens = 3000; // Default: 2000
```

### **Temperature Control**

Adjust creativity vs. accuracy:

```javascript
this.temperature = 0.5; // Lower = more focused (0.0 - 1.0)
```

### **Model Selection**

Switch AI providers and models:

```env
# Use Groq (FREE)
AI_PROVIDER=groq
GROQ_API_KEY=gsk_...
GROQ_MODEL=llama-3.3-70b-versatile

# Or use OpenAI (Paid)
AI_PROVIDER=openai
OPENAI_API_KEY=sk_...
OPENAI_MODEL=gpt-4o-mini

# Or use Grok (Paid)
AI_PROVIDER=grok
GROK_API_KEY=xai_...
GROK_MODEL=grok-beta
```

---

## 📞 **Support**

### **Getting Help**

**Technical Issues:**
- Check server logs: `backend/` console output
- Review OpenAI dashboard for API errors
- Consult this guide's troubleshooting section

**Feature Requests:**
- Document desired functionality
- Discuss with development team
- Consider cost implications

**Documentation Updates:**
- Keep this guide updated with platform changes
- Share knowledge with other super admins
- Maintain version history

---

## 📝 **Changelog**

**Version 2.0.0** (January 2025)
- Multi-provider AI support (Groq, OpenAI, Grok)
- FREE Groq AI integration
- Real-time streaming responses
- Voice input with speech-to-text
- Voice output with text-to-speech
- Auto-read toggle for AI responses
- Voice settings (speed, pitch, 13 languages)
- Improved knowledge base handling
- Better error messages

**Version 1.0.0** (January 2024)
- Initial release
- Super admin only access
- PDF document upload and indexing
- Manual knowledge base refresh
- Real-time chat interface
- Scope-restricted responses
- Document management (upload/download/delete)
- Knowledge base statistics
- Comprehensive logging

---

## 🎓 **Quick Start Checklist**

- [ ] Choose AI provider (Groq recommended - FREE)
- [ ] Get API key from provider
- [ ] Add key and provider to `.env` file
- [ ] Install `pdf-parse` package
- [ ] Restart backend server
- [ ] Access AI QR tab in Admin Dashboard
- [ ] Test voice input (🎤 microphone button)
- [ ] Test voice output (🔊 speaker button)
- [ ] Configure voice settings (speed, pitch, language)
- [ ] Upload platform documentation PDFs
- [ ] Click "Refresh Knowledge"
- [ ] Test with sample question
- [ ] Review knowledge base statistics
- [ ] If using paid provider, set up budget alerts
- [ ] Document your knowledge base structure

---

**Last Updated**: January 2025  
**Version**: 2.0.0  
**Maintained By**: CloudLiteracy Development Team  
**Access Level**: Super Admin Only
