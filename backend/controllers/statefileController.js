const statefileService = require('../services/statefileService');
const s3Service = require('../services/s3Service');
const Statefile = require('../models/Statefile');

// Create new statefile
exports.createStatefile = async (req, res) => {
  try {
    const { notes } = req.body;

    const generatedBy = {
      userId: req.user.id,
      email: req.user.email,
      name: req.user.name
    };

    const result = await statefileService.generateStatefile(generatedBy, false, notes || '');

    res.json({
      success: true,
      message: 'Statefile created successfully',
      statefile: result.statefile
    });
  } catch (error) {
    console.error('[Statefile Controller] Create failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create statefile',
      error: error.message
    });
  }
};

// Get all statefiles
exports.getAllStatefiles = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'timestamp', order = 'desc' } = req.query;

    const statefiles = await Statefile.find({})
      .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    const total = await Statefile.countDocuments();

    res.json({
      success: true,
      statefiles,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('[Statefile Controller] Get all failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statefiles',
      error: error.message
    });
  }
};

// Get single statefile
exports.getStatefile = async (req, res) => {
  try {
    const { id } = req.params;

    const statefile = await Statefile.findById(id);
    if (!statefile) {
      return res.status(404).json({
        success: false,
        message: 'Statefile not found'
      });
    }

    res.json({
      success: true,
      statefile
    });
  } catch (error) {
    console.error('[Statefile Controller] Get statefile failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statefile',
      error: error.message
    });
  }
};

// Download statefile
exports.downloadStatefile = async (req, res) => {
  try {
    const { id } = req.params;

    const statefile = await Statefile.findById(id);
    if (!statefile) {
      return res.status(404).json({
        success: false,
        message: 'Statefile not found'
      });
    }

    // Generate pre-signed URL for download
    const downloadUrl = await s3Service.getDownloadUrl(statefile.s3Key, 300); // 5 minutes

    res.json({
      success: true,
      downloadUrl,
      expiresIn: 300
    });
  } catch (error) {
    console.error('[Statefile Controller] Download failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate download URL',
      error: error.message
    });
  }
};

// Restore from statefile
exports.restoreStatefile = async (req, res) => {
  try {
    const { id } = req.params;
    const { confirmPassword } = req.body;

    // Verify password for critical operation
    const bcrypt = require('bcryptjs');
    const User = require('../models/User');
    const user = await User.findById(req.user.id);
    
    const isPasswordValid = await bcrypt.compare(confirmPassword, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid password. Restoration cancelled.'
      });
    }

    const restoredBy = {
      userId: req.user.id,
      email: req.user.email,
      name: req.user.name
    };

    const result = await statefileService.restoreFromStatefile(id, restoredBy);

    res.json({
      success: true,
      message: 'Platform restored successfully',
      result
    });
  } catch (error) {
    console.error('[Statefile Controller] Restore failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to restore from statefile',
      error: error.message
    });
  }
};

// Delete statefile
exports.deleteStatefile = async (req, res) => {
  try {
    const { id } = req.params;

    const statefile = await Statefile.findById(id);
    if (!statefile) {
      return res.status(404).json({
        success: false,
        message: 'Statefile not found'
      });
    }

    // Delete from S3
    await s3Service.deleteStatefile(statefile.s3Key);

    // Delete from database
    await Statefile.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Statefile deleted successfully'
    });
  } catch (error) {
    console.error('[Statefile Controller] Delete failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete statefile',
      error: error.message
    });
  }
};

// Compare two statefiles
exports.compareStatefiles = async (req, res) => {
  try {
    const { id1, id2 } = req.params;

    const comparison = await statefileService.compareStatefiles(id1, id2);

    res.json({
      success: true,
      comparison
    });
  } catch (error) {
    console.error('[Statefile Controller] Compare failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to compare statefiles',
      error: error.message
    });
  }
};

// Get statefile statistics
exports.getStatistics = async (req, res) => {
  try {
    const total = await Statefile.countDocuments();
    const autoGenerated = await Statefile.countDocuments({ isAutoGenerated: true });
    const manual = total - autoGenerated;

    const latest = await Statefile.findOne().sort({ timestamp: -1 });
    const oldest = await Statefile.findOne().sort({ timestamp: 1 });

    const allStatefiles = await Statefile.find({}).lean();
    const totalSize = allStatefiles.reduce((sum, sf) => sum + sf.fileSize, 0);

    res.json({
      success: true,
      statistics: {
        total,
        autoGenerated,
        manual,
        latestTimestamp: latest?.timestamp,
        oldestTimestamp: oldest?.timestamp,
        totalSize,
        averageSize: total > 0 ? Math.round(totalSize / total) : 0
      }
    });
  } catch (error) {
    console.error('[Statefile Controller] Get statistics failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
      error: error.message
    });
  }
};
