import prisma from '../models/prisma.js';

export const createPost = async (data) => {
  return prisma.blog.create({ data });
};

export const updatePost = async (id, data) => {
  return prisma.blog.update({ where: { id: Number(id) }, data });
};

export const deletePost = async (id) => {
  return prisma.blog.delete({ where: { id: Number(id) } });
};

export const getPostById = async (id) => {
  return prisma.blog.findUnique({
    where: { id: Number(id) },
    include: { author: true, category: true }
  });
};

export const listPosts = async ({ skip = 0, take = 10 }) => {
  return prisma.blog.findMany({
    skip: Number(skip),
    take: Number(take),
    orderBy: { createdAt: 'desc' },
    include: { author: true, category: true }
  });
};

export const searchPosts = async (q) => {
  return prisma.blog.findMany({
    where: {
      OR: [
        { title: { contains: q, mode: 'insensitive' } },
        { content: { contains: q, mode: 'insensitive' } },
        { excerpt: { contains: q, mode: 'insensitive' } }
      ]
    },
    orderBy: { createdAt: 'desc' },
    include: { author: true, category: true }
  });
};

export const postsByCategory = async (categoryId, { skip = 0, take = 10 }) => {
  return prisma.blog.findMany({
    where: { categoryId: Number(categoryId) },
    skip: Number(skip),
    take: Number(take),
    orderBy: { createdAt: 'desc' },
    include: { author: true, category: true }
  });
};
