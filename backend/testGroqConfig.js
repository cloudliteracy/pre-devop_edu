require('dotenv').config();
const https = require('https');

console.log('=== Groq AI Configuration Test ===\n');

// Check environment variables
console.log('1. Environment Variables:');
console.log(`   AI_PROVIDER: ${process.env.AI_PROVIDER}`);
console.log(`   GROQ_API_KEY: ${process.env.GROQ_API_KEY ? process.env.GROQ_API_KEY.substring(0, 10) + '...' : 'NOT SET'}`);
console.log(`   GROQ_MODEL: ${process.env.GROQ_MODEL}`);
console.log(`   GROQ_API_URL: ${process.env.GROQ_API_URL}\n`);

if (!process.env.GROQ_API_KEY) {
  console.error('❌ GROQ_API_KEY is not set in .env file');
  process.exit(1);
}

if (!process.env.GROQ_API_KEY.startsWith('gsk_')) {
  console.warn('⚠️  Warning: Groq API keys typically start with "gsk_"\n');
}

// Test API connection
console.log('2. Testing Groq API Connection...\n');

const testPayload = JSON.stringify({
  model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
  messages: [
    { role: 'system', content: 'You are a helpful assistant.' },
    { role: 'user', content: 'Say "Hello from Groq!"' }
  ],
  temperature: 0.7,
  max_tokens: 50
});

const options = {
  hostname: 'api.groq.com',
  path: '/openai/v1/chat/completions',
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(testPayload)
  }
};

const req = https.request(options, (res) => {
  let data = '';

  console.log(`   Status Code: ${res.statusCode}`);
  console.log(`   Status Message: ${res.statusMessage}\n`);

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    if (res.statusCode === 200) {
      try {
        const response = JSON.parse(data);
        console.log('✅ SUCCESS! Groq API is working correctly.\n');
        console.log('   Response:', response.choices[0].message.content);
        console.log(`   Model: ${response.model}`);
        console.log(`   Tokens Used: ${response.usage.total_tokens}\n`);
      } catch (e) {
        console.error('❌ Failed to parse response:', e.message);
        console.log('   Raw response:', data);
      }
    } else {
      console.error(`❌ API Error (${res.statusCode}):\n`);
      try {
        const error = JSON.parse(data);
        console.error('   Error:', JSON.stringify(error, null, 2));
        
        if (res.statusCode === 401) {
          console.log('\n💡 Fix: Check your GROQ_API_KEY in .env file');
        } else if (res.statusCode === 404) {
          console.log('\n💡 Fix: Check GROQ_MODEL name. Try: llama-3.3-70b-versatile');
        } else if (res.statusCode === 429) {
          console.log('\n💡 Fix: Rate limit exceeded. Wait a moment and try again.');
        }
      } catch (e) {
        console.error('   Raw error:', data);
      }
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Connection Error:', error.message);
  console.log('\n💡 Check your internet connection and firewall settings.');
});

req.write(testPayload);
req.end();
