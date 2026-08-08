// Optional: run `node seed.js` after the server has connected once
// to insert the same demo data the frontend used to fake in localStorage.
require('dotenv').config();
const { sequelize, Category, Supplier, Product } = require('./models');

const run = async () => {
  await sequelize.sync();

  const electronics = await Category.create({ name: 'Electronics', description: 'Gadgets, cables and accessories' });
  const grocery = await Category.create({ name: 'Grocery', description: 'Packaged food and household staples' });
  const apparel = await Category.create({ name: 'Apparel', description: 'Clothing and footwear' });

  const alpha = await Supplier.create({ name: 'Alpha Traders', contact: 'Bilal Ahmed', email: 'bilal@alphatraders.com', phone: '+92 300 1112233' });
  const omega = await Supplier.create({ name: 'Omega Distributors', contact: 'Sana Khan', email: 'sana@omegadist.com', phone: '+92 321 4445566' });

  await Product.create({ name: 'Wireless Mouse', sku: 'WIR-4821', barcode: '891234567001', categoryId: electronics.id, supplierId: alpha.id, costPrice: 6.5, sellingPrice: 12.99, quantity: 42, status: 'Active', image: 'https://picsum.photos/seed/wirelessmouse/400/400' });
  await Product.create({ name: 'Basmati Rice 5kg', sku: 'BAS-1092', barcode: '891234567002', categoryId: grocery.id, supplierId: omega.id, costPrice: 8.2, sellingPrice: 11.5, quantity: 6, status: 'Active', image: 'https://picsum.photos/seed/basmatirice/400/400' });
  await Product.create({ name: 'Cotton T-Shirt', sku: 'COT-3345', barcode: '891234567003', categoryId: electronics.id, supplierId: alpha.id, costPrice: 3.1, sellingPrice: 9.99, quantity: 120, status: 'Active', image: 'https://picsum.photos/seed/cottontshirt/400/400' });

  console.log('Seed data inserted.');
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
