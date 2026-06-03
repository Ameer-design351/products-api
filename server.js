// server.js
const express = require("express");
const productRoutes = require("./routes/productRoutes");

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Global Middleware ──────────────────────────────────────────────────────

app.use(express.json());                          // parse JSON bodies
app.use(express.urlencoded({ extended: false })); // parse URL-encoded bodies

// ─── Routes ────────────────────────────────────────────────────────────────

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Products API is running",
    endpoints: {
      "GET    /products":     "List all products",
      "POST   /products":     "Create a product",
      "GET    /products/:id": "Get a product",
      "PUT    /products/:id": "Update a product",
      "DELETE /products/:id": "Delete a product",
    },
  });
});

app.use("/products", productRoutes);

// ─── 404 Handler ───────────────────────────────────────────────────────────

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
});

// ─── Centralized Error Handler ─────────────────────────────────────────────

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error("[Error]", err.message);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: status === 500 ? "Internal server error" : err.message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// ─── Start ─────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`\n🚀 Products API running on http://localhost:${PORT}`);
  console.log(`   Press Ctrl+C to stop\n`);
});

module.exports = app; // for testing
