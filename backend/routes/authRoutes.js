// const express = require('express');
// const { register, login, getUsers } = require('../controllers/authController');
// const { protect, isAdmin } = require('../middleware/authMiddleware');
// const router = express.Router();

// router.post('/register', register);
// router.post('/login', login);
// router.get('/users', protect, isAdmin, getUsers);

// module.exports = router;

const express = require('express');
const router = express.Router();

// 1. Controller se functions nikalein
const { register, login, getUsers } = require('../controllers/authController');

// 2. Middleware se functions nikalein 
const { protect, isAdmin } = require('../middleware/authMiddleware');

// Routes define karein
router.post('/register', register);
router.post('/login', login);

// LINE 8: Yahan check karein ki teeno functions (protect, isAdmin, getUsers) undefined nahi hain
router.get('/users', protect, isAdmin, getUsers);

module.exports = router;