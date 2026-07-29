const { body, validationResult } = require("express-validator");
const db = require("../db/queries");

// 1. Validation & Sanitization Middleware
const validateItem = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Item name is required.")
    .escape(),
  body("description").trim().escape(),
  body("price")
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number."),
  body("number_in_stock")
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative integer."),
  body("category_id")
    .isInt()
    .withMessage("Valid category selection required.")
];

// 2. GET: Render Create Item Form
async function getItemCreateGet(req, res) {
  const categories = await db.getAllCategories();
  res.render("itemForm", {
    title: "Add New Item",
    categories,
    errors: [],
    item: {}
  });
}

// 3. POST: Create New Item (With Validation Check)
async function getItemCreatePost(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const categories = await db.getAllCategories();
    return res.render("itemForm", {
      title: "Add New Item",
      categories,
      errors: errors.array(),
      item: req.body
    });
  }

  const { name, description, price, number_in_stock, category_id } = req.body;
  await db.insertItem(name, description, price, number_in_stock, category_id);
  res.redirect(`/category/${category_id}`);
}

// 4. GET: Render Edit Item Form
async function getItemUpdateGet(req, res) {
  const { id } = req.params;
  const item = await db.getItemById(id);
  const categories = await db.getAllCategories();

  res.render("itemUpdateForm", {
    title: `Edit ${item.name}`,
    item,
    categories,
    errors: []
  });
}

// 5. POST: Update Existing Item
async function getItemUpdatePost(req, res) {
  const { id } = req.params;
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const categories = await db.getAllCategories();
    return res.render("itemUpdateForm", {
      title: "Edit Item",
      item: { ...req.body, id },
      categories,
      errors: errors.array()
    });
  }

  const { name, description, price, number_in_stock, category_id } = req.body;
  await db.updateItem(id, name, description, price, number_in_stock, category_id);
  res.redirect(`/category/${category_id}`);
}

// 6. POST: Delete Item
async function deleteItemPost(req, res) {
  const { id } = req.params;
  await db.deleteItemById(id);
  res.redirect("back");
}

module.exports = {
  validateItem,
  getItemCreateGet,
  getItemCreatePost,
  getItemUpdateGet,
  getItemUpdatePost,
  deleteItemPost
};