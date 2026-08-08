const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Settings = sequelize.define('Settings', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  lowStockThreshold: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 10 },
  currency: { type: DataTypes.STRING, allowNull: false, defaultValue: 'USD' },
}, { tableName: 'settings', timestamps: true });

module.exports = Settings;
