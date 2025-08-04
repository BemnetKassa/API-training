const { PrismaClient } = require('../generated/prisma'); // ✅ custom path
const prisma = new PrismaClient();

module.exports = prisma;
