const cron = require('node-cron');
const Voucher = require('./models/Voucher');
const VoucherActivityLog = require('./models/VoucherActivityLog');
const statefileService = require('./services/statefileService');

// Run every day at midnight (00:00)
const startVoucherExpirationCron = () => {
  cron.schedule('0 0 * * *', async () => {
    try {
      console.log('Running voucher expiration check...');
      
      const now = new Date();
      
      // Find all vouchers that are expired but not marked as expired
      const expiredVouchers = await Voucher.find({
        expirationDate: { $lt: now },
        status: { $in: ['unused', 'assigned'] }
      });

      if (expiredVouchers.length === 0) {
        console.log('No vouchers to expire');
        return;
      }

      // Update all expired vouchers
      const updatePromises = expiredVouchers.map(async (voucher) => {
        voucher.status = 'expired';
        await voucher.save();

        // Log the expiration
        await VoucherActivityLog.create({
          voucherId: voucher._id,
          action: 'expired',
          performedBy: null,
          details: `Voucher automatically expired (${voucher.examType})`,
          ipAddress: 'system'
        });
      });

      await Promise.all(updatePromises);

      console.log(`Successfully expired ${expiredVouchers.length} vouchers`);
    } catch (error) {
      console.error('Error in voucher expiration cron:', error);
    }
  });

  console.log('Voucher expiration cron job started (runs daily at midnight)');
};

// Run every day at 2:00 AM
const startStatefileGenerationCron = () => {
  cron.schedule('0 2 * * *', async () => {
    try {
      console.log('[Cron] Starting daily statefile generation...');

      const systemUser = {
        userId: 'system',
        email: 'system@cloudliteracy.com',
        name: 'System Auto-Backup'
      };

      const result = await statefileService.generateStatefile(systemUser, true, 'Daily automated backup');

      console.log('[Cron] Daily statefile generated successfully:', result.s3Key);
    } catch (error) {
      console.error('[Cron] Error in statefile generation:', error);
    }
  });

  console.log('Statefile generation cron job started (runs daily at 2:00 AM)');
};

module.exports = { 
  startVoucherExpirationCron,
  startStatefileGenerationCron
};
