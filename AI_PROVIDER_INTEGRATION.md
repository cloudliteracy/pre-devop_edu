# AI Provider Integration Guide

## Overview

The CloudLiteracy AI QR Assistant now supports **multiple AI providers**:
- ✅ **OpenAI** (GPT-4o, GPT-4o-mini, GPT-3.5-turbo)
- ✅ **Grok AI** (Grok-beta, Grok-1, Grok-2)

Switch between providers easily by changing one environment variable!

---

## Configuration

### 1. Environment Variables (`.env`)

```env
# ============================================
# AI PROVIDER SELECTION
# ============================================
AI_PROVIDER=openai  # Options: openai, grok, or leave blank to disable

# ============================================
# OPENAI CONFIGURATION
# ============================================
OPENAI_API_KEY=sk-proj-your_openai_key_here
OPENAI_MODEL=gpt-4o-mini
OPENAI_API_URL=https://api.openai.com/v1

# ============================================
# GROK AI CONFIGURATION
# ============================================
GROK_API_KEY=xai-your_grok_key_here
GROK_MODEL=grok-beta
GROK_API_URL=https://api.x.ai/v1
```

### 2. Getting API Keys

**OpenAI:**
1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-proj-...`)

**Grok AI:**
1. Go to https://console.x.ai or https://x.ai/api
2. Sign up with your X (Twitter) account
3. Create a new API key
4. Copy the key (starts with `xai-...`)

---

## Usage Examples

### Switch to OpenAI
```env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-proj-abc123...
OPENAI_MODEL=gpt-4o-mini
```

### Switch to Grok AI
```env
AI_PROVIDER=grok
GROK_API_KEY=xai-xyz789...
GROK_MODEL=grok-beta
```

### Disable AI Features
```env
AI_PROVIDER=
# or simply remove the AI_PROVIDER line
```

---

## Available Models

### OpenAI Models
| Model | Speed | Cost | Best For |
|-------|-------|------|----------|
| `gpt-4o-mini` | ⚡⚡⚡ Fast | 💰 Low | **Recommended** - Best balance |
| `gpt-4o` | ⚡⚡ Medium | 💰💰💰 High | Complex queries |
| `gpt-4-turbo` | ⚡⚡ Medium | 💰💰 Medium | Good balance |
| `gpt-3.5-turbo` | ⚡⚡⚡ Fastest | 💰 Lowest | Simple queries |

### Grok AI Models
| Model | Speed | Cost | Best For |
|-------|-------|------|----------|
| `grok-beta` | ⚡⚡⚡ Fast | 💰 Low | **Recommended** - Latest features |
| `grok-1` | ⚡⚡ Medium | 💰💰 Medium | Stable version |
| `grok-2` | ⚡⚡ Medium | 💰💰 Medium | Most advanced (if available) |

---

## Features

### ✅ What Works with Both Providers

1. **Platform Knowledge Base**
   - Complete codebase indexing
   - Documentation scanning
   - PDF document integration
   - Real-time knowledge updates

2. **Smart Responses**
   - Platform-specific questions only
   - Code references with file paths
   - Step-by-step guidance
   - Out-of-scope detection

3. **Rate Limiting**
   - 3-second cooldown between requests
   - Prevents API abuse
   - Cost optimization

4. **Error Handling**
   - Invalid API key detection
   - Rate limit warnings
   - Service error recovery

### 📊 Provider Information in Stats

The knowledge base stats now include AI provider info:
```json
{
  "aiProvider": {
    "provider": "openai",
    "providerName": "OpenAI",
    "model": "gpt-4o-mini",
    "configured": true
  }
}
```

---

## API Compatibility

Both OpenAI and Grok AI use the **same API format** (OpenAI-compatible):

```javascript
POST /v1/chat/completions
{
  "model": "gpt-4o-mini",  // or "grok-beta"
  "messages": [...],
  "max_tokens": 1500,
  "temperature": 0.7
}
```

This means **zero code changes** needed when switching providers!

---

## Cost Comparison

### OpenAI Pricing (Approximate)
- **gpt-4o-mini**: $0.15/1M input tokens, $0.60/1M output tokens
- **gpt-4o**: $5/1M input tokens, $15/1M output tokens
- **gpt-3.5-turbo**: $0.50/1M input tokens, $1.50/1M output tokens

### Grok AI Pricing
- Check https://x.ai/api for current pricing
- Generally competitive with OpenAI
- May offer free tier for X Premium subscribers

---

## Testing

### 1. Test OpenAI
```bash
# In .env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-proj-your_key

