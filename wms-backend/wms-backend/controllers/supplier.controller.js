const { Supplier } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const getSuppliers = asyncHandler(async (req, res) => {
  const suppliers = await Supplier.findAll({ order: [['id', 'ASC']] });
  res.json(suppliers);
});

const createSupplier = asyncHandler(async (req, res) => {
  const { name, contact, email, phone } = req.body;
  if (!name) return res.status(400).json({ message: 'name is required' });
  const supplier = await Supplier.create({ name, contact, email, phone });
  res.status(201).json(supplier);
});

const updateSupplier = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findByPk(req.params.id);
  if (!supplier) return res.status(404).json({ message: 'Supplier not found' });
  await supplier.update(req.body);
  res.json(supplier);
});

const deleteSupplier = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findByPk(req.params.id);
  if (!supplier) return res.status(404).json({ message: 'Supplier not found' });
  await supplier.destroy();
  res.json({ message: 'Supplier deleted' });
});

module.exports = { getSuppliers, createSupplier, updateSupplier, deleteSupplier };
