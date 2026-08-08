const { sequelize, Product, WastageLog } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const getWastageLogs = asyncHandler(async (req, res) => {
  const logs = await WastageLog.findAll({ include: Product, order: [['id', 'DESC']] });
  res.json(logs);
});

// POST /api/wastage -- matches frontend's addWastage()
const createWastage = asyncHandler(async (req, res) => {
  const { productId, quantity, reason } = req.body;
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
    const log = await WastageLog.create(
      { productId, quantity: qty, reason: reason || 'Unspecified', costAtLoss: product.costPrice },
      { transaction: t }
    );
    return log;
  });

  res.status(201).json(result);
});

const deleteWastage = asyncHandler(async (req, res) => {
  const log = await WastageLog.findByPk(req.params.id);
  if (!log) return res.status(404).json({ message: 'Wastage log not found' });
  await log.destroy();
  res.json({ message: 'Wastage log deleted' });
});

module.exports = { getWastageLogs, createWastage, deleteWastage };
