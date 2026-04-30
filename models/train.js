const mongoose = require("mongoose");

const trainSchema = new mongoose.Schema({
    trainName: {
        type: String,
        required: true,
        trim: true,
        immutable: true
    },
    time: { type: String, required: true },
    seatsLeft: Number
}, { timestamps: true });

module.exports = mongoose.model("Train", trainSchema);
