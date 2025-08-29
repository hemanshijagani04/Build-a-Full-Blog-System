const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { Admin } = require('../middlewares/admin');
const { createTag, getAllTags, deleteTag } = require('../controllers/tagController');

router.get('/', getAllTags);                      
router.post('/', protect, Admin, createTag);   
router.delete('/:id', protect, Admin, deleteTag); 

module.exports = router;
