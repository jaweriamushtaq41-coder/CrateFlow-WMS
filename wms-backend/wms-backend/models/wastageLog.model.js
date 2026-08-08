const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const WastageLog = sequelize.define('WastageLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  reason: { type: DataTypes.STRING, allowNull: false, defaultValue: 'Unspecified' },
  costAtLoss: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
}, { tableName: 'wastage_logs', timestamps: true });

module.exports = WastageLog;
