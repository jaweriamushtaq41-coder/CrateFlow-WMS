require('dotenv').config();
const app = require('./app');
const { sequelize, connectDB } = require('./models');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  // Creates/updates tables from the models automatically (dev only).
  // For production, switch to real Sequelize migrations.
  await sequelize.sync();
  console.log('Models synced with database.');

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
