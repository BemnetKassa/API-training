const prisma = require('../models/prisma');

exports.getAllUsers = () => prisma.user.findMany();

exports.createUser = (data) => prisma.user.create({ data });
