const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true,
    },
    description: String,
    price: {
        type: Number,
    },
    thumbnail: String,
    category: {
        type: String,
    },
    brand: {
        type: String,
    },
    stock: {
        type: Number,
        default: 0,
    },
    rating: {
        type: Number,
        default: 0,
    },
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
