const Category = require('../models/Category');

// Create Category
const createCategory = async (req, res) => {
  const { name } = req.body;

  if (!name) return res.status(400).json({ message: 'Name is required' });

  
  const existing = await Category.findOne({ name: name.toLowerCase() });
  if (existing) {
    return res.status(400).json({ message: 'Category already exists' });
  }

  const category = new Category({ name });
  await category.save();

  res.status(201).json({ message: 'Category created successfully', category });
};

// Get All Categories
const getAllCategories = async (req, res) => {
  const categories = await Category.find().sort({ createdAt: -1 });
  res.json(categories);
};

// Delete Category (Admin only)
const deleteCategory = async (req, res) => {
  const { id } = req.params;

  const category = await Category.findById(id);
  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  await category.deleteOne();
  res.json({ message: 'Category deleted' });
};

module.exports = {
  createCategory,
  getAllCategories,
  deleteCategory,
};
