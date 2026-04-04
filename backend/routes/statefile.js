const express = require('express');
const router = express.Router();
const statefileController = require('../controllers/statefileController');
const { authenticateToken, requireSuperAdmin } = require('../middleware/auth');

// All routes require super admin access
router.use(authenticateToken);
router.use(requireSuperAdmin);

// Create new statefile
router.post('/create', statefileController.createStatefile);

// Get all statefiles
router.get('/list', statefileController.getAllStatefiles);

// Get statistics
router.get('/statistics', statefileController.getStatistics);

// Get single statefile
router.get('/:id', statefileController.getStatefile);

// Download statefile
router.get('/:id/download', statefileController.downloadStatefile);

// Restore from statefile
router.post('/:id/restore', statefileController.restoreStatefile);

// Delete statefile
router.delete('/:id', statefileController.deleteStatefile);

// Compare two statefiles
router.get('/compare/:id1/:id2', statefileController.compareStatefiles);

module.exports = router;
