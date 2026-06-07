const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const { addBook, getBooks, addCategory, getCategories, getDashboardStats, getBookById } = require('../controllers/adminController');
const { login } = require('../controllers/authController');

// Multer Storage Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Images is folder mein jayengi
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
    }
});

const upload = multer({ storage: storage });

// Route update: upload.single('image') add kiya
// routes/adminRoutes.js
// Pehle multer middleware aayega, phir controller
router.post('/books', upload.single('image'), addBook);
router.get('/books', getBooks);
router.post('/categories', addCategory);
router.get('/categories', getCategories);
router.get('/dashboard-stats', getDashboardStats);
router.post('/admin-login', login);
router.get('/books/:id', getBookById);

module.exports = router;