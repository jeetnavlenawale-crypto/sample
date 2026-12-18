import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname, { extensions: ['html'] }));

// Demo data: products are stored in memory and reset when the server restarts.
let products = [
  { id: 1, name: 'Mens Sports Shoes', category: 'Shoes', size: 8, price: 1299, stock: 10 },
  { id: 2, name: 'Ladies Sandals', category: 'Sandals', size: 6, price: 799, stock: 15 },
  { id: 3, name: 'Casual Slippers', category: 'Slippers', size: 9, price: 299, stock: 25 }
];
let nextId = 4;

// GET: Read all products
app.get('/api/products', (req, res) => {
  res.status(200).json({ success: true, data: products });
});

// GET: Read one product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.status(200).json({ success: true, data: product });
});

// POST: Create a product
app.post('/api/products', (req, res) => {
  const { name, category, size, price, stock } = req.body || {};

  if (!name || !category || size === undefined || price === undefined || stock === undefined) {
    return res.status(400).json({
      success: false,
      message: 'name, category, size, price and stock are required'
    });
  }

  const product = {
    id: nextId++,
    name,
    category,
    size: Number(size),
    price: Number(price),
    stock: Number(stock)
  };

  if (![product.size, product.price, product.stock].every(Number.isFinite)) {
    return res.status(400).json({ success: false, message: 'size, price and stock must be numbers' });
  }

  products.push(product);
  res.status(201).json({ success: true, message: 'Product created', data: product });
});

// PUT: Update a product
app.put('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  const { name, category, size, price, stock } = req.body || {};
  const updated = {
    ...products[index],
    ...(name !== undefined && { name }),
    ...(category !== undefined && { category }),
    ...(size !== undefined && { size: Number(size) }),
    ...(price !== undefined && { price: Number(price) }),
    ...(stock !== undefined && { stock: Number(stock) })
  };

  if (![updated.size, updated.price, updated.stock].every(Number.isFinite)) {
    return res.status(400).json({ success: false, message: 'size, price and stock must be numbers' });
  }

  products[index] = updated;
  res.status(200).json({ success: true, message: 'Product updated', data: updated });
});

// DELETE: Delete a product
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  const deleted = products.splice(index, 1)[0];
  res.status(200).json({ success: true, message: 'Product deleted', data: deleted });
});

// Existing contact form API
app.post('/api/contact', (req, res) => {
  const { name, phone, message } = req.body || {};
  if (!name || !phone || !message) {
    return res.status(400).json({ success: false, error: 'name, phone and message are required' });
  }
  console.log('New enquiry:', req.body);
  res.status(200).json({ success: true, message: 'Enquiry received' });
});

// Return JSON for unknown API routes (before website fallback)
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

// Website fallback
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Laxmi Footwear running on http://localhost:${PORT}`);
});
