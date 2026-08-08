const { sequelize, Product, StockInLog, StockOutLog } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

// POST /api/stock/in  -- add stock to a product, matches frontend's stockIn()
const stockIn = asyncHandler(async (req, res) => {
  const { productId, quantity, note } = req.body;
  const qty = Number(quantity);
  if (!productId || !qty || qty <= 0) {
    return res.status(400).json({ message: 'Select a product and a valid quantity' });
  }

  const result = await sequelize.transaction(async (t) => {
    const product = await Product.findByPk(productId, { transaction: t });
    if (!product) throw Object.assign(new Error('Product not found'), { statusCode: 404 });

    await product.update({ quantity: product.quantity + qty }, { transaction: t });
    const log = await StockInLog.create(
      { productId, quantity: qty, note: note || '' },
      { transaction: t }
    );
    return { product, log };
  });

  res.status(201).json(result);
});

// POST /api/stock/out -- remove stock from a product, matches frontend's stockOut()
const stockOut = asyncHandler(async (req, res) => {
  const { productId, quantity, note } = req.body;
  const qty = Number(quantity);
  if (!productId || !qty || qty <= 0) {
    return res.status(400).json({ message: 'Select a product and a valid quantity' });
  }

  const result = await sequelize.transaction(async (t) => {
    const product = await Product.findByPk(productId, { transaction: t });
    if (!product) throw Object.assign(new Error('Product not found'), { statusCode: 404 });
    if (qty > product.quantity) {
      throw Object.assign(new Error(`Only ${product.quantity} units available`), { statusCode: 400 });
    }

    await product.update({ quantity: product.quantity - qty }, { transaction: t });
    const log = await StockOutLog.create(
      { productId, quantity: qty, note: note || '' },
      { transaction: t }
    );
    return { product, log };
  });

  res.status(201).json(result);
});

const getStockInLogs = asyncHandler(async (req, res) => {
  const logs = await StockInLog.findAll({ include: Product, order: [['id', 'DESC']] });
  res.json(logs);
});

const getStockOutLogs = asyncHandler(async (req, res) => {
  const logs = await StockOutLog.findAll({ include: Product, order: [['id', 'DESC']] });
  res.json(logs);
});

module.exports = { stockIn, stockOut, getStockInLogs, getStockOutLogs };
