const express = require("express");
const authMiddleware = require("../middleware/Auth.js");
const { addToCart, getCartItems, updateQuantity, removeFromCart } = require("../controllers/cartController.js");
const router = express.Router();

router.post("/", authMiddleware, addToCart);
router.get("/", authMiddleware, getCartItems);
router.patch("/update-quantity", authMiddleware, updateQuantity);
router.delete("/:productId", authMiddleware, removeFromCart);

module.exports = router;