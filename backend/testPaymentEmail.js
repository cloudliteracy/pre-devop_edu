require('dotenv').config();
const { sendPaymentConfirmationEmail } = require('./services/emailService');

// Test payment confirmation email
const testPaymentEmail = async () => {
  console.log('Testing Payment Confirmation Email...');
  console.log('---');

  try {
    const result = await sendPaymentConfirmationEmail(
      'cloud14core@gmail.com',  // recipient email
      'Test User',               // user name
      'Module 1: Introduction to DevOps',  // module name
      25.00,                     // amount
      'Stripe (Visa/Mastercard)' // payment method
    );
    
    if (result.success) {
      console.log('✅ SUCCESS! Payment confirmation email sent!');
      console.log('Check your inbox at cloud14core@gmail.com');
    } else {
      console.log('❌ FAILED! Email could not be sent.');
      console.log('Error:', result.error);
    }
  } catch (error) {
    console.log('❌ ERROR:', error.message);
  }
};

testPaymentEmail();
