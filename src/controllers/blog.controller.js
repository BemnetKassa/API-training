import * as blogService from '../services/blog.service.js';
import { slugify } from '../utils/slugify.js';

export const createBlog = async (req, res, next) => {
  try {
    const { title, content, excerpt, categoryId, published = true } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const slug = slugify(title);
    const data = {
      title, content, excerpt, imageUrl, published: !!published, slug,
      authorId: req.user.userId, categoryId: categoryId ? Number(categoryId) : null
    };
    const post = await blogService.createPost(data);
    res.status(201).json(post);
  } catch (err) { next(err); }
};

export const updateBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    if (title) req.body.slug = slugify(title);
    if (req.file) req.body.imageUrl = `/uploads/${req.file.filename}`;
    const updated = await blogService.updatePost(id, req.body);
    res.json(updated);
  } catch (err) { next(err); }
};

export const deleteBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    await blogService.deletePost(id);
    res.json({ success: true });
  } catch (err) { next(err); }
};

export const getBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = await blogService.getPostById(id);
    if (!post) return res.status(404).json({ error: 'Not found' });
    res.json(post);
  } catch (err) { next(err); }
};

export const listBlogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
    const posts = await blogService.listPosts({ skip, take: Number(limit) });
    res.json(posts);
  } catch (err) { next(err); }
};

export const searchBlogs = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: 'Missing query param q' });
    const results = await blogService.searchPosts(q);
    res.json(results);
  } catch (err) { next(err); }
};

export const blogsByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
    const posts = await blogService.postsByCategory(categoryId, { skip, take: Number(limit) });
    res.json(posts);
  } catch (err) { next(err); }
};
