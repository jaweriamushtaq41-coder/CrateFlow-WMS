const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getSuppliers, createSupplier, updateSupplier, deleteSupplier,
} = require('../controllers/supplier.controller');

router.use(protect);
router.get('/', getSuppliers);
router.post('/', createSupplier);
router.put('/:id', updateSupplier);
router.delete('/:id', deleteSupplier);

module.exports = router;
