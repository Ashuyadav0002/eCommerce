const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    quantity: { type: Number, default: 1 },
});

const userSchema = new mongoose.Schema(
    {
        password: { type: String, },
        role: {
            type: String,
            enum: ['User', 'admin'], // ✅ Add 'admin' to allowed values
            default: 'user',
        },
        status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
        name: { type: String, },
        email: { type: String, },
        phone: { type: String },
        address: { type: String, },
        city: { type: String, },
        postalCode: { type: String, },
        country: { type: String, },
        cart: [cartItemSchema],
    },
    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
