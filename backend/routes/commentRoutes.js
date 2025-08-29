const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, commentController.createComment);
router.get('/:blogId', commentController.getCommentsByBlog);

module.exports = router;
