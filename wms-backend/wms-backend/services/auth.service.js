const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Settings } = require('../models');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const registerUser = async ({ name, email, password }) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) {
    const error = new Error('An account with this email already exists.');
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword });

  // Give every new user a default settings row, same as the frontend's
  // seed default { lowStockThreshold: 10, currency: 'USD' }
  await Settings.create({ userId: user.id });

  return {
    user: { id: user.id, name: user.name, email: user.email },
    token: generateToken(user.id),
  };
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    const error = new Error('Incorrect email or password.');
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const error = new Error('Incorrect email or password.');
    error.statusCode = 401;
    throw error;
  }

  return {
    user: { id: user.id, name: user.name, email: user.email },
    token: generateToken(user.id),
  };
};

module.exports = { registerUser, loginUser };
