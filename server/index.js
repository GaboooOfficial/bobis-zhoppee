require('dotenv').config();

const cors = require('cors');
const express = require('express');

const connectDB = require('./config/db');
const CartItem = require('./models/CartItem');
const Product = require('./models/Product');
const seedProducts = require('./data/products');

const app = express();
const port = process.env.PORT || 3002;

app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

async function ensureProducts() {
  const count = await Product.countDocuments();

  if (count === 0) {
    await Product.insertMany(seedProducts);
    console.log(`Seeded ${seedProducts.length} products`);
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/products', async (req, res) => {
  const { search = '', category = 'All' } = req.query;
  const filter = {};

  if (category && category !== 'All') {
    filter.category = category;
  }

  if (search) {
    filter.name = { $regex: search, $options: 'i' };
  }

  const products = await Product.find(filter).sort({ sold: -1, createdAt: 1 });
  res.json(products);
});

app.get('/api/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  return res.json(product);
});

app.get('/api/cart', async (_req, res) => {
  const cartItems = await CartItem.find().sort({ createdAt: 1 });
  res.json(cartItems);
});

app.post('/api/cart', async (req, res) => {
  const { _id, productId, name, price, imageUrl, category } = req.body;
  const resolvedProductId = productId || _id;
  const requestedQuantity = Math.max(Number(req.body.quantity) || 1, 1);

  if (!name || price === undefined || !imageUrl) {
    return res.status(400).json({ message: 'name, price, and imageUrl are required' });
  }

  const existingItem = resolvedProductId
    ? await CartItem.findOne({ productId: resolvedProductId })
    : null;

  if (existingItem) {
    existingItem.quantity += requestedQuantity;
    await existingItem.save();
    return res.status(200).json(existingItem);
  }

  const cartItem = await CartItem.create({
    productId: resolvedProductId,
    name,
    price,
    imageUrl,
    category,
    quantity: requestedQuantity,
  });

  return res.status(201).json(cartItem);
});

app.patch('/api/cart/:id', async (req, res) => {
  const quantity = Number(req.body.quantity);

  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: 'Quantity must be at least 1' });
  }

  const cartItem = await CartItem.findByIdAndUpdate(
    req.params.id,
    { quantity },
    { new: true, runValidators: true }
  );

  if (!cartItem) {
    return res.status(404).json({ message: 'Cart item not found' });
  }

  return res.json(cartItem);
});

app.delete('/api/cart/:id', async (req, res) => {
  const deletedItem = await CartItem.findByIdAndDelete(req.params.id);

  if (!deletedItem) {
    return res.status(404).json({ message: 'Cart item not found' });
  }

  return res.status(204).send();
});

app.delete('/api/cart', async (_req, res) => {
  await CartItem.deleteMany({});
  res.status(204).send();
});

app.post('/api/cart/checkout', async (_req, res) => {
  const items = await CartItem.find();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  await CartItem.deleteMany({});

  res.json({
    message: 'Checkout successful',
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    total,
  });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'Server error' });
});

async function startServer() {
  await connectDB();
  await ensureProducts();

  app.listen(port, () => {
    console.log(`API server running at http://localhost:${port}`);
  });
}

startServer();
