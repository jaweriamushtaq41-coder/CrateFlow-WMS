const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getUsers, getUserById, createUser, updateUser, deleteUser,
} = require('../controllers/user.controller');

// Matches the API contract expected by the frontend Redux module:
// GET/POST /api/users, PUT/DELETE /api/users/:id
router.use(protect);
router.get('/', getUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
