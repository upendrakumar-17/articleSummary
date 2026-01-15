const mongoose = require("mongoose");
const schema = mongoose.Schema;

const userSchema = new schema({
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address']
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    createdOn: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", userSchema);
