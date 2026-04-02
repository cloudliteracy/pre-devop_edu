const User = require('../models/User');

const getAdminEmails = async () => {
  try {
    const admins = await User.find({
      $or: [
        { role: 'admin' },
        { isSuperAdmin: true }
      ],
      isSuspended: false
    }).select('email');
    
    return admins.map(admin => admin.email);
  } catch (error) {
    console.error('Error fetching admin emails:', error);
    return [];
  }
};

module.exports = { getAdminEmails };
