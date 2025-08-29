const Media = require('../models/Media');

exports.uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    const fileType = req.file.mimetype.startsWith('image') ? 'image' : 'video';

    const media = await Media.create({ url: fileUrl, type: fileType });

    res.status(200).json({
      message: 'Media uploaded successfully',
      media
    });
  } catch (error) {
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
};
