import { getAllUsers, createUser as createUserService } from '../services/user.service.js';

export const getUsers = async (req, res) => {
  const users = await getAllUsers();
  res.json(users);
};

export const createUser = async (req, res) => {
  try {
    const newUser = await createUserService(req.body);
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
