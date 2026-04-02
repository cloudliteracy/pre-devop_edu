const nodemailer = require('nodemailer');

const createTransporter = () => {
  if (process.env.EMAIL_SERVICE === 'gmail') {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });
  }
  
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
    }
  });
};

const sendPasswordResetEmail = async (email, resetUrl, userName) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"CloudLiteracy" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Password Reset Request - CloudLiteracy',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background-color: #000000; color: #ffffff; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; border: 2px solid #FFD700; border-bottom: none; }
            .logo { color: #FFD700; font-size: 32px; font-weight: bold; margin: 0; }
            .content { background-color: #1a1a1a; padding: 40px 30px; border: 2px solid #FFD700; border-top: none; border-bottom: none; }
            .greeting { color: #FFD700; font-size: 20px; margin-bottom: 20px; }
            .message { color: #cccccc; line-height: 1.6; margin-bottom: 30px; }
            .button-container { text-align: center; margin: 30px 0; }
            .reset-button { display: inline-block; background-color: #FFD700; color: #000000; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; }
            .footer { background-color: #0d0d0d; padding: 20px 30px; text-align: center; border: 2px solid #FFD700; border-top: none; border-radius: 0 0 10px 10px; }
            .footer-text { color: #999999; font-size: 12px; margin: 5px 0; }
            .warning { background-color: #2d1a1a; border-left: 4px solid #ff4444; padding: 15px; margin: 20px 0; color: #ff9999; }
            .link-text { color: #FFD700; word-break: break-all; font-size: 12px; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 class="logo">CloudLiteracy</h1>
            </div>
            <div class="content">
              <p class="greeting">Hello ${userName || 'User'},</p>
              <p class="message">
                We received a request to reset your password for your CloudLiteracy account. 
                Click the button below to create a new password:
              </p>
              <div class="button-container">
                <a href="${resetUrl}" class="reset-button">Reset Password</a>
              </div>
              <div class="warning">
                ⚠️ <strong>Important:</strong> This link will expire in 1 hour for security reasons.
              </div>
              <p class="message">
                If the button doesn't work, copy and paste this link into your browser:
              </p>
              <p class="link-text">${resetUrl}</p>
              <p class="message" style="margin-top: 30px;">
                If you didn't request a password reset, please ignore this email or contact support if you have concerns.
              </p>
            </div>
            <div class="footer">
              <p class="footer-text">© ${new Date().getFullYear()} CloudLiteracy - Pre-DevOps Educational Platform</p>
              <p class="footer-text">This is an automated email. Please do not reply.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, error: error.message };
  }
};

const sendWelcomeEmail = async (email, userName) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"CloudLiteracy" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Welcome to CloudLiteracy - Your Pre-DevOps Learning Journey Begins!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background-color: #000000; color: #ffffff; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; border: 2px solid #FFD700; border-bottom: none; }
            .logo { color: #FFD700; font-size: 32px; font-weight: bold; margin: 0; }
            .content { background-color: #1a1a1a; padding: 40px 30px; border: 2px solid #FFD700; border-top: none; border-bottom: none; }
            .greeting { color: #FFD700; font-size: 24px; margin-bottom: 20px; text-align: center; }
            .message { color: #cccccc; line-height: 1.6; margin-bottom: 20px; }
            .button-container { text-align: center; margin: 30px 0; }
            .cta-button { display: inline-block; background-color: #FFD700; color: #000000; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; }
            .features { background-color: #0d0d0d; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .feature-item { color: #FFD700; margin: 10px 0; padding-left: 25px; position: relative; }
            .feature-item:before { content: "✓"; position: absolute; left: 0; font-weight: bold; }
            .footer { background-color: #0d0d0d; padding: 20px 30px; text-align: center; border: 2px solid #FFD700; border-top: none; border-radius: 0 0 10px 10px; }
            .footer-text { color: #999999; font-size: 12px; margin: 5px 0; }
            .highlight { color: #FFD700; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 class="logo">CloudLiteracy</h1>
            </div>
            <div class="content">
              <p class="greeting">🎉 Welcome, ${userName}!</p>
              <p class="message">
                Thank you for joining <span class="highlight">CloudLiteracy</span> - your gateway to mastering Pre-DevOps skills!
              </p>
              <p class="message">
                We're excited to have you on board. Your account has been successfully created, and you're now ready to start your learning journey.
              </p>
              
              <div class="features">
                <p style="color: #FFD700; font-weight: bold; margin-bottom: 15px;">What's waiting for you:</p>
                <div class="feature-item">7 comprehensive Pre-DevOps modules</div>
                <div class="feature-item">Interactive quizzes and assessments</div>
                <div class="feature-item">Video tutorials and PDF resources</div>
                <div class="feature-item">Progress tracking and certificates</div>
                <div class="feature-item">Multi-payment gateway support</div>
              </div>

              <div class="button-container">
                <a href="${process.env.FRONTEND_URL}/modules" class="cta-button">Start Learning Now</a>
              </div>

              <p class="message" style="margin-top: 30px;">
                If you have any questions or need assistance, feel free to reach out to our support team.
              </p>
              
              <p class="message">
                Happy Learning! 🚀
              </p>
            </div>
            <div class="footer">
              <p class="footer-text">© ${new Date().getFullYear()} CloudLiteracy - Pre-DevOps Educational Platform</p>
              <p class="footer-text">This is an automated email. Please do not reply.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Welcome email sending error:', error);
    return { success: false, error: error.message };
  }
};

const sendPaymentConfirmationEmail = async (email, userName, moduleName, amount, paymentMethod, moduleId) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"CloudLiteracy" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
      to: email,
      subject: `Payment Confirmed - ${moduleName} - CloudLiteracy`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background-color: #000000; color: #ffffff; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; border: 2px solid #FFD700; border-bottom: none; }
            .logo { color: #FFD700; font-size: 32px; font-weight: bold; margin: 0; }
            .content { background-color: #1a1a1a; padding: 40px 30px; border: 2px solid #FFD700; border-top: none; border-bottom: none; }
            .greeting { color: #FFD700; font-size: 24px; margin-bottom: 20px; text-align: center; }
            .message { color: #cccccc; line-height: 1.6; margin-bottom: 20px; }
            .success-icon { text-align: center; font-size: 64px; margin: 20px 0; }
            .payment-details { background-color: #0d0d0d; padding: 25px; border-radius: 8px; margin: 25px 0; border: 1px solid #FFD700; }
            .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #333; }
            .detail-row:last-child { border-bottom: none; }
            .detail-label { color: #999999; font-size: 14px; }
            .detail-value { color: #FFD700; font-weight: bold; font-size: 14px; }
            .button-container { text-align: center; margin: 30px 0; }
            .cta-button { display: inline-block; background-color: #FFD700; color: #000000; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; }
            .footer { background-color: #0d0d0d; padding: 20px 30px; text-align: center; border: 2px solid #FFD700; border-top: none; border-radius: 0 0 10px 10px; }
            .footer-text { color: #999999; font-size: 12px; margin: 5px 0; }
            .highlight { color: #FFD700; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 class="logo">CloudLiteracy</h1>
            </div>
            <div class="content">
              <div class="success-icon">✅</div>
              <p class="greeting">Payment Successful!</p>
              <p class="message">
                Hello <span class="highlight">${userName}</span>,
              </p>
              <p class="message">
                Thank you for your purchase! Your payment has been successfully processed, and you now have full access to <span class="highlight">${moduleName}</span>.
              </p>
              
              <div class="payment-details">
                <div class="detail-row">
                  <span class="detail-label">Module:</span>
                  <span class="detail-value">${moduleName}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Amount Paid:</span>
                  <span class="detail-value">$${amount} USD</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Payment Method:</span>
                  <span class="detail-value">${paymentMethod}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Date:</span>
                  <span class="detail-value">${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>

              <p class="message">
                You can now access all the learning materials, videos, PDFs, and quizzes for this module.
              </p>

              <div class="button-container">
                <a href="${process.env.FRONTEND_URL}/module/${moduleId}" class="cta-button">Start Learning Now</a>
              </div>

              <p class="message" style="margin-top: 30px;">
                If you have any questions about your purchase, please don't hesitate to contact our support team.
              </p>
              
              <p class="message">
                Happy Learning! 🚀
              </p>
            </div>
            <div class="footer">
              <p class="footer-text">© ${new Date().getFullYear()} CloudLiteracy - Pre-DevOps Educational Platform</p>
              <p class="footer-text">This is an automated email. Please do not reply.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Payment confirmation email sending error:', error);
    return { success: false, error: error.message };
  }
};

const sendModuleCompletionEmail = async (email, userName, moduleName, completionPercentage, moduleId) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"CloudLiteracy" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
      to: email,
      subject: `🎉 Module Completed - ${moduleName} - CloudLiteracy`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background-color: #000000; color: #ffffff; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; border: 2px solid #FFD700; border-bottom: none; }
            .logo { color: #FFD700; font-size: 32px; font-weight: bold; margin: 0; }
            .content { background-color: #1a1a1a; padding: 40px 30px; border: 2px solid #FFD700; border-top: none; border-bottom: none; }
            .greeting { color: #FFD700; font-size: 24px; margin-bottom: 20px; text-align: center; }
            .message { color: #cccccc; line-height: 1.6; margin-bottom: 20px; }
            .celebration-icon { text-align: center; font-size: 64px; margin: 20px 0; }
            .achievement-box { background-color: #0d0d0d; padding: 25px; border-radius: 8px; margin: 25px 0; border: 1px solid #FFD700; text-align: center; }
            .module-name { color: #FFD700; font-size: 20px; font-weight: bold; margin: 10px 0; }
            .completion-badge { background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%); color: #000000; padding: 15px 30px; border-radius: 50px; font-size: 18px; font-weight: bold; display: inline-block; margin: 15px 0; }
            .stats-row { display: flex; justify-content: space-around; margin: 20px 0; }
            .stat-item { text-align: center; }
            .stat-value { color: #FFD700; font-size: 32px; font-weight: bold; }
            .stat-label { color: #999999; font-size: 12px; margin-top: 5px; }
            .button-container { text-align: center; margin: 30px 0; }
            .cta-button { display: inline-block; background-color: #FFD700; color: #000000; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; margin: 10px; }
            .footer { background-color: #0d0d0d; padding: 20px 30px; text-align: center; border: 2px solid #FFD700; border-top: none; border-radius: 0 0 10px 10px; }
            .footer-text { color: #999999; font-size: 12px; margin: 5px 0; }
            .highlight { color: #FFD700; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 class="logo">CloudLiteracy</h1>
            </div>
            <div class="content">
              <div class="celebration-icon">🎉🏆🎉</div>
              <p class="greeting">Congratulations!</p>
              <p class="message">
                Hello <span class="highlight">${userName}</span>,
              </p>
              <p class="message">
                Amazing work! You've successfully completed <span class="highlight">${moduleName}</span>!
              </p>
              
              <div class="achievement-box">
                <div class="module-name">${moduleName}</div>
                <div class="completion-badge">${completionPercentage}% COMPLETE</div>
                <div class="stats-row">
                  <div class="stat-item">
                    <div class="stat-value">✓</div>
                    <div class="stat-label">Videos Watched</div>
                  </div>
                  <div class="stat-item">
                    <div class="stat-value">✓</div>
                    <div class="stat-label">PDFs Reviewed</div>
                  </div>
                  <div class="stat-item">
                    <div class="stat-value">✓</div>
                    <div class="stat-label">Quiz Passed</div>
                  </div>
                </div>
              </div>

              <p class="message">
                You've demonstrated dedication and commitment to your Pre-DevOps learning journey. This is a significant milestone!
              </p>

              <p class="message">
                <span class="highlight">What's Next?</span>
              </p>
              <p class="message">
                • Continue to the next module to expand your knowledge<br>
                • Review your certificate and share your achievement<br>
                • Apply what you've learned in real-world scenarios
              </p>

              <div class="button-container">
                <a href="${process.env.FRONTEND_URL}/modules" class="cta-button">Explore More Modules</a>
              </div>

              <p class="message" style="margin-top: 30px;">
                Keep up the excellent work! Your journey to becoming a DevOps professional is well underway.
              </p>
              
              <p class="message">
                Happy Learning! 🚀
              </p>
            </div>
            <div class="footer">
              <p class="footer-text">© ${new Date().getFullYear()} CloudLiteracy - Pre-DevOps Educational Platform</p>
              <p class="footer-text">This is an automated email. Please do not reply.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Module completion email sending error:', error);
    return { success: false, error: error.message };
  }
};

const sendQuizResultsEmail = async (email, userName, moduleName, score, passed, correctCount, totalQuestions, passingScore, certificateId) => {
  try {
    const transporter = createTransporter();
    const resultIcon = passed ? '🎉' : '📝';
    const resultText = passed ? 'Congratulations! You Passed!' : 'Quiz Results';
    const resultColor = passed ? '#FFD700' : '#FFA500';

    const mailOptions = {
      from: `"CloudLiteracy" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
      to: email,
      subject: `${resultIcon} Quiz Results - ${moduleName} - CloudLiteracy`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background-color: #000000; color: #ffffff; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; border: 2px solid #FFD700; border-bottom: none; }
            .logo { color: #FFD700; font-size: 32px; font-weight: bold; margin: 0; }
            .content { background-color: #1a1a1a; padding: 40px 30px; border: 2px solid #FFD700; border-top: none; border-bottom: none; }
            .greeting { color: ${resultColor}; font-size: 24px; margin-bottom: 20px; text-align: center; }
            .message { color: #cccccc; line-height: 1.6; margin-bottom: 20px; }
            .result-icon { text-align: center; font-size: 64px; margin: 20px 0; }
            .results-box { background-color: #0d0d0d; padding: 25px; border-radius: 8px; margin: 25px 0; border: 1px solid ${resultColor}; }
            .module-name { color: #FFD700; font-size: 18px; font-weight: bold; margin-bottom: 20px; text-align: center; }
            .score-circle { width: 150px; height: 150px; border-radius: 50%; border: 8px solid ${resultColor}; display: flex; align-items: center; justify-content: center; margin: 20px auto; background-color: #1a1a1a; }
            .score-text { font-size: 48px; font-weight: bold; color: ${resultColor}; }
            .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0; }
            .stat-box { background-color: #1a1a1a; padding: 15px; border-radius: 8px; text-align: center; border: 1px solid #333; }
            .stat-label { color: #999999; font-size: 12px; margin-bottom: 8px; }
            .stat-value { color: #FFD700; font-size: 24px; font-weight: bold; }
            .pass-badge { background: linear-gradient(135deg, #00ff00 0%, #00cc00 100%); color: #000000; padding: 10px 25px; border-radius: 25px; font-weight: bold; display: inline-block; margin: 15px 0; }
            .fail-badge { background: linear-gradient(135deg, #ff6b6b 0%, #cc5555 100%); color: #ffffff; padding: 10px 25px; border-radius: 25px; font-weight: bold; display: inline-block; margin: 15px 0; }
            .certificate-box { background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%); color: #000000; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center; font-weight: bold; }
            .button-container { text-align: center; margin: 30px 0; }
            .cta-button { display: inline-block; background-color: #FFD700; color: #000000; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; margin: 10px; }
            .retry-button { display: inline-block; background-color: #666; color: #ffffff; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; margin: 10px; }
            .footer { background-color: #0d0d0d; padding: 20px 30px; text-align: center; border: 2px solid #FFD700; border-top: none; border-radius: 0 0 10px 10px; }
            .footer-text { color: #999999; font-size: 12px; margin: 5px 0; }
            .highlight { color: #FFD700; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 class="logo">CloudLiteracy</h1>
            </div>
            <div class="content">
              <div class="result-icon">${resultIcon}</div>
              <p class="greeting">${resultText}</p>
              <p class="message">
                Hello <span class="highlight">${userName}</span>,
              </p>
              <p class="message">
                ${passed ? 'Excellent work! You have successfully passed the quiz for' : 'Thank you for completing the quiz for'} <span class="highlight">${moduleName}</span>.
              </p>
              
              <div class="results-box">
                <div class="module-name">${moduleName}</div>
                <div class="score-circle">
                  <div class="score-text">${score}%</div>
                </div>
                <div style="text-align: center;">
                  ${passed ? '<div class="pass-badge">✓ PASSED</div>' : '<div class="fail-badge">✗ NOT PASSED</div>'}
                </div>
                
                <div class="stats-grid">
                  <div class="stat-box">
                    <div class="stat-label">Your Score</div>
                    <div class="stat-value">${score}%</div>
                  </div>
                  <div class="stat-box">
                    <div class="stat-label">Passing Score</div>
                    <div class="stat-value">${passingScore}%</div>
                  </div>
                  <div class="stat-box">
                    <div class="stat-label">Correct Answers</div>
                    <div class="stat-value">${correctCount}/${totalQuestions}</div>
                  </div>
                  <div class="stat-box">
                    <div class="stat-label">Incorrect Answers</div>
                    <div class="stat-value">${totalQuestions - correctCount}/${totalQuestions}</div>
                  </div>
                </div>
              </div>

              ${passed && certificateId ? `
                <div class="certificate-box">
                  🏆 Your certificate is ready! Download it from your module page.
                </div>
              ` : ''}

              ${passed ? `
                <p class="message">
                  <span class="highlight">What's Next?</span>
                </p>
                <p class="message">
                  • Download your certificate from the module page<br>
                  • Continue to the next module<br>
                  • Share your achievement with others
                </p>
              ` : `
                <p class="message">
                  <span class="highlight">Don't Give Up!</span>
                </p>
                <p class="message">
                  • Review the module content again<br>
                  • Focus on areas where you struggled<br>
                  • Retake the quiz when you're ready<br>
                  • You need ${passingScore}% to pass
                </p>
              `}

              <div class="button-container">
                ${passed ? 
                  `<a href="${process.env.FRONTEND_URL}/modules" class="cta-button">Continue Learning</a>` :
                  `<a href="${process.env.FRONTEND_URL}/modules" class="retry-button">Review & Retry</a>`
                }
              </div>

              <p class="message" style="margin-top: 30px;">
                ${passed ? 'Keep up the excellent work!' : 'Keep learning and you\'ll succeed!'}
              </p>
              
              <p class="message">
                Happy Learning! 🚀
              </p>
            </div>
            <div class="footer">
              <p class="footer-text">© ${new Date().getFullYear()} CloudLiteracy - Pre-DevOps Educational Platform</p>
              <p class="footer-text">This is an automated email. Please do not reply.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Quiz results email sending error:', error);
    return { success: false, error: error.message };
  }
};

const sendAdminAlertEmail = async (adminEmails, alertType, data) => {
  try {
    const transporter = createTransporter();
    
    let subject, icon, title, details;
    
    switch(alertType) {
      case 'new_registration':
        icon = '👤';
        title = 'New User Registration';
        subject = '👤 New User Registration - CloudLiteracy Admin Alert';
        details = `
          <div class="detail-row">
            <span class="detail-label">Name:</span>
            <span class="detail-value">${data.userName}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Email:</span>
            <span class="detail-value">${data.userEmail}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Country:</span>
            <span class="detail-value">${data.country || 'Not specified'}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Registration Date:</span>
            <span class="detail-value">${new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })}</span>
          </div>
        `;
        break;
        
      case 'new_payment':
        icon = '💰';
        title = 'New Payment Received';
        subject = '💰 New Payment Received - CloudLiteracy Admin Alert';
        details = `
          <div class="detail-row">
            <span class="detail-label">User:</span>
            <span class="detail-value">${data.userName}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Email:</span>
            <span class="detail-value">${data.userEmail}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Module:</span>
            <span class="detail-value">${data.moduleName}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Amount:</span>
            <span class="detail-value">$${data.amount} USD</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Payment Method:</span>
            <span class="detail-value">${data.paymentMethod}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Date:</span>
            <span class="detail-value">${new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })}</span>
          </div>
        `;
        break;
        
      case 'quiz_completed':
        icon = data.passed ? '🎉' : '📝';
        title = data.passed ? 'Quiz Passed' : 'Quiz Completed';
        subject = `${icon} Quiz ${data.passed ? 'Passed' : 'Completed'} - CloudLiteracy Admin Alert`;
        details = `
          <div class="detail-row">
            <span class="detail-label">User:</span>
            <span class="detail-value">${data.userName}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Email:</span>
            <span class="detail-value">${data.userEmail}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Module:</span>
            <span class="detail-value">${data.moduleName}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Score:</span>
            <span class="detail-value">${data.score}%</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Status:</span>
            <span class="detail-value" style="color: ${data.passed ? '#00ff00' : '#ff6b6b'};">${data.passed ? 'PASSED ✓' : 'NOT PASSED ✗'}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Correct Answers:</span>
            <span class="detail-value">${data.correctCount}/${data.totalQuestions}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Date:</span>
            <span class="detail-value">${new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })}</span>
          </div>
        `;
        break;
        
      default:
        return { success: false, error: 'Invalid alert type' };
    }

    const mailOptions = {
      from: `"CloudLiteracy Admin" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
      to: adminEmails.join(', '),
      subject: subject,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background-color: #000000; color: #ffffff; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { background: linear-gradient(135deg, #1a1a1a 0%, #000000 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0; border: 2px solid #FFD700; border-bottom: none; }
            .logo { color: #FFD700; font-size: 28px; font-weight: bold; margin: 0; }
            .admin-badge { background-color: #FFD700; color: #000000; padding: 5px 15px; border-radius: 15px; font-size: 12px; font-weight: bold; margin-top: 10px; display: inline-block; }
            .content { background-color: #1a1a1a; padding: 40px 30px; border: 2px solid #FFD700; border-top: none; border-bottom: none; }
            .alert-icon { text-align: center; font-size: 64px; margin: 20px 0; }
            .alert-title { color: #FFD700; font-size: 24px; margin-bottom: 20px; text-align: center; font-weight: bold; }
            .message { color: #cccccc; line-height: 1.6; margin-bottom: 20px; }
            .details-box { background-color: #0d0d0d; padding: 25px; border-radius: 8px; margin: 25px 0; border: 1px solid #FFD700; }
            .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #333; }
            .detail-row:last-child { border-bottom: none; }
            .detail-label { color: #999999; font-size: 14px; }
            .detail-value { color: #FFD700; font-weight: bold; font-size: 14px; text-align: right; }
            .button-container { text-align: center; margin: 30px 0; }
            .cta-button { display: inline-block; background-color: #FFD700; color: #000000; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; }
            .footer { background-color: #0d0d0d; padding: 20px 30px; text-align: center; border: 2px solid #FFD700; border-top: none; border-radius: 0 0 10px 10px; }
            .footer-text { color: #999999; font-size: 12px; margin: 5px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 class="logo">CloudLiteracy</h1>
              <div class="admin-badge">ADMIN ALERT</div>
            </div>
            <div class="content">
              <div class="alert-icon">${icon}</div>
              <p class="alert-title">${title}</p>
              <p class="message">
                A new activity has been recorded on the CloudLiteracy platform.
              </p>
              
              <div class="details-box">
                ${details}
              </div>

              <div class="button-container">
                <a href="${process.env.FRONTEND_URL}/admin" class="cta-button">View Admin Dashboard</a>
              </div>

              <p class="message" style="margin-top: 30px; font-size: 12px; color: #999999;">
                This is an automated admin notification. You are receiving this because you are an administrator of CloudLiteracy.
              </p>
            </div>
            <div class="footer">
              <p class="footer-text">© ${new Date().getFullYear()} CloudLiteracy - Pre-DevOps Educational Platform</p>
              <p class="footer-text">Admin Notification System</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Admin alert email sending error:', error);
    return { success: false, error: error.message };
  }
};

module.exports = { sendPasswordResetEmail, sendWelcomeEmail, sendPaymentConfirmationEmail, sendModuleCompletionEmail, sendQuizResultsEmail, sendAdminAlertEmail };
