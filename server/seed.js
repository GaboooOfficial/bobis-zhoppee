require('dotenv').config();

const connectDB = require('./config/db');
const Product = require('./models/Product');
const products = require('./data/products');

async function seedProducts() {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products`);
  process.exit(0);
}

seedProducts().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
