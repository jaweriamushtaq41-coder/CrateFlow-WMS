const { Settings } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

// Settings are per logged-in user (req.userId comes from the JWT).
const getSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne({ where: { userId: req.userId } });
  if (!settings) {
    settings = await Settings.create({ userId: req.userId });
  }
  res.json(settings);
});

const updateSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne({ where: { userId: req.userId } });
  if (!settings) {
    settings = await Settings.create({ userId: req.userId, ...req.body });
  } else {
    await settings.update(req.body);
  }
  res.json(settings);
});

module.exports = { getSettings, updateSettings };
