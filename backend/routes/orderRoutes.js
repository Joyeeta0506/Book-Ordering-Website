const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

// Route: POST /api/orders (Order create karne ke liye)
router.post('/', protect, createOrder);

// Route: GET /api/orders/myorders (Login user ke orders dekhne ke liye)
router.get('/myorders', protect, getMyOrders); // Use protect here
router.get('/admin/all',  getAllOrders);
router.put('/admin/:id', updateOrderStatus);
module.exports = router;