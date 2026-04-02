require('dotenv').config();
const { sendModuleCompletionEmail } = require('./services/emailService');

async function testModuleCompletionEmail() {
  console.log('Testing Module Completion Email...\n');

  const result = await sendModuleCompletionEmail(
    'cloud14core@gmail.com',
    'Test User',
    'Module 1: Introduction to Pre-DevOps',
    100,
    '507f1f77bcf86cd799439011'
  );

  if (result.success) {
    console.log('✅ Module completion email sent successfully!');
    console.log('Check your inbox at: cloud14core@gmail.com');
  } else {
    console.log('❌ Failed to send email:', result.error);
  }
}

testModuleCompletionEmail();
