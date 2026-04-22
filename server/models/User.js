const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 8 },
    createdAt: { type: Date, default: Date.now }
});

// Hash before save - never store plaintext passwords
UserSchema.pre('save', async function() {
    if (!this.isModified('password')) return;
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
});

// Helper method for login comparison
UserSchema.methods.matchPassword = async function(entered) {
    return await bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model('User', UserSchema);
