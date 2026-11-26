require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const { requireAdminAuth, closeAuth, question } = require('./utils/adminAuth');

const updateSuperAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Security check: Require master key + admin password
    await requireAdminAuth();

    const admin = await User.findOne({ email: 'admin@cloudliteracy.com' });
    
    if (admin) {
      console.log('📝 Primary super admin found. You can update the password.\n');
      
      const updatePassword = await question('Do you want to update the password? (yes/no): ');
      
      if (updatePassword.toLowerCase() === 'yes' || updatePassword.toLowerCase() === 'y') {
        const newPassword = await question('Enter new password: ');
        const confirmPassword = await question('Confirm new password: ');
        
        if (newPassword !== confirmPassword) {
          console.error('\n❌ Passwords do not match!');
          closeAuth();
          process.exit(1);
        }
        
        if (newPassword.length < 6) {
          console.error('\n❌ Password must be at least 6 characters!');
          closeAuth();
          process.exit(1);
        }
        
        // Plain text: the User model's pre-save hook hashes it
        admin.password = newPassword;
      }
      
      admin.isSuperAdmin = true;
      admin.canCreateSuperAdmins = true;
      admin.isSuspended = false;
      admin.mustChangePassword = false;
      await admin.save();
      
      console.log('\n═══════════════════════════════════════════════════════');
      console.log('✅ Super admin updated successfully!');
      console.log('═══════════════════════════════════════════════════════');
      console.log('Email:', admin.email);
      console.log('Role:', admin.role);
      console.log('Super Admin:', admin.isSuperAdmin);
      if (updatePassword.toLowerCase() === 'yes' || updatePassword.toLowerCase() === 'y') {
        console.log('Password: Updated');
      }
      console.log('═══════════════════════════════════════════════════════\n');
    } else {
      console.log('📝 No primary admin found. Creating new super admin...\n');
      
      const email = await question('Enter admin email (default: admin@cloudliteracy.com): ');
      const adminEmail = email.trim() || 'admin@cloudliteracy.com';
      
      const password = await question('Enter admin password (default: Admin@123): ');
      const adminPassword = password.trim() || 'Admin@123';
      
      const name = await question('Enter admin name (default: Super Admin): ');
      const adminName = name.trim() || 'Super Admin';
      
      const newAdmin = new User({
        name: adminName,
        email: adminEmail,
        password: adminPassword, // hashed by the User model's pre-save hook
        role: 'admin',
        isSuperAdmin: true,
        canCreateSuperAdmins: true,
        isSuspended: false,
        mustChangePassword: false
      });
      
      await newAdmin.save();
      
      console.log('\n═══════════════════════════════════════════════════════');
      console.log('✅ Super admin created successfully!');
      console.log('═══════════════════════════════════════════════════════');
      console.log('Name:', newAdmin.name);
      console.log('Email:', newAdmin.email);
      console.log('Password:', adminPassword);
      console.log('Role:', newAdmin.role);
      console.log('Super Admin:', newAdmin.isSuperAdmin);
      console.log('═══════════════════════════════════════════════════════');
      console.log('\n⚠️  IMPORTANT: Change the default password immediately!');
      console.log('═══════════════════════════════════════════════════════\n');
    }

    closeAuth();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    closeAuth();
    process.exit(1);
  }
};

updateSuperAdmin();
