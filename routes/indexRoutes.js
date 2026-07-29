const { Router } = require("express");
const categoryController = require("../controllers/categoryController");
const itemController = require("../controllers/itemController");

const router = Router();

// --- Category Routes ---
router.get("/", categoryController.getCategoryList);
router.get("/category/new", categoryController.getCategoryCreateGet);
router.post("/category/new", categoryController.getCategoryCreatePost);
router.get("/category/:id", categoryController.getCategoryDetail);
router.post("/category/:id/delete", categoryController.deleteCategoryPost);

// --- Item Routes ---
// Create
router.get("/item/new", itemController.getItemCreateGet);
router.post("/item/new", itemController.validateItem, itemController.getItemCreatePost);

// Update
router.get("/item/:id/edit", itemController.getItemUpdateGet);
router.post("/item/:id/edit", itemController.validateItem, itemController.getItemUpdatePost);

// Delete
router.post("/item/:id/delete", itemController.deleteItemPost);

module.exports = router;