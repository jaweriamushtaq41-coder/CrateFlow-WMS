// This file wires all the models together — it defines how tables
// relate to each other (foreign keys) using Sequelize associations.
const { sequelize, connectDB } = require('../config/db');

const User = require('./user.model');
const Category = require('./category.model');
const Supplier = require('./supplier.model');
const Product = require('./product.model');
const StockInLog = require('./stockInLog.model');
const StockOutLog = require('./stockOutLog.model');
const WastageLog = require('./wastageLog.model');
const Order = require('./order.model');
const OrderItem = require('./orderItem.model');
const Settings = require('./settings.model');

// ---- User <-> Settings (1-to-1: each user has one settings row) ----
User.hasOne(Settings, { foreignKey: 'userId', onDelete: 'CASCADE' });
Settings.belongsTo(User, { foreignKey: 'userId' });

// ---- Category <-> Product (1-to-many) ----
Category.hasMany(Product, { foreignKey: 'categoryId', onDelete: 'SET NULL' });
Product.belongsTo(Category, { foreignKey: 'categoryId' });

// ---- Supplier <-> Product (1-to-many) ----
Supplier.hasMany(Product, { foreignKey: 'supplierId', onDelete: 'SET NULL' });
Product.belongsTo(Supplier, { foreignKey: 'supplierId' });

// ---- Product <-> StockInLog (1-to-many) ----
Product.hasMany(StockInLog, { foreignKey: 'productId', onDelete: 'CASCADE' });
StockInLog.belongsTo(Product, { foreignKey: 'productId' });

// ---- Product <-> StockOutLog (1-to-many) ----
Product.hasMany(StockOutLog, { foreignKey: 'productId', onDelete: 'CASCADE' });
StockOutLog.belongsTo(Product, { foreignKey: 'productId' });

// ---- Product <-> WastageLog (1-to-many) ----
Product.hasMany(WastageLog, { foreignKey: 'productId', onDelete: 'CASCADE' });
WastageLog.belongsTo(Product, { foreignKey: 'productId' });

// ---- Order <-> OrderItem (1-to-many) ----
Order.hasMany(OrderItem, { foreignKey: 'orderId', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

// ---- Product <-> OrderItem (1-to-many, for lookups) ----
Product.hasMany(OrderItem, { foreignKey: 'productId', onDelete: 'SET NULL' });
OrderItem.belongsTo(Product, { foreignKey: 'productId' });

module.exports = {
  sequelize,
  connectDB,
  User,
  Category,
  Supplier,
  Product,
  StockInLog,
  StockOutLog,
  WastageLog,
  Order,
  OrderItem,
  Settings,
};
