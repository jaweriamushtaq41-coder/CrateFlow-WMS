const { sequelize, Order, OrderItem, Product } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.findAll({ include: OrderItem, order: [['id', 'DESC']] });
  res.json(orders);
});

// POST /api/orders -- matches frontend's createOrder()
// body: { customer, items: [{ productId, qty }], status }
const createOrder = asyncHandler(async (req, res) => {
  const { customer, items, status } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'Add at least one product to the order' });
  }

  const order = await sequelize.transaction(async (t) => {
    // 1. Check stock availability and build enriched item list first
    const enrichedItems = [];
    for (const item of items) {
      const product = await Product.findByPk(item.productId, { transaction: t });
      if (!product || item.qty > product.quantity) {
        throw Object.assign(
          new Error(`Not enough stock for ${product ? product.name : 'selected product'}`),
          { statusCode: 400 }
        );
      }
      enrichedItems.push({
        productId: product.id,
        name: product.name,
        qty: item.qty,
        sellingPrice: product.sellingPrice,
        costPrice: product.costPrice,
      });
    }

    const total = enrichedItems.reduce((sum, i) => sum + i.qty * Number(i.sellingPrice), 0);

    // 2. Create the order + items
    const newOrder = await Order.create(
      { customer: customer || 'Walk-in Customer', total, status: status || 'Pending' },
      { transaction: t }
    );
    for (const item of enrichedItems) {
      await OrderItem.create({ ...item, orderId: newOrder.id }, { transaction: t });
    }

    // 3. Deduct stock
    for (const item of enrichedItems) {
      const product = await Product.findByPk(item.productId, { transaction: t });
      await product.update({ quantity: product.quantity - item.qty }, { transaction: t });
    }

    return Order.findByPk(newOrder.id, { include: OrderItem, transaction: t });
  });

  res.status(201).json(order);
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  const { status } = req.body;
  if (!status) return res.status(400).json({ message: 'status is required' });
  await order.update({ status });
  res.json(order);
});

const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  await order.destroy();
  res.json({ message: 'Order deleted' });
});

module.exports = { getOrders, createOrder, updateOrderStatus, deleteOrder };
