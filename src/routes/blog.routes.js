import express from 'express';
import * as blogController from '../controllers/blog.controller.js';
import { authenticate, requireAdmin } from '../middlewares/auth.middleware.js';
import multer from 'multer';
const router = express.Router();

// configure multer for local uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`;
    cb(null, unique);
  }
});
const upload = multer({ storage });

// Public
router.get('/', blogController.listBlogs);
router.get('/search', blogController.searchBlogs);
router.get('/category/:categoryId', blogController.blogsByCategory);
router.get('/:id', blogController.getBlog);

// Admin routes (protected)
router.post('/', authenticate, requireAdmin, upload.single('image'), blogController.createBlog);
router.put('/:id', authenticate, requireAdmin, upload.single('image'), blogController.updateBlog);
router.delete('/:id', authenticate, requireAdmin, blogController.deleteBlog);

export default router;
