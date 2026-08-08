require('dotenv').config();
const app = require('../app');
const { sequelize } = require('../models');

let isReady = false;

module.exports = async (req, res) => {
  if (!isReady) {
    await sequelize.authenticate();
    await sequelize.sync();
    isReady = true;
  }
  return app(req, res);
};