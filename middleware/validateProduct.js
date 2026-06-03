// middleware/validateProduct.js
const { body, validationResult } = require("express-validator");

// ----- Reusable rule sets -----

/** Rules for creating a product (all required fields) */
const createRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("name is required"),

  body("price")
    .notEmpty()
    .withMessage("price is required")
    .isFloat({ gt: 0 })
    .withMessage("price must be a number greater than 0"),

  body("inStock")
    .optional()
    .isBoolean()
    .withMessage("inStock must be a boolean"),
];

/** Rules for updating a product (all fields optional, but must be valid when present) */
const updateRules = [
  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("name cannot be empty"),

  body("price")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("price must be a number greater than 0"),

  body("inStock")
    .optional()
    .isBoolean()
    .withMessage("inStock must be a boolean"),
];

// ----- Result handler -----

/** Reads validation results and short-circuits with 400 on failure */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

// ----- Exported middleware chains -----

module.exports = {
  validateCreate: [...createRules, handleValidationErrors],
  validateUpdate: [...updateRules, handleValidationErrors],
};
