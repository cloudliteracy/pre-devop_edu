const speakeasy = require('speakeasy');
const QRCode = require('qrcode');
const crypto = require('crypto');
const User = require('../models/User');
const { encrypt, decrypt } = require('../utils/mfaEncryption');

// Generate MFA secret and QR code
exports.setupMFA = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.mfaEnabled) {
      return res.status(400).json({ message: 'MFA is already enabled' });
    }

    const secret = speakeasy.generateSecret({
      name: `CloudLiteracy (${user.email})`,
      issuer: 'CloudLiteracy'
    });

    const qrCodeUrl = await QRCode.toDataURL(secret.otpauth_url);

    res.json({
      secret: secret.base32,
      qrCode: qrCodeUrl,
      manualEntryKey: secret.base32
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Verify setup and enable MFA
exports.verifySetup = async (req, res) => {
  try {
    const { secret, token } = req.body;

    if (!secret || !token) {
      return res.status(400).json({ message: 'Secret and token are required' });
    }

    const verified = speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token,
      window: 2
    });

    if (!verified) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }

    const backupCodes = Array.from({ length: 10 }, () => 
      crypto.randomBytes(4).toString('hex').toUpperCase()
    );

    const user = await User.findById(req.user.id);
    user.mfaEnabled = true;
    user.mfaSecret = encrypt(secret);
    user.mfaBackupCodes = backupCodes.map(code => encrypt(code));
    await user.save();

    res.json({
      message: 'MFA enabled successfully',
      backupCodes
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Verify MFA code during login
exports.verifyLogin = async (req, res) => {
  try {
    const { userId, token, isBackupCode } = req.body;

    if (!userId || !token) {
      return res.status(400).json({ message: 'User ID and token are required' });
    }

    const user = await User.findById(userId);
    if (!user || !user.mfaEnabled) {
      return res.status(400).json({ message: 'MFA not enabled for this user' });
    }

    if (isBackupCode) {
      const decryptedCodes = user.mfaBackupCodes.map(code => decrypt(code));
      const codeIndex = decryptedCodes.indexOf(token.toUpperCase());

      if (codeIndex === -1) {
        return res.status(400).json({ message: 'Invalid backup code' });
      }

      user.mfaBackupCodes.splice(codeIndex, 1);
      await user.save();

      return res.json({ 
        verified: true,
        message: 'Backup code verified',
        remainingBackupCodes: user.mfaBackupCodes.length
      });
    }

    const secret = decrypt(user.mfaSecret);
    const verified = speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token,
      window: 2
    });

    if (!verified) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }

    res.json({ verified: true });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Disable MFA
exports.disableMFA = async (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: 'Password is required' });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    user.mfaEnabled = false;
    user.mfaSecret = null;
    user.mfaBackupCodes = [];
    await user.save();

    res.json({ message: 'MFA disabled successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Regenerate backup codes
exports.regenerateBackupCodes = async (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: 'Password is required' });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (!user.mfaEnabled) {
      return res.status(400).json({ message: 'MFA is not enabled' });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    const backupCodes = Array.from({ length: 10 }, () => 
      crypto.randomBytes(4).toString('hex').toUpperCase()
    );

    user.mfaBackupCodes = backupCodes.map(code => encrypt(code));
    await user.save();

    res.json({
      message: 'Backup codes regenerated successfully',
      backupCodes
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get MFA status
exports.getMFAStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json({
      mfaEnabled: user.mfaEnabled,
      backupCodesCount: user.mfaBackupCodes?.length || 0
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
