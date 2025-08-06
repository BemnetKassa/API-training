import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import blogRoutes from './routes/blog.routes.js';
import errorHandler from './middlewares/errorHandler.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => res.json({ status: 'ok', message: 'Blog API running' }));

app.use('/auth', authRoutes);
app.use('/blogs', blogRoutes);

app.use(errorHandler);

export default app;
