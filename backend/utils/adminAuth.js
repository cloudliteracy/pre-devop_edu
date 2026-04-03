const readline = require('readline');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Create readline interface for prompts
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Promisify readline question
const question = (query) => {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
};

// Verify master key from .env
const verifyMasterKey = async () => {
  const masterKey = process.env.ADMIN_MASTER_KEY;

  if (!masterKey) {
    console.error('\n❌ ERROR: ADMIN_MASTER_KEY not found in .env file');
    console.error('Please add ADMIN_MASTER_KEY to your .env file for security.');
    console.error('Generate one with: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"\n');
    return false;
  }

  console.log('\n🔐 SECURITY CHECK - Layer 1: Master Key Verification');
  const enteredKey = await question('Enter master key: ');

  if (enteredKey !== masterKey) {
    console.error('\n❌ ACCESS DENIED: Invalid master key\n');
    return false;
  }

  console.log('✅ Master key verified\n');
  return true;
};

// Verify primary admin password
const verifyPrimaryAdminPassword = async () => {
  try {
    // Find primary super admin
    const primaryAdmin = await User.findOne({ 
      email: 'admin@cloudliteracy.com',
      isSuperAdmin: true 
    });

    if (!primaryAdmin) {
      console.log('ℹ️  No primary admin found. This appears to be first-time setup.');
      return true; // Allow first-time creation
    }

    console.log('🔐 SECURITY CHECK - Layer 2: Primary Admin Password Verification');
    const enteredPassword = await question('Enter primary super admin password: ');

    const isValid = await bcrypt.compare(enteredPassword, primaryAdmin.password);

    if (!isValid) {
      console.error('\n❌ ACCESS DENIED: Invalid admin password\n');
      return false;
    }

    console.log('✅ Admin password verified\n');
    return true;
  } catch (error) {
    console.error('❌ Error verifying admin password:', error.message);
    return false;
  }
};

// Combined authentication check
const requireAdminAuth = async () => {
  console.log('\n═══════════════════════════════════════════════════════');
  console.log('🛡️  ADMIN CREATION SECURITY - Two-Factor Verification');
  console.log('═══════════════════════════════════════════════════════\n');

  // Layer 1: Master Key
  const masterKeyValid = await verifyMasterKey();
  if (!masterKeyValid) {
    rl.close();
    process.exit(1);
  }

  // Layer 2: Admin Password
  const passwordValid = await verifyPrimaryAdminPassword();
  if (!passwordValid) {
    rl.close();
    process.exit(1);
  }

  console.log('✅ All security checks passed. Proceeding...\n');
  return true;
};

// Close readline interface
const closeAuth = () => {
  rl.close();
};

module.exports = {
  verifyMasterKey,
  verifyPrimaryAdminPassword,
  requireAdminAuth,
  closeAuth,
  question
};
