const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    age: { type: Number, required: true },
    ticketNumber: { type: Number, required: true },
    coaches: { type: Number, required: true }
});

module.exports = mongoose.model("User", userSchema);