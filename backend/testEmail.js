require('dotenv').config();
const { sendWelcomeEmail } = require('./services/emailService');

// Test email sending
const testEmail = async () => {
  console.log('Testing email configuration...');
  console.log('EMAIL_SERVICE:', process.env.EMAIL_SERVICE);
  console.log('EMAIL_USER:', process.env.EMAIL_USER);
  console.log('EMAIL_FROM:', process.env.EMAIL_FROM);
  console.log('---');

  try {
    const result = await sendWelcomeEmail('cloud14core@gmail.com', 'Test User');
    
    if (result.success) {
      console.log('✅ SUCCESS! Welcome email sent successfully!');
      console.log('Check your inbox at cloud14core@gmail.com');
    } else {
      console.log('❌ FAILED! Email could not be sent.');
      console.log('Error:', result.error);
    }
  } catch (error) {
    console.log('❌ ERROR:', error.message);
  }
};

testEmail();
