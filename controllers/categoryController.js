const { body, validationResult } = require("express-validator");
const db = require("../db/queries");

// 1. Validation Rules for Category
const validateCategory = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Category name is required.")
    .escape(),
  body("description").trim().escape()
];

// 2. GET: List All Categories
async function getCategoryList(req, res) {
  const categories = await db.getAllCategories();
  res.render("categoryList", { title: "Categories", categories });
}

// 3. GET: Category Detail (Items in Category)
async function getCategoryDetail(req, res) {
  const categoryId = req.params.id;
  const items = await db.getItemsByCategoryId(categoryId);
  res.render("categoryDetail", { title: "Category Items", items });
}

// 4. GET: Create Category Form
async function getCategoryCreateGet(req, res) {
  res.render("categoryForm", {
    title: "Add New Category",
    errors: [],
    category: {}
  });
}

// 5. POST: Create New Category
async function getCategoryCreatePost(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.render("categoryForm", {
      title: "Add New Category",
      errors: errors.array(),
      category: req.body
    });
  }

  const { name, description } = req.body;
  await db.insertCategory(name, description);
  res.redirect("/");
}

// 6. POST: Delete Category
async function deleteCategoryPost(req, res) {
  const { id } = req.params;
  await db.deleteCategoryById(id);
  res.redirect("/");
}

module.exports = {
  validateCategory,
  getCategoryList,
  getCategoryDetail,
  getCategoryCreateGet,
  getCategoryCreatePost,
  deleteCategoryPost
};