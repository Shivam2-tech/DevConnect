const mongoose = require("mongoose");

const connectionSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    status: {
        type: String,
        enum: ["pending", "accepted"],
        default: "pending"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Connection", connectionSchema);