# Restart backend
npm run dev

# Test in AI QR chat
"How does the payment system work?"
```

### 2. Test Grok AI
```bash
# In .env
AI_PROVIDER=grok
GROK_API_KEY=xai-your_key

# Restart backend
npm run dev

# Test in AI QR chat
"Show me the User model schema"
```

### 3. Check Logs
Look for these log messages:
```
[AI_QR] [INFO] Calling OpenAI API { model: 'gpt-4o-mini' }
[AI_QR] [SUCCESS] AI response generated { provider: 'OpenAI', ... }
```

---

## Troubleshooting

### Error: "Invalid API key"
- ✅ Check your API key is correct
- ✅ Ensure no extra spaces in `.env`
- ✅ Verify key starts with `sk-proj-` (OpenAI) or `xai-` (Grok)

### Error: "Rate limit exceeded"
- ✅ Wait a few minutes
- ✅ Upgrade your API plan
- ✅ Switch to alternative provider

### Error: "Service error"
- ✅ Check provider status page
- ✅ Verify API URL is correct
- ✅ Try alternative provider

### AI not responding
- ✅ Check `AI_PROVIDER` is set correctly
- ✅ Verify API key is configured
- ✅ Check backend logs for errors
- ✅ Restart backend server

---

## Best Practices

1. **Configure Both Providers**
   - Keep both API keys in `.env`
   - Switch easily when needed
   - Redundancy if one provider is down

2. **Choose Right Model**
   - Use `gpt-4o-mini` or `grok-beta` for most queries
   - Reserve expensive models for complex questions
   - Monitor token usage

3. **Monitor Costs**
   - Check API usage dashboards regularly
   - Set spending limits in provider console
   - Use cheaper provider for high-volume usage

4. **Security**
   - Never commit API keys to git
   - Use `.env` file (already in `.gitignore`)
   - Rotate keys periodically

---

## Implementation Details

### Service Architecture

```
aiQRService.js
├── Constructor
│   ├── AI_PROVIDER selection
│   ├── OpenAI configuration
│   └── Grok AI configuration
├── getProviderConfig()
│   └── Returns active provider details
├── validateConfiguration()
│   └── Checks API key for active provider
└── generateResponse()
    ├── Validates configuration
    ├── Loads knowledge base
    ├── Calls active provider API
    └── Returns response with provider info
```

### Files Modified

1. **`backend/.env.example`**
   - Added `AI_PROVIDER` selector
   - Added Grok AI configuration section
   - Enhanced OpenAI documentation

2. **`backend/services/aiQRService.js`**
   - Multi-provider constructor
   - `getProviderConfig()` method
   - Updated `validateConfiguration()`
   - Updated `generateResponse()`
   - Enhanced `getKnowledgeBaseStats()`

---

## Future Enhancements

Potential additions:
- [ ] Automatic fallback (if OpenAI fails, try Grok)
- [ ] Cost tracking per provider
- [ ] Response time comparison
- [ ] A/B testing between providers
- [ ] Claude AI integration
- [ ] Gemini AI integration

---

## Support

For issues or questions:
1. Check backend logs: `console.log` messages with `[AI_QR]` prefix
2. Verify `.env` configuration
3. Test API keys directly in provider console
4. Check provider status pages

---

**Last Updated**: January 2025
**Version**: 2.0 (Multi-Provider Support)
