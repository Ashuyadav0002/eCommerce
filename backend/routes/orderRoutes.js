const express = require('express')
const router = express.Router();
const authMiddleware = require('../middleware/Auth.js')
const { createOrder, getAllOrders, updateOrderStatus, getOrdersByUser, getTotalSales, getTotalOrders, getRecentOrders, getSalesData } = require('../controllers/orderController.js')

 
router.post("/", authMiddleware, createOrder);
router.get("/", authMiddleware, getAllOrders);
router.patch("/:id", updateOrderStatus);
router.get("/total-sales", getTotalSales);
router.get("/total-orders", getTotalOrders);
router.get("/recent", getRecentOrders);
router.get("/sales-data", getSalesData);

router.get("/:userId", getOrdersByUser);


module.exports = router;