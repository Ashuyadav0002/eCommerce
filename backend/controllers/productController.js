const Product = require("../models/Product.js");
const fs = require('fs')
const path = require("path");

// POST /api/products
const postProduct = async (req, res) => {
    try {
        const { name, category, price, stock, description, brand } = req.body;
        const imagePath = req.file ? `/uploads/${req.file.filename}` : "";

        const product = await Product.create({
            title: name,
            category,
            price,
            brand,
            stock,
            description,
            thumbnail: imagePath,
        });

        res.status(201).json({ message: "Post Successfully", product: product });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find(); // optionally use .sort({ createdAt: -1 }) if needed
        res.status(200).json(products);
    } catch (error) {
        console.error("Error fetching products:", error.message);
        res.status(500).json({ message: "Server Error" });
    }
};

// PATCH or PUT /api/products/:id
const editProduct = async (req, res) => {
    try {
        const productId = req.params.id;

        const existingProduct = await Product.findById(productId);
        if (!existingProduct) {
            return res.status(404).json({ error: "Product not found" });
        }

        existingProduct.name = req.body.name || existingProduct.name;
        existingProduct.title = req.body.name || existingProduct.title; // alias
        existingProduct.category = req.body.category || existingProduct.category;
        existingProduct.brand = req.body.brand || existingProduct.brand; // ✅ NEW
        existingProduct.price = req.body.price || existingProduct.price;
        existingProduct.stock = req.body.stock || existingProduct.stock;
        existingProduct.description = req.body.description || existingProduct.description;


        // Handle new thumbnail if uploaded
        if (req.file) {
            // Delete old image if it exists
            if (existingProduct.thumbnail) {
                const oldPath = path.join(__dirname, "..", existingProduct.thumbnail);
                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath);
                }
            }

            // Save new image path
            existingProduct.thumbnail = `/uploads/${req.file.filename}`;
            existingProduct.image = `/uploads/${req.file.filename}`; // alias
        }

        const updatedProduct = await existingProduct.save();

        res.status(200).json(updatedProduct);
    } catch (error) {
        console.error("Error updating product:", error);
        res.status(500).json({ error: "Server error while updating product" });
    }
};


const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) return res.status(404).json({ error: "Product not found" });

        // Remove thumbnail image if exists
        if (product.thumbnail) {
            const imagePath = path.join(__dirname, "..", product.thumbnail);
            fs.existsSync(imagePath) && fs.unlinkSync(imagePath);
        }

        await Product.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: "Product deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete product" });
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) return res.status(404).json({ message: "Product not found" });

        res.status(200).json(product);
    } catch (err) {
        console.error("Error getting product by ID:", err);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = {
    postProduct, getAllProducts, editProduct, deleteProduct, getProductById,
};
