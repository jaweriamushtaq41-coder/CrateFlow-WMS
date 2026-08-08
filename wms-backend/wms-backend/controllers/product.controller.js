const { Product, Category, Supplier } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const includeRelations = [
  { model: Category, attributes: ['id', 'name'] },
  { model: Supplier, attributes: ['id', 'name'] },
];

const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.findAll({ include: includeRelations, order: [['id', 'ASC']] });
  res.json(products);
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id, { include: includeRelations });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

const createProduct = asyncHandler(async (req, res) => {
  const { name, sku, barcode, categoryId, supplierId, costPrice, sellingPrice, quantity, status, image } = req.body;
  if (!name || !sku) return res.status(400).json({ message: 'name and sku are required' });

  const product = await Product.create({
    name, sku, barcode, categoryId, supplierId,
    costPrice, sellingPrice, quantity: quantity || 0,
    status: status || 'Active', image,
  });
  res.status(201).json(product);
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  await product.update(req.body);
  res.json(product);
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  await product.destroy();
  res.json({ message: 'Product deleted' });
});

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
