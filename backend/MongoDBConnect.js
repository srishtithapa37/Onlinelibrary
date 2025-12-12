const mongoose = require('mongoose');

const MONG_URI = 'mongodb://localhost:27017/BooksData'; 

const connectDB = async () => {
    try {
        await mongoose.connect(MONG_URI);
        console.log('Connected to MongoDB Successfully');
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
    }
};

module.exports = connectDB;