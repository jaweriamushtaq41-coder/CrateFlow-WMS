const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getCategories, createCategory, updateCategory, deleteCategory,
} = require('../controllers/category.controller');

router.use(protect); // every route below requires a valid JWT
router.get('/', getCategories);
router.post('/', createCategory);
router.put('/:id', updateCategory);
router.delete('/:id', deleteCategory);

module.exports = router;
