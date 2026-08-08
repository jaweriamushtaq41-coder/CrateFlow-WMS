const { Sequelize } = require('sequelize');
const pg = require('pg');
require('dotenv').config();

// DB_SSL=true is used in production (e.g. Neon, Render, Vercel) which
// requires an encrypted connection. Locally (DB_SSL unset) this is skipped.
// dialectModule is passed explicitly because serverless bundlers (like
// Vercel's) can't detect Sequelize's dynamic require('pg') on their own.
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    dialectModule: pg,
    logging: false,
    dialectOptions: process.env.DB_SSL === 'true'
      ? { ssl: { require: true, rejectUnauthorized: false } }
      : {},
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL connected successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };