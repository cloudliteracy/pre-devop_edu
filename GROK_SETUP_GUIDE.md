# Grok AI Setup & Troubleshooting Guide

## Quick Setup for Grok AI

### Step 1: Get Grok API Key

1. Go to **https://console.x.ai** or **https://x.ai**
2. Sign in with your X (Twitter) account
3. Navigate to API Keys section
4. Click "Create API Key"
5. Copy the key (starts with `xai-...`)

### Step 2: Configure `.env`

**In `backend/.env`:**

```env
# Set provider to grok
AI_PROVIDER=grok

# Add your Grok API key
GROK_API_KEY=xai-your_actual_key_here
GROK_MODEL=grok-beta
GROK_API_URL=https://api.x.ai/v1/chat/completions
```

### Step 3: Restart Backend

```bash
cd backend
npm run dev
```

**Look for these startup logs:**

```
[AI_QR] Initialized with provider: grok
[AI_QR] Grok API URL: https://api.x.ai/v1/chat/completions
[AI_QR] Grok Model: grok-beta
[AI_QR] Grok API Key: SET
```

If you see `Grok API Key: NOT SET`, your key isn't loaded!

---

## Common Grok Issues

### Issue 1: "Invalid API key"

**Symptoms:**
- Blinking cursor but no response
- Backend logs show: `Invalid Grok AI API key`

**Fixes:**

1. **Check your API key format:**
   - Should start with `xai-`
   - Example: `xai-abc123def456...`

2. **Verify key is active:**
   ```bash
   curl https://api.x.ai/v1/models \
     -H "Authorization: Bearer xai-your_key"
   ```

3. **Check for spaces/newlines:**
   ```env
   # WRONG (has space at end)
   GROK_API_KEY=xai-abc123 

   # CORRECT
   GROK_API_KEY=xai-abc123
   ```

4. **Regenerate key:**
   - Go to https://console.x.ai
   - Delete old key
   - Create new key
   - Update `.env`

### Issue 2: "Model not found"

**Symptoms:**
- Error: `Model 'grok-beta' not found`

**Available Grok Models (as of Jan 2025):**
- `grok-beta` - Latest beta version
- `grok-2-1212` - Grok 2 (December 2024)
- `grok-2-vision-1212` - Grok 2 with vision

**Fix:**

Try different model:
```env
GROK_MODEL=grok-2-1212
```

Or check Grok docs: https://docs.x.ai/api

### Issue 3: "Connection timeout"

**Symptoms:**
- Request hangs for 60 seconds
- Then shows timeout error

**Possible Causes:**
1. Grok API is down
2. Wrong API URL
3. Network/firewall blocking

**Fixes:**

1. **Check Grok status:**
   - Visit https://status.x.ai (if available)
   - Check X.AI Twitter: https://twitter.com/xai

2. **Verify API URL:**
   ```env
   # Correct URL
   GROK_API_URL=https://api.x.ai/v1/chat/completions
   ```

3. **Test with cURL:**
   ```bash
   curl -X POST https://api.x.ai/v1/chat/completions \
     -H "Authorization: Bearer xai-your_key" \
     -H "Content-Type: application/json" \
     -d '{
       "model": "grok-beta",
       "messages": [{"role": "user", "content": "test"}],
       "stream": false
     }'
   ```

   Should return JSON response with AI message.

### Issue 4: "Rate limit exceeded"

**Symptoms:**
- Error: `Grok AI API rate limit exceeded`

**Grok Rate Limits:**
- Free tier: Limited requests per minute
- Paid tier: Higher limits

**Fixes:**

1. **Wait 1-2 minutes** between requests
2. **Check your usage** at https://console.x.ai
3. **Upgrade plan** if needed

### Issue 5: Streaming not working

**Symptoms:**
- Blinking cursor forever
- No text appears
- Backend logs show chunks but frontend doesn't update

**Debug Steps:**

1. **Check backend logs:**
   ```
   [STREAMING] Calling AI service...
   [AI_QR] [INFO] Calling Grok AI API (STREAMING)
   [STREAMING] Chunk 1: The
   [STREAMING] Chunk 2:  answer
   ```

   If you see chunks, backend is working!

2. **Check frontend console:**
   ```
   [FRONTEND] Chunk 1: The
   [FRONTEND] Chunk 2:  answer
   ```

   If you DON'T see chunks, it's a frontend issue.

3. **Test non-streaming first:**
   
   Temporarily switch to non-streaming to verify Grok works:
   
   **In `AIQR.js`:**
   ```javascript
   // Change from:
   const response = await fetch('/api/ai-qr/chat/send-stream', ...);
   
   // To:
   const { data } = await axios.post('/api/ai-qr/chat/send',
     { message: currentMessage },
     { headers: { Authorization: `Bearer ${token}` } }
   );
   ```

   If this works, the issue is streaming-specific.

