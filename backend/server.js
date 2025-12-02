const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const path = require("path");
const cookieParser = require("cookie-parser");
const userRoutes = require("./routes/userRoutes.js");
const cartRoutes = require('./routes/cartRoutes.js')
const orderRoutes = require('./routes/orderRoutes.js')
const productRoutes = require('./routes/productRoutes.js')



dotenv.config();
const app = express();
connectDB();

app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173", // your frontend
    credentials: true
}));
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));



// Example API routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use('/api/orders', orderRoutes)
app.use("/api/cart", cartRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
