const express = require('express');
const router = express.Router();
const languageController = require('../controllers/languageController');
const { authenticateToken } = require('../middleware/auth');

router.put('/preference', authenticateToken, languageController.updateLanguagePreference);
router.get('/preference', authenticateToken, languageController.getLanguagePreference);

module.exports = router;
