const Book = require('../models/Book');
const Category = require('../models/Category');
const Order = require('../models/Order');
const User = require('../models/User');
exports.addBook = async (req, res) => {
    try {
        const { title, author, price, category, stock, description, isBestseller } = req.body;
        
        const book = await Book.create({
            title, author, price, category, stock, description,
            isBestseller: isBestseller === 'true', // FormData se string aati hai, use boolean banaya
            image: req.file.filename 
        });
        res.status(201).json({ success: true, data: book });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
// @desc    Get All Books
// @route   GET /api/admin/books
exports.getBooks = async (req, res) => {
    try {
        const books = await Book.find().populate('category', 'name');
        res.status(200).json({ success: true, data: books });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Add Category
// @route   POST /api/admin/category
exports.addCategory = async (req, res) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json({ success: true, data: category });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

exports.getCategories = async (req, res) => {
    const categories = await Category.find();
    res.json(categories);
};

exports.getDashboardStats = async (req, res) => {
    try {
        // 1. Saari counts ek saath nikaalein
        const totalBooks = await Book.countDocuments();
        const totalCategories = await Category.countDocuments();
        const totalOrders = await Order.countDocuments();
        const totalUsers = await User.countDocuments();

        // 2. Total Revenue calculate karein (Order model ke totalPrice ka sum)
        const revenue = await Order.aggregate([
            { $group: { _id: null, total: { $sum: "$totalPrice" } } }
        ]);
        const totalRevenue = revenue.length > 0 ? revenue[0].total : 0;

        // 3. Recently added 5 books nikaalein (Category populate karke)
        const recentBooks = await Book.find()
            .populate('category')
            .sort({ createdAt: -1 })
            .limit(5);

        // 4. Bestsellers (Example: Wo books jinki rating 4 se upar ho)
        const bestsellers = await Book.countDocuments({ rating: { $gte: 4 } });

        res.status(200).json({
            success: true,
            stats: {
                totalBooks,
                totalCategories,
                totalOrders,
                totalRevenue,
                totalUsers,
                bestsellers
            },
            recentBooks
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// controllers/bookController.js (Ya jahan aapne getBooks likha hai)

exports.getBookById = async (req, res) => {
    try {
        // ID ke basis par book dhundna aur category ka naam bhi laana
        const book = await Book.findById(req.params.id).populate('category', 'name');
        
        if (!book) {
            return res.status(404).json({ success: false, message: "Book not found" });
        }
        
        res.status(200).json({ success: true, data: book });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};