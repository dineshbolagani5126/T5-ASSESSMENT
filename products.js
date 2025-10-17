// routes/products.js
const express = require("express");
const router = express.Router();

// Sample in-memory product list
let products = [
  { id: 1, name: "Laptop", price: 60000 },
  { id: 2, name: "Phone", price: 25000 },
];

// GET /products → Send all products
router.get("/", (req, res) => {
  res.json(products);
});

// POST /products → Add a new product
router.post("/", (req, res) => {
  const newProduct = req.body;
  if (!newProduct.name || !newProduct.price) {
    return res.status(400).json({ error: "Name and price are required" });
  }

  newProduct.id = products.length + 1;
  products.push(newProduct);
  res.status(201).json({ message: "Product added successfully", product: newProduct });
});

module.exports = router;
