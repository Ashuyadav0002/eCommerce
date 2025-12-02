const { default: Order } = require("../models/Order");


const createOrder = async (req, res) => {

    try {

        const { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;

        // ✅ Flatten if it's nested
        const flatOrderItems = Array.isArray(orderItems[0]) ? orderItems[0] : orderItems;

        if (!flatOrderItems || flatOrderItems.length === 0) {
            return res.status(400).json({ message: "No order items" });
        }

        const order = new Order({
            user: req.user.id,
            orderItems: flatOrderItems.map(item => ({
                product: item.product._id || item.product, // just in case
                quantity: item.quantity,
            })),
            shippingAddress,
            paymentMethod,
            totalPrice,
        });

        const createdOrder = await order.save();

        res.status(201).json(createdOrder);
    } catch (err) {
        console.warn("Order creation failed:", err);
        res.status(500).json({ message: "Server error while creating order" });
    }
}

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email phone").populate("orderItems.product", "title thumbnail price")
            .sort({ createdAt: -1 });

        res.status(200).json(orders);
    } catch (err) {
        console.error("Failed to fetch orders:", err);
        res.status(500).json({ message: "Server error while fetching orders" });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { status, isPaid, paymentMethod } = req.body;

        const updated = await Order.findByIdAndUpdate(
            req.params.id,
            { status, isPaid, paymentMethod },
            { new: true }
        );

        res.status(200).json(updated);
    } catch (err) {
        res.status(500).json({ message: "Failed to update order" });
    }
};

const getOrdersByUser = async (req, res) => {
    try {
        const userId = req.params.userId;

        const orders = await Order.find({ user: userId })
            .populate("user", "name email phone")
            .populate("orderItems.product", "title price thumbnail")
            .sort({ createdAt: -1 });

        res.status(200).json(orders);
    } catch (error) {
        console.error("Failed to get user orders:", error);
        res.status(500).json({ message: "Server error" });
    }
};

const getTotalSales = async (req, res) => {
    try {
        const result = await Order.aggregate([
            { $match: { isPaid: true } }, // Only paid orders
            { $group: { _id: null, totalSales: { $sum: "$totalPrice" } } },
        ]);

        const totalSales = result[0]?.totalSales || 0;
        res.status(200).json({ totalSales });
    } catch (error) {
        console.error("Error calculating total sales:", error.message);
        res.status(500).json({ message: "Server error" });
    }
};

const getTotalOrders = async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();
        res.status(200).json({ totalOrders });
    } catch (error) {
        console.error("Failed to fetch total orders:", error);
        res.status(500).json({ message: "Server error" });
    }
};

const getRecentOrders = async (req, res) => {
    try {
        const recentOrders = await Order.find()
            .sort({ createdAt: -1 }) // Most recent first
            .limit(5) // Get last 5 orders
            .populate("user", "name email phone") // Populate basic user info
            .populate("orderItems.product", "title price"); // Optional: populate product info

        res.status(200).json(recentOrders);
    } catch (error) {
        console.error("Error fetching recent orders:", error);
        res.status(500).json({ message: "Server error" });
    }
};

const getSalesData = async (req, res) => {
    const { filter } = req.query;

    try {
        let chartData;
        let totalSales = 0;

        const orders = await Order.find({ isPaid: true });

        if (filter === "weekly") {
            const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
            chartData = days.map((day) => {
                const daySales = orders
                    .filter(
                        (order) => new Date(order.createdAt).getDay() === days.indexOf(day)
                    )
                    .reduce((sum, o) => sum + o.totalPrice, 0);
                return { day, sales: daySales };
            });
        } else {
            const months = [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
            ];
            chartData = months.map((month, idx) => {
                const monthlySales = orders
                    .filter(
                        (order) => new Date(order.createdAt).getMonth() === idx
                    )
                    .reduce((sum, o) => sum + o.totalPrice, 0);
                return { month, sales: monthlySales };
            });
        }

        totalSales = orders.reduce((acc, order) => acc + order.totalPrice, 0);

        res.json({ chartData, totalSales });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to get sales data" });
    }
};




module.exports = { createOrder, getAllOrders, updateOrderStatus, getOrdersByUser, getTotalSales, getTotalOrders, getRecentOrders, getSalesData };
