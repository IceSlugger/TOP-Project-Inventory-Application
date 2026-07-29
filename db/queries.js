const pool = require("./pool");

async function getAllCategories() {
  const { rows } = await pool.query("SELECT * FROM categories ORDER BY name ASC");
  return rows;
}

async function getItemsByCategoryId(categoryId) {
  const { rows } = await pool.query("SELECT * FROM items WHERE category_id = $1", [categoryId]);
  return rows;
}

// 1. Create Item
async function insertItem(name, description, price, stock, categoryId) {
  await pool.query(
    "INSERT INTO items (name, description, price, number_in_stock, category_id) VALUES ($1, $2, $3, $4, $5)",
    [name, description, price, stock, categoryId]
  );
}

// 2. Delete Item
async function deleteItemById(id) {
  await pool.query("DELETE FROM items WHERE id = $1", [id]);
}

// Fetch a single item by ID
async function getItemById(id) {
  const { rows } = await pool.query("SELECT * FROM items WHERE id = $1", [id]);
  return rows[0];
}

// Update an existing item
async function updateItem(id, name, description, price, stock, categoryId) {
  await pool.query(
    "UPDATE items SET name = $1, description = $2, price = $3, number_in_stock = $4, category_id = $5 WHERE id = $6",
    [name, description, price, stock, categoryId, id]
  );
}

async function insertCategory(name, description) {
  await pool.query(
    "INSERT INTO categories (name, description) VALUES ($1, $2)",
    [name, description]
  );
}

// Delete a category by ID (cascade will delete items in it)
async function deleteCategoryById(id) {
  await pool.query("DELETE FROM categories WHERE id = $1", [id]);
}

// Add a new category
async function insertCategory(name, description) {
  await pool.query(
    "INSERT INTO categories (name, description) VALUES ($1, $2)",
    [name, description]
  );
}

// Delete a category by ID (cascade will delete items inside it)
async function deleteCategoryById(id) {
  await pool.query("DELETE FROM categories WHERE id = $1", [id]);
}

module.exports = {
  getAllCategories,
  getItemsByCategoryId,
  insertItem,
  deleteItemById,
  getItemById,
  updateItem,
  insertCategory,
  deleteCategoryById
};