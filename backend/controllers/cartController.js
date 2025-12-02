const { default: Cart } = require("../models/Cart");
const Product = require("../models/Product");
const userModel = require("../models/user");

const addToCart = async (req, res) => {
    try {
        // Check if req.user exists
        if (!req.user || !req.user.id) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const userId = req.user.id;
        const { productId, quantity = 1 } = req.body;

        // Validate input
        if (!productId) {
            return res.status(400).json({ message: "Product ID is required" });
        }

        // Find product
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Find user
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Check if item already exists in cart
        const existingItemIndex = user.cart.findIndex(
            (item) => item.product.toString() === productId
        );

        if (existingItemIndex !== -1) {
            // If exists, update quantity
            user.cart[existingItemIndex].quantity += quantity;
        } else {
            // If not, push new item
            user.cart.push({ product: productId, quantity });
        }

        await user.save();

        res.status(200).json({
            message: "Product added to cart",
            cart: user.cart,
        });
    } catch (err) {
        console.error("Add to cart error:", err);
        res.status(500).json({
            message: "Server error",
            error: err.message,
        });
    }
};

const getCartItems = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await userModel.findById(userId).populate("cart.product");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user.cart); // This will return cart with product details
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};


const updateQuantity = async (req, res) => {
    try {
        const { productId, delta } = req.body;
        const user = await userModel.findById(req.user.id);

        const item = user.cart.find(
            (item) => item.product.toString() === productId
        );

        if (item) {
            item.quantity = Math.max(item.quantity + delta, 1);
            await user.save();
            res.json({ message: "Quantity updated", cart: user.cart });
        } else {
            res.status(404).json({ message: "Product not found in cart" });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

const removeFromCart = async (req, res) => {
    const userId = req.user.id;
    const productId = req.params.productId;

    try {
        const user = await userModel.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        user.cart = user.cart.filter(
            (item) => item.product.toString() !== productId
        );

        await user.save();
        res.status(200).json({ message: "Item removed from cart", cart: user.cart });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};


module.exports = { addToCart, getCartItems, updateQuantity, removeFromCart };
