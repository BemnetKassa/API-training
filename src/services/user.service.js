import prisma from '../models/prisma.js';

export const getAllUsers = () => prisma.user.findMany();

export const createUser = (data) => prisma.user.create({ data });
