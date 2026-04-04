const User = require('../models/User');
const jwt = require('jsonwebtoken');

exports.completeMFALogin = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.isSuspended) {
      return res.status(403).json({ message: 'Your account has been suspended. Please contact the administrator.' });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    // Self-healing: Ensure anyone with isSuperAdmin: true always has the admin role
    if (user.isSuperAdmin && user.role !== 'admin') {
      user.role = 'admin';
      await user.save();
    }

    res.json({ 
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role,
        profilePhoto: user.profilePhoto,
        isSuperAdmin: user.isSuperAdmin,
        canCreateSuperAdmins: user.canCreateSuperAdmins,
        mustChangePassword: user.mustChangePassword,
        country: user.country
      } 
    });
  } catch (error) {
    res.status(500).json({ message: 'Login completion failed', error: error.message });
  }
};
