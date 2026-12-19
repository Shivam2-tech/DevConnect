const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    bio: {
        type: String,
        default: ""
    },

    profilePicture: {
        type: String,
        default: ""
    },

    location: {
        type: String,
        default: ""
    },

    skills: {
        type: [String],
        default: []
    }
});

module.exports = mongoose.model("user", userSchema)