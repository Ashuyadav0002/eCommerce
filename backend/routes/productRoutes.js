const express = require("express");
const { postProduct, getAllProducts, editProduct, deleteProduct, getProductById } = require("../controllers/productController.js");
const upload = require("../middleware/uploads.js");
const router = express.Router();

// Create
router.post("/", upload.single("thumbnail"), postProduct);
router.get("/", getAllProducts);
router.put("/:id", upload.single("thumbnail"), editProduct);
router.delete("/:id", deleteProduct);
router.get("/:id", getProductById);


module.exports = router;
