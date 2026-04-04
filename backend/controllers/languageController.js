const User = require('../models/User');

exports.updateLanguagePreference = async (req, res) => {
  try {
    const { language } = req.body;
    
    const validLanguages = ['en', 'fr', 'es', 'pt', 'ar', 'sw'];
    if (!validLanguages.includes(language)) {
      return res.status(400).json({ message: 'Invalid language code' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.preferredLanguage = language;
    await user.save();

    res.json({ 
      message: 'Language preference updated successfully',
      language 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getLanguagePreference = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ language: user.preferredLanguage || 'en' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
