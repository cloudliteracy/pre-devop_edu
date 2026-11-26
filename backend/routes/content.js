const express = require('express');
const router = express.Router();
const contentController = require('../controllers/contentController');
const auth = require('../middleware/auth');
const contentUploadAuth = require('../middleware/contentUploadAuth');
const verifyAccess = require('../middleware/verifyAccess');

router.post('/:moduleId/video/upload-url', auth, contentUploadAuth, contentController.createVideoUploadUrl);
router.post('/:moduleId/video/confirm', auth, contentUploadAuth, contentController.confirmVideoUpload);

router.post(
  '/:moduleId/video',
  auth,
  contentUploadAuth,
  contentController.uploadMiddleware.single('video'),
  contentController.uploadVideo
);

router.post(
  '/:moduleId/markdown',
  auth,
  contentUploadAuth,
  contentController.uploadMiddleware.single('markdown'),
  contentController.uploadMarkdown
);

router.post(
  '/:moduleId/images',
  auth,
  contentUploadAuth,
  contentController.uploadMiddleware.array('images', 50),
  contentController.uploadImages
);

router.post(
  '/replace-paths',
  auth,
  contentUploadAuth,
  contentController.replaceMarkdownPaths
);

router.get('/:moduleId', auth, verifyAccess, contentController.getModuleContent);

module.exports = router;
