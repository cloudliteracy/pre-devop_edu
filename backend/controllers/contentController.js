const Module = require('../models/Module');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const s3Service = require('../services/s3Service');

// Create upload directories
const uploadDirs = {
  videos: 'uploads/module-videos',
  markdown: 'uploads/module-markdown',
  images: 'uploads/module-images'
};

Object.values(uploadDirs).forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'video') {
      cb(null, uploadDirs.videos);
    } else if (file.fieldname === 'markdown') {
      cb(null, uploadDirs.markdown);
    } else if (file.fieldname === 'images') {
      cb(null, uploadDirs.images);
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'video') {
    if (file.mimetype.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Only video files allowed'), false);
    }
  } else if (file.fieldname === 'markdown') {
    if (file.mimetype === 'text/markdown' || file.originalname.endsWith('.md')) {
      cb(null, true);
    } else {
      cb(new Error('Only .md files allowed'), false);
    }
  } else if (file.fieldname === 'images') {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files allowed'), false);
    }
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 500 * 1024 * 1024 // 500MB for videos
  }
});

// Upload video
exports.uploadVideo = async (req, res) => {
  try {
    const { moduleId } = req.params;
    
    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'No video file uploaded' });
    }

    module.videoUrl = `/uploads/module-videos/${req.file.filename}`;
    await module.save();

    res.json({
      message: 'Video uploaded successfully',
      videoUrl: module.videoUrl
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to upload video', error: error.message });
  }
};

// Step 1 of direct-to-S3 upload: issue a presigned PUT URL
exports.createVideoUploadUrl = async (req, res) => {
  try {
    if (!s3Service.isVideoStorageConfigured()) {
      return res.status(501).json({ message: 'S3 video storage is not configured', fallback: true });
    }

    const { moduleId } = req.params;
    const { contentType, filename } = req.body;

    if (!contentType || !contentType.startsWith('video/')) {
      return res.status(400).json({ message: 'Only video files allowed' });
    }
    const module = await Module.findById(moduleId).select('_id');
    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }

    const ext = path.extname(filename || '').toLowerCase().replace(/[^.a-z0-9]/g, '') || '.mp4';
    const key = `videos/${moduleId}/${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    const uploadUrl = await s3Service.createVideoUploadUrl(key, contentType);

    res.json({ uploadUrl, key });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create upload URL', error: error.message });
  }
};

// Step 2: after the browser finished uploading, record the key on the module
exports.confirmVideoUpload = async (req, res) => {
  try {
    const { moduleId } = req.params;
    const { key } = req.body;

    if (!key || !key.startsWith(`videos/${moduleId}/`)) {
      return res.status(400).json({ message: 'Invalid video key' });
    }
    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }

    const previousKey = module.videoKey;
    module.videoKey = key;
    await module.save();

    // Best-effort cleanup of the replaced video
    if (previousKey && previousKey !== key) {
      s3Service.deleteVideo(previousKey).catch(err => console.error('[S3] Old video cleanup failed:', err.message));
    }

    res.json({ message: 'Video uploaded successfully', videoKey: key });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save video', error: error.message });
  }
};

// Upload markdown
exports.uploadMarkdown = async (req, res) => {
  try {
    const { moduleId } = req.params;
    
    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'No markdown file uploaded' });
    }

    // Read markdown file content
    const markdownPath = path.join(uploadDirs.markdown, req.file.filename);
    const markdownContent = fs.readFileSync(markdownPath, 'utf8');

    module.markdownContent = markdownContent;
    await module.save();

    // Delete the uploaded file after reading
    fs.unlinkSync(markdownPath);

    res.json({
      message: 'Markdown uploaded successfully',
      contentLength: markdownContent.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to upload markdown', error: error.message });
  }
};

// Upload images for markdown
exports.uploadImages = async (req, res) => {
  try {
    const { moduleId } = req.params;
    
    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No image files uploaded' });
    }

    const images = req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      path: `/uploads/module-images/${file.filename}`
    }));

    module.markdownImages = [...(module.markdownImages || []), ...images];
    await module.save();

    // Generate path mapping for auto-replacement
    const pathMapping = images.map(img => {
      const possibleOldPaths = [
        `./images/${img.originalName}`,
        `./image/${img.originalName}`,
        `images/${img.originalName}`,
        `image/${img.originalName}`,
        `./${img.originalName}`,
        img.originalName
      ];
      return {
        originalName: img.originalName,
        newPath: img.path,
        possibleOldPaths
      };
    });

    res.json({
      message: 'Images uploaded successfully',
      images: images,
      pathMapping: pathMapping
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to upload images', error: error.message });
  }
};

// Auto-replace markdown paths
exports.replaceMarkdownPaths = async (req, res) => {
  try {
    const { markdownContent, pathMapping } = req.body;

    let updatedMarkdown = markdownContent;

    // Replace all old paths with new server paths
    pathMapping.forEach(mapping => {
      mapping.possibleOldPaths.forEach(oldPath => {
        // Match markdown image syntax: ![alt](path)
        const regex = new RegExp(`!\\[([^\\]]*)\\]\\(${oldPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`, 'g');
        updatedMarkdown = updatedMarkdown.replace(regex, `![$1](${mapping.newPath})`);
      });
    });

    res.json({
      success: true,
      updatedMarkdown,
      replacementsMade: updatedMarkdown !== markdownContent
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to replace paths', error: error.message });
  }
};

// Get module content (for authorized users)
exports.getModuleContent = async (req, res) => {
  try {
    const { moduleId } = req.params;
    
    const module = await Module.findById(moduleId)
      .select('title videoUrl videoKey markdownContent markdownImages quiz');

    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }

    const result = module.toObject();
    if (result.videoKey && s3Service.isVideoStorageConfigured()) {
      // Short-lived signed URL; the key itself is not exposed to the client
      result.videoUrl = await s3Service.getVideoPlaybackUrl(result.videoKey);
    }
    delete result.videoKey;

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch content', error: error.message });
  }
};

exports.uploadMiddleware = upload;
