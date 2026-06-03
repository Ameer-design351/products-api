// routes/productRoutes.js
const express = require("express");
const router  = express.Router();

const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const { validateCreate, validateUpdate } = require("../middleware/validateProduct");

// GET    /products          → list all
// POST   /products          → create one
router
  .route("/")
  .get(getAllProducts)
  .post(validateCreate, createProduct);

// GET    /products/:id      → get one
// PUT    /products/:id      → update one
// DELETE /products/:id      → delete one
router
  .route("/:id")
  .get(getProductById)
  .put(validateUpdate, updateProduct)
  .delete(deleteProduct);

module.exports = router;
