// controllers/productController.js
const Product = require("../models/Product");

// ─── Helper ────────────────────────────────────────────────────────────────

/** Parse and validate a route :id param; returns NaN if invalid */
const parseId = (param) => parseInt(param, 10);

// ─── Handlers ──────────────────────────────────────────────────────────────

/**
 * GET /products
 * Returns all products.
 */
const getAllProducts = async (req, res, next) => {
  try {
    const products = Product.findAll();
    res.status(200).json({ success: true, count: products.length, data: products });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /products/:id
 * Returns a single product by id.
 */
const getProductById = async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: "Invalid product id" });
    }

    const product = Product.findById(id);
    if (!product) {
      return res.status(404).json({ success: false, message: `Product with id ${id} not found` });
    }

    res.status(200).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /products
 * Creates a new product.
 */
const createProduct = async (req, res, next) => {
  try {
    const { name, price, inStock } = req.body;
    const product = Product.create({ name, price: parseFloat(price), inStock });
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /products/:id
 * Fully or partially updates a product.
 */
const updateProduct = async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: "Invalid product id" });
    }

    const { name, price, inStock } = req.body;
    const updated = Product.update(id, {
      name,
      price: price !== undefined ? parseFloat(price) : undefined,
      inStock,
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: `Product with id ${id} not found` });
    }

    res.status(200).json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /products/:id
 * Removes a product.
 */
const deleteProduct = async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: "Invalid product id" });
    }

    const deleted = Product.delete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: `Product with id ${id} not found` });
    }

    res.status(200).json({ success: true, message: `Product with id ${id} deleted successfully` });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
