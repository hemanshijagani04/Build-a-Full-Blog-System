const Comment = require('../models/Comment');

// ✅ POST: Create Comment
exports.createComment = async (req, res) => {
  try {
    const { blogId, comment } = req.body;

    if (!blogId || !comment) {
      return res.status(400).json({ message: 'Blog ID and comment are required' });
    }

    const newComment = await Comment.create({
      blogId,
      userId: req.user._id, // make sure req.user is set via auth middleware
      comment,
    });

    res.status(200).json(newComment);
  } catch (err) {
    res.status(500).json({ message: 'Comment creation failed', error: err.message });
  }
};

// ✅ GET: Comments by Blog ID
exports.getCommentsByBlog = async (req, res) => {
  try {
    const blogId = req.params.blogId;

    const comments = await Comment.find({ blogId })
      .populate('userId', 'name') // Optional: show commenter name
      .sort('-createdAt');

    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching comments', error: err.message });
  }
};
