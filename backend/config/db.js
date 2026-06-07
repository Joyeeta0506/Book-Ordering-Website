const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User'); 

const DB_URI = "mongodb+srv://joyeetakarmakar0506_db_user:Joyeeta890@cluster0.fmxfmu8.mongodb.net/BookStore?retryWrites=true&w=majority&appName=Cluster0";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(DB_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);

        // Admin creation logic
        const adminEmail = 'admin@gmail.com';
        const adminExists = await User.findOne({ email: adminEmail });

        if (adminExists) {
            console.log("Admin already exists. Skipping creation...");
            // Yahan process.exit() nahi likhna hai, warna server band ho jayega
        } else {
            // Password hash karna zaroori hai
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);

            await User.create({
                name: 'Super Admin',
                email: adminEmail,
                password: hashedPassword,
                role: 'admin'
            });

            console.log("Admin Created Successfully!");
        }

    } catch (error) {
        console.error(`Error: ${error.message}`);
        // Agar connection fail ho jaye tabhi exit karein (Optional)
        process.exit(1); 
    }
};

module.exports = connectDB;