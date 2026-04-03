# Streaming AI - Troubleshooting Guide

## Issue: Blinking Cursor But No Text Appears

### What to Check:

## 1. Check Backend Logs

**Look for these log messages in your backend console:**

```
[STREAMING] Request received: { userId: '...', message: 'How...' }
[STREAMING] Sending start event
[STREAMING] Calling AI service...
[AI_QR] [INFO] Calling OpenAI API (STREAMING) { model: 'gpt-4o-mini' }
[STREAMING] Chunk 1: The
[STREAMING] Chunk 2:  payment
[STREAMING] Chunk 3:  system
...
[STREAMING] AI response complete: { length: 500, chunks: 50 }
[STREAMING] Sending done event
[STREAMING] Response ended successfully
```

**If you DON'T see these logs:**
- Backend isn't receiving the request
- Check if AI_PROVIDER is set in `.env`
- Check if API key is configured

## 2. Check Frontend Console

**Open browser DevTools (F12) and look for:**

```
[FRONTEND] Starting streaming request...
[FRONTEND] Response received, starting to read stream...
[FRONTEND] Raw chunk received: data: {"type":"start"...
[FRONTEND] Parsed data: start
[FRONTEND] Stream started
[FRONTEND] Parsed data: chunk The
[FRONTEND] Chunk 1: The
[FRONTEND] Chunk 2:  payment
...
[FRONTEND] Stream complete, total chunks: 50
```

**If you DON'T see chunks:**
- Streaming isn't working
- Check network tab for errors
- Check if response is being received

## 3. Check Environment Variables

**In `backend/.env`:**

```bash
# Must be set
AI_PROVIDER=openai

# Must have valid key
OPENAI_API_KEY=sk-proj-your_actual_key_here
OPENAI_MODEL=gpt-4o-mini
```

**Test your API key:**
```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

If this fails, your API key is invalid.

## 4. Common Issues & Fixes

### Issue: "Invalid API key"

**Fix:**
1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Copy it to `.env` file
4. Restart backend: `npm run dev`

### Issue: "Rate limit exceeded"

**Fix:**
- Wait 1-2 minutes
- Check your OpenAI usage at https://platform.openai.com/usage
- Upgrade your OpenAI plan if needed

### Issue: Backend logs show chunks but frontend doesn't

**Fix:**
This is a CORS or streaming issue.

**Add to `backend/server.js`:**
```javascript
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  next();
});
```

### Issue: Chunks arrive but UI doesn't update

**Fix:**
Check the `aiMessageIndex` in frontend code.

**Debug:**
```javascript
console.log('Messages length:', messages.length);
console.log('AI message index:', aiMessageIndex);
console.log('Updating message at index:', aiMessageIndex);
```

The index should match the AI message position in the array.

## 5. Test Non-Streaming First

**Temporarily switch to non-streaming to verify AI works:**

**In `AIQR.js`, change:**
```javascript
// From:
const response = await fetch('/api/ai-qr/chat/send-stream', ...);

// To:
const { data } = await axios.post('/api/ai-qr/chat/send', 
  { message: currentMessage },
  { headers: { Authorization: `Bearer ${token}` } }
);

// Then add response to messages
const aiMessage = {
  role: 'assistant',
  content: data.message,
  timestamp: data.timestamp,
  isOutOfScope: data.isOutOfScope,
  deliveryStatus: 'delivered'
};
setMessages(prev => [...prev, aiMessage]);
```

If this works, the issue is with streaming specifically.

## 6. Check Network Tab

**In browser DevTools → Network tab:**

1. Send a message
2. Look for request to `/chat/send-stream`
3. Click on it
4. Check:
   - **Status:** Should be 200
   - **Type:** Should be `text/event-stream`
   - **Response:** Should show streaming data

**If status is 401:**
- Token is invalid or expired
- Re-login

**If status is 500:**
- Backend error
- Check backend console for error details

## 7. Restart Everything

Sometimes a clean restart fixes issues:

```bash
# Stop backend (Ctrl+C)
# Stop frontend (Ctrl+C)

# Clear node_modules (optional)
cd backend
rm -rf node_modules
npm install

cd ../frontend
rm -rf node_modules
npm install

# Restart
cd backend
npm run dev

# In another terminal
cd frontend
npm start
```

## 8. Check AI Provider Status

**OpenAI Status:**
- https://status.openai.com/

**Grok AI Status:**
- https://status.x.ai/ (if available)

If the provider is down, streaming won't work.

## 9. Enable Detailed Logging

**Already added in the code!**

Just check:
- Backend console for `[STREAMING]` logs
- Frontend console for `[FRONTEND]` logs

These will tell you exactly where the issue is.

## 10. Test with cURL

**Test streaming directly:**

```bash
curl -N -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message":"test"}' \
  http://localhost:5000/api/ai-qr/chat/send-stream
```

You should see:
```
data: {"type":"start","message":"Generating response..."}

data: {"type":"chunk","content":"The"}

data: {"type":"chunk","content":" test"}

...

data: {"type":"done","message":"..."}
```

If this doesn't work, the backend streaming is broken.

## Quick Checklist

- [ ] Backend is running (`npm run dev`)
- [ ] Frontend is running (`npm start`)
- [ ] `.env` file exists in backend folder
- [ ] `AI_PROVIDER=openai` is set
- [ ] `OPENAI_API_KEY` is set and valid
- [ ] You're logged in as super admin
- [ ] Browser console shows no errors
- [ ] Backend console shows `[STREAMING]` logs
- [ ] Network tab shows 200 response
- [ ] OpenAI status page shows no issues

## Still Not Working?

**Share these logs:**

1. **Backend console output** (last 50 lines)
2. **Frontend console output** (all `[FRONTEND]` logs)
3. **Network tab screenshot** (the `/chat/send-stream` request)
4. **Your `.env` configuration** (hide the actual API key!)

This will help diagnose the exact issue.

---

**Most Common Fix:**

90% of streaming issues are due to:
1. Invalid/missing API key
2. Wrong AI_PROVIDER setting
3. Backend not restarted after `.env` changes

**Try this first:**
```bash
# In backend/.env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-proj-YOUR_ACTUAL_KEY

# Restart backend
cd backend
npm run dev
```

Then test again!
