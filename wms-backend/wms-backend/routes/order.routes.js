const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const { getOrders, createOrder, updateOrderStatus, deleteOrder } = require('../controllers/order.controller');

router.use(protect);
router.get('/', getOrders);
router.post('/', createOrder);
router.put('/:id/status', updateOrderStatus);
router.delete('/:id', deleteOrder);

module.exports = router;
