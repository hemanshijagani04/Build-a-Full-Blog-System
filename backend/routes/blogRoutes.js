const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');
const upload = require('../middlewares/upload');
const { protect } = require('../middlewares/authMiddleware');
// const { Admin } = require('../middlewares/admin');

router.post(
  '/',
  protect,
  upload.fields([
    { name: 'coverImage', maxCount: 1 },
    { name: 'media', maxCount: 10 }
  ]),
  blogController.createBlog
);

router.get('/', blogController.getAllBlogs);
router.get('/:id', blogController.getBlogById);

router.put(
  '/:id',
  protect,
  upload.fields([
    { name: 'coverImage', maxCount: 1 },
    { name: 'media', maxCount: 10 }
  ]),
  blogController.updateBlog
);

router.delete('/:id', protect, blogController.deleteBlog);

module.exports = router;
