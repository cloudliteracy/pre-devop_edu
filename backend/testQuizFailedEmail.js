require('dotenv').config();
const { sendQuizResultsEmail } = require('./services/emailService');

async function testQuizResultsEmail() {
  console.log('Testing Quiz Results Email - FAILED Scenario...\n');

  const result = await sendQuizResultsEmail(
    'cloud14core@gmail.com',
    'Test User',
    'Module 1: Introduction to Pre-DevOps',
    55,
    false,
    11,
    20,
    70,
    null
  );

  if (result.success) {
    console.log('✅ Quiz results email (FAILED) sent successfully!');
    console.log('Check your inbox at: cloud14core@gmail.com');
  } else {
    console.log('❌ Failed to send email:', result.error);
  }
}

testQuizResultsEmail();
