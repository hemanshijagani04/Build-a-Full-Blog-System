const Blog = require('../models/Blog');

// Create Blog (uses media IDs from body JSON)
exports.createBlog = async (req, res) => {
  try {
    const { title, content, coverImage, category, tags, media } = req.body;

    const blog = await Blog.create({
      title,
      content,
      coverImage,
      media: media || [], // Expecting array of media _ids
      category,
      tags: typeof tags === 'string' ? JSON.parse(tags) : tags,
      author: req.user._id,
    });

    res.status(200).json({ success: true, message: 'Blog created', data: blog });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Blog creation failed', error: err.message });
  }
};

// Get Blogs with filter
exports.getAllBlogs = async (req, res) => {
  const { category, tags, search, page = 1, limit = 10 } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (tags) filter.tags = { $in: tags.split(',') };
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (page - 1) * limit;

  try {
    const blogs = await Blog.find(filter)
      .sort('-createdAt')
      .skip(skip)
      .limit(parseInt(limit))
      .populate('author', 'name')
      .populate('category', 'name')
      .populate('tags', 'name')
      .populate('media');

    res.json({ success: true, data: blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch blogs', error: err.message });
  }
};

// Get Blog By ID
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate('author', 'name')
      .populate('category', 'name')
      .populate('tags', 'name')
      .populate('media');

    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch blog', error: err.message });
  }
};

// Update Blog (uses JSON body, not files)
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    const { title, content, coverImage, category, tags, media } = req.body;

    if (tags && typeof tags === 'string') {
      blog.tags = JSON.parse(tags);
    } else if (tags) {
      blog.tags = tags;
    }

    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.coverImage = coverImage || blog.coverImage;
    blog.category = category || blog.category;
    blog.media = media || blog.media;

    await blog.save();

    res.status(200).json({ success: true, message: 'Blog updated', data: blog });
  } catch (err) {
    res.status(500).json({ message: 'Blog update failed', error: err.message });
  }
};

// Delete Blog
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    await blog.deleteOne();
    res.json({ success: true, message: 'Blog deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Delete failed', error: err.message });
  }
};
