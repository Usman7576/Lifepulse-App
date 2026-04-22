require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');

async function test() {
    await connectDB();
    try {
        const user = new User({ name: 'Test', email: 'crash@test.com', password: 'password123' });
        await user.save();
        console.log("Success");
    } catch(err) {
        console.error("Test Error:", err);
    }
    process.exit(0);
}
test();
