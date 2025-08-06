import { registerAdmin, authenticateUser } from '../services/auth.service.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const user = await registerAdmin({ name, email, password });
    res.status(201).json({ id: user.id, email: user.email });
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await authenticateUser({ email, password });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ userId: user.id, isAdmin: user.isAdmin }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) { next(err); }
};
