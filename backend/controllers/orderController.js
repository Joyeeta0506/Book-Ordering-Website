const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
    try {
        const { orderItems, shippingAddress, totalPrice } = req.body;
        // req.user.id auth middleware se aayega
        const order = await Order.create({
            user: req.user.id,
            orderItems,
            shippingAddress,
            totalPrice
        });
        res.status(201).json({ success: true, order });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

exports.getMyOrders = async (req, res) => {
    try {
        // req.user middleware se aa raha hai
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, orders });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get ALL orders (Admin Only)
exports.getAllOrders = async (req, res) => {
    try {
        // .populate('user', 'name email') se user ki details bhi mil jayengi
        const orders = await Order.find()
            .populate('user', 'name email') 
            .sort({ createdAt: -1 });
            
        res.status(200).json({ success: true, count: orders.length, orders });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Order Status (Admin Only)
exports.updateOrderStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });

        order.orderStatus = req.body.status; // e.g., 'Shipped', 'Delivered'
        await order.save();

        res.status(200).json({ success: true, message: "Status Updated", order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};