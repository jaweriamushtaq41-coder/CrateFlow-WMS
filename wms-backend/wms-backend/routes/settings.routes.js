const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const { getSettings, updateSettings } = require('../controllers/settings.controller');

router.use(protect);
router.get('/', getSettings);
router.put('/', updateSettings);

module.exports = router;