---

## Grok vs OpenAI Differences

### API Compatibility

Grok AI uses **OpenAI-compatible API format**, so most code works identically!

**Same:**
- Request format
- Response format
- Streaming format
- Error codes

**Different:**
- API endpoint (`api.x.ai` vs `api.openai.com`)
- API key format (`xai-...` vs `sk-proj-...`)
- Model names (`grok-beta` vs `gpt-4o-mini`)
- Rate limits
- Pricing

### When to Use Grok

**Use Grok if:**
- ✅ You have X Premium subscription (may get free/discounted access)
- ✅ You want real-time information (Grok has web access)
- ✅ OpenAI is down or rate-limited
- ✅ You prefer X.AI ecosystem

**Use OpenAI if:**
- ✅ You need proven stability
- ✅ You want more model options
- ✅ You need better documentation
- ✅ You're already familiar with OpenAI

---

## Testing Grok Integration

### Test 1: Verify Configuration

**Run this in backend directory:**

```bash
node -e "
require('dotenv').config();
console.log('AI_PROVIDER:', process.env.AI_PROVIDER);
console.log('GROK_API_KEY:', process.env.GROK_API_KEY ? 'SET' : 'NOT SET');
console.log('GROK_MODEL:', process.env.GROK_MODEL);
console.log('GROK_API_URL:', process.env.GROK_API_URL);
"
```

**Expected output:**
```
AI_PROVIDER: grok
GROK_API_KEY: SET
GROK_MODEL: grok-beta
GROK_API_URL: https://api.x.ai/v1/chat/completions
```

### Test 2: Test API Key

```bash
curl https://api.x.ai/v1/models \
  -H "Authorization: Bearer YOUR_GROK_API_KEY"
```

**Expected:** List of available models

**If fails:** API key is invalid

### Test 3: Test Non-Streaming

```bash
curl -X POST https://api.x.ai/v1/chat/completions \
  -H "Authorization: Bearer YOUR_GROK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "grok-beta",
    "messages": [
      {"role": "user", "content": "Say hello"}
    ],
    "stream": false
  }'
```

**Expected:** JSON with AI response

### Test 4: Test Streaming

```bash
curl -N -X POST https://api.x.ai/v1/chat/completions \
  -H "Authorization: Bearer YOUR_GROK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "grok-beta",
    "messages": [
      {"role": "user", "content": "Count to 5"}
    ],
    "stream": true
  }'
```

**Expected:** Stream of SSE events with chunks

---

## Complete Grok Setup Checklist

- [ ] Have X (Twitter) account
- [ ] Signed up at https://console.x.ai
- [ ] Created API key (starts with `xai-`)
- [ ] Added to `backend/.env`:
  - [ ] `AI_PROVIDER=grok`
  - [ ] `GROK_API_KEY=xai-...`
  - [ ] `GROK_MODEL=grok-beta`
  - [ ] `GROK_API_URL=https://api.x.ai/v1/chat/completions`
- [ ] Restarted backend (`npm run dev`)
- [ ] Checked startup logs show "provider: grok"
- [ ] Tested with cURL (non-streaming)
- [ ] Tested with cURL (streaming)
- [ ] Tested in browser (AI QR chat)

---

## Still Not Working?

### Collect These Logs:

1. **Backend startup logs:**
   ```
   [AI_QR] Initialized with provider: grok
   [AI_QR] Grok API URL: ...
   [AI_QR] Grok Model: ...
   [AI_QR] Grok API Key: SET/NOT SET
   ```

2. **Backend streaming logs:**
   ```
   [STREAMING] Request received
   [STREAMING] Calling AI service...
   [AI_QR] [INFO] Calling Grok AI API (STREAMING)
   [STREAMING] Chunk 1: ...
   ```

3. **Frontend console logs:**
   ```
   [FRONTEND] Starting streaming request...
   [FRONTEND] Chunk 1: ...
   ```

4. **cURL test results:**
   - Non-streaming test output
   - Streaming test output

### Common Solutions:

**90% of Grok issues are:**

1. **Wrong API key** → Regenerate at console.x.ai
2. **Wrong model name** → Use `grok-beta` or `grok-2-1212`
3. **Wrong API URL** → Use `https://api.x.ai/v1/chat/completions`
4. **Didn't restart backend** → Always restart after `.env` changes!

---

## Switch Back to OpenAI

If Grok isn't working, switch back to OpenAI:

```env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-proj-your_key
```

Restart backend and test again.

---

## Resources

- **Grok Console:** https://console.x.ai
- **Grok API Docs:** https://docs.x.ai/api
- **X.AI Website:** https://x.ai
- **X.AI Twitter:** https://twitter.com/xai
- **Support:** Check X.AI documentation or community

---

**Last Updated:** January 2025
