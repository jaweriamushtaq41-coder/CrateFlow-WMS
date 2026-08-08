const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const { stockIn, stockOut, getStockInLogs, getStockOutLogs } = require('../controllers/stock.controller');

router.use(protect);
router.get('/in', getStockInLogs);
router.get('/out', getStockOutLogs);
router.post('/in', stockIn);
router.post('/out', stockOut);

module.exports = router;
