const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const StockOutLog = sequelize.define('StockOutLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  note: { type: DataTypes.STRING, allowNull: true },
}, { tableName: 'stock_out_logs', timestamps: true });

module.exports = StockOutLog;
