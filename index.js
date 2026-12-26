const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory storage: data resets when the server restarts
let products = [];
let nextId = 1;

const findProduct = (id) => products.find((p) => p.id === Number(id));

// Returns an error message, or null if the data is valid.
// partial = true allows only some fields (used for updates).
function validate(body = {}, partial = false) {
  const { name, price, description } = body;
  if ((!partial || name !== undefined) && (typeof name !== 'string' || !name.trim())) {
    return 'name is required and must be a non-empty string';
  }
  if ((!partial || price !== undefined) && (typeof price !== 'number' || price < 0)) {
    return 'price is required and must be a number of 0 or more';
  }
  if (description !== undefined && typeof description !== 'string') {
    return 'description must be a string';
  }
  return null;
}

// Create a product
app.post('/products', (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });

  const { name, price, description = '' } = req.body;
  const product = { id: nextId++, name, price, description };
  products.push(product);
  res.status(201).json(product);
});

// Get all products
app.get('/products', (req, res) => {
  res.json(products);
});

// Get a product by ID
app.get('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// Update a product
app.put('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const error = validate(req.body, true);
  if (error) return res.status(400).json({ error });

  const { name, price, description } = req.body || {};
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description = description;
  res.json(product);
});

// Delete a product
app.delete('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  products = products.filter((p) => p !== product);
  res.json({ message: 'Product deleted', product });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
