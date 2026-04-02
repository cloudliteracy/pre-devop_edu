require('dotenv').config();
const { sendQuizResultsEmail } = require('./services/emailService');

async function testQuizResultsEmail() {
  console.log('Testing Quiz Results Email - PASSED Scenario...\n');

  const result = await sendQuizResultsEmail(
    'cloud14core@gmail.com',
    'Test User',
    'Module 1: Introduction to Pre-DevOps',
    85,
    true,
    17,
    20,
    70,
    'CL-439011-abc123-1234567890'
  );

  if (result.success) {
    console.log('✅ Quiz results email (PASSED) sent successfully!');
    console.log('Check your inbox at: cloud14core@gmail.com');
  } else {
    console.log('❌ Failed to send email:', result.error);
  }
}

testQuizResultsEmail();
