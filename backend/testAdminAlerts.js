require('dotenv').config();
const { sendAdminAlertEmail } = require('./services/emailService');

async function testAdminAlerts() {
  const adminEmails = ['cloud14core@gmail.com'];

  console.log('Testing Admin Alert Emails...\n');

  // Test 1: New Registration Alert
  console.log('1. Testing New Registration Alert...');
  const result1 = await sendAdminAlertEmail(adminEmails, 'new_registration', {
    userName: 'John Doe',
    userEmail: 'john.doe@example.com',
    country: 'Cameroon'
  });
  console.log(result1.success ? '✅ New Registration alert sent\n' : '❌ Failed\n');

  // Test 2: New Payment Alert
  console.log('2. Testing New Payment Alert...');
  const result2 = await sendAdminAlertEmail(adminEmails, 'new_payment', {
    userName: 'Jane Smith',
    userEmail: 'jane.smith@example.com',
    moduleName: 'Module 1: Introduction to Pre-DevOps',
    amount: 25.00,
    paymentMethod: 'Stripe (Visa/Mastercard)'
  });
  console.log(result2.success ? '✅ New Payment alert sent\n' : '❌ Failed\n');

  // Test 3: Quiz Passed Alert
  console.log('3. Testing Quiz Passed Alert...');
  const result3 = await sendAdminAlertEmail(adminEmails, 'quiz_completed', {
    userName: 'Mike Johnson',
    userEmail: 'mike.johnson@example.com',
    moduleName: 'Module 2: Linux Fundamentals',
    score: 92,
    passed: true,
    correctCount: 18,
    totalQuestions: 20
  });
  console.log(result3.success ? '✅ Quiz Passed alert sent\n' : '❌ Failed\n');

  console.log('All admin alert emails sent to: cloud14core@gmail.com');
}

testAdminAlerts();
