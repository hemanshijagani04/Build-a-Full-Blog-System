const Tag = require('../models/Tag');

exports.createTag = async (req, res) => {
  const { name } = req.body;
  if (!name?.trim()) return res.status(400).json({ message: 'Name is required' });

  const lowerName = name.trim().toLowerCase();
  const exists = await Tag.findOne({ name: lowerName });
  if (exists) return res.status(409).json({ message: 'Tag already exists' });

  const tag = new Tag({ name: lowerName });
  await tag.save();
  res.status(200).json({ message: 'Tag created', tag });
};

exports.getAllTags = async (req, res) => {
  const tags = await Tag.find().sort({ name: 1 });
  res.json(tags);
};

exports.deleteTag = async (req, res) => {
  const tag = await Tag.findById(req.params.id);
  if (!tag) return res.status(404).json({ message: 'Tag not found' });

  await tag.deleteOne();
  res.json({ message: 'Tag deleted' });
};
