const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const { getWastageLogs, createWastage, deleteWastage } = require('../controllers/wastage.controller');

router.use(protect);
router.get('/', getWastageLogs);
router.post('/', createWastage);
router.delete('/:id', deleteWastage);

module.exports = router;
