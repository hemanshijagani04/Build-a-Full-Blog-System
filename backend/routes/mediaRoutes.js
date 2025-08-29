const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const { uploadMedia } = require('../controllers/mediaController');
const { protect } = require('../middlewares/authMiddleware');

// POST: Upload media file
router.post('/upload', protect, upload.single('file'), uploadMedia);

module.exports = router;
