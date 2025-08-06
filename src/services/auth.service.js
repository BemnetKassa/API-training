import prisma from '../models/prisma.js';
import bcrypt from 'bcrypt';

export async function registerAdmin({ name, email, password }) {
  const hashed = await bcrypt.hash(password, 10);
  return prisma.user.create({
    data: { name, email, password: hashed, isAdmin: true }
  });
}

export async function authenticateUser({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.password);
  return ok ? user : null;
}
