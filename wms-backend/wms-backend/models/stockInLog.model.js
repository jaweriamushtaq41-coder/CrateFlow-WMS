const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const StockInLog = sequelize.define('StockInLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  note: { type: DataTypes.STRING, allowNull: true },
}, { tableName: 'stock_in_logs', timestamps: true });

module.exports = StockInLog;
