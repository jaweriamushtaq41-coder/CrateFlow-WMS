const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { User } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const publicFields = { attributes: { exclude: ['password'] } };

// GET /api/users
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.findAll({ ...publicFields, order: [['id', 'ASC']] });
  res.json(users);
});

// GET /api/users/:id
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id, publicFields);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// POST /api/users
// Used by the admin "User Management" screen to create a user record.
// No password field on that form, so we generate + hash a random temporary
// one; the user would reset it via a real "forgot password" flow later.
const createUser = asyncHandler(async (req, res) => {
  const { name, email, role, status } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: 'name and email are required' });
  }

  const existing = await User.findOne({ where: { email } });
  if (existing) {
    return res.status(409).json({ message: 'A user with this email already exists' });
  }

  const tempPassword = crypto.randomBytes(8).toString('hex');
  const hashedPassword = await bcrypt.hash(tempPassword, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || 'User',
    status: status || 'Active',
  });

  const { password, ...safeUser } = user.toJSON();
  res.status(201).json(safeUser);
});

// PUT /api/users/:id
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const { name, email, role, status } = req.body;
  await user.update({ name, email, role, status });

  const { password, ...safeUser } = user.toJSON();
  res.json(safeUser);
});

// DELETE /api/users/:id
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  await user.destroy();
  res.json({ message: 'User deleted' });
});

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser };
