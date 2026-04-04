const express = require('express');
const router = express.Router();
const mfaController = require('../controllers/mfaController');
const mfaLoginController = require('../controllers/mfaLoginController');
const { authenticateToken } = require('../middleware/auth');

// Rate limiting for MFA verification (5 attempts per 15 minutes)
const mfaAttempts = new Map();

const rateLimitMFA = (req, res, next) => {
  const identifier = req.body.userId || req.user?.id;
  if (!identifier) return next();

  const now = Date.now();
  const attempts = mfaAttempts.get(identifier) || [];
  const recentAttempts = attempts.filter(time => now - time < 15 * 60 * 1000);

  if (recentAttempts.length >= 5) {
    return res.status(429).json({ 
      message: 'Too many attempts. Please try again in 15 minutes.' 
    });
  }

  recentAttempts.push(now);
  mfaAttempts.set(identifier, recentAttempts);
  next();
};

// Setup MFA (generate QR code)
router.post('/setup', authenticateToken, mfaController.setupMFA);

// Verify setup and enable MFA
router.post('/verify-setup', authenticateToken, rateLimitMFA, mfaController.verifySetup);

// Verify MFA code during login
router.post('/verify-login', rateLimitMFA, mfaController.verifyLogin);

// Complete MFA login (issue JWT after verification)
router.post('/complete-login', mfaLoginController.completeMFALogin);

// Disable MFA
router.post('/disable', authenticateToken, mfaController.disableMFA);

// Regenerate backup codes
router.post('/regenerate-backup-codes', authenticateToken, mfaController.regenerateBackupCodes);

// Get MFA status
router.get('/status', authenticateToken, mfaController.getMFAStatus);

module.exports = router;
