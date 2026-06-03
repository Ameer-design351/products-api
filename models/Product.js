// models/Product.js
// In-memory data store and Product factory

let products = [
  { id: 1, name: "Wireless Headphones", price: 99.99, inStock: true },
  { id: 2, name: "Mechanical Keyboard",  price: 149.99, inStock: true },
  { id: 3, name: "USB-C Hub",            price: 49.99,  inStock: false },
];

let nextId = 4;

const ProductModel = {
  /** Return a shallow copy of all products */
  findAll() {
    return [...products];
  },

  /** Find a single product by numeric id, or undefined */
  findById(id) {
    return products.find((p) => p.id === id);
  },

  /** Create and persist a new product; returns the created object */
  create({ name, price, inStock = true }) {
    const product = { id: nextId++, name, price, inStock };
    products.push(product);
    return product;
  },

  /** Update an existing product; returns updated object or null */
  update(id, { name, price, inStock }) {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    products[index] = {
      ...products[index],
      ...(name     !== undefined && { name }),
      ...(price    !== undefined && { price }),
      ...(inStock  !== undefined && { inStock }),
    };
    return products[index];
  },

  /** Delete a product by id; returns true if removed, false if not found */
  delete(id) {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
  },
};

module.exports = ProductModel;
