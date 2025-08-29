const express = require('express');
const router = express.Router();
const {
  createCategory,
  getAllCategories,
  deleteCategory,
} = require('../controllers/categoryController');
const { protect } = require('../middlewares/authMiddleware');
const { Admin } = require('../middlewares/admin');

router.post('/', protect, Admin, createCategory);
router.get('/', getAllCategories);
router.delete('/:id', protect, Admin, deleteCategory);

module.exports = router;
