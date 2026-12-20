const User = require("../models/users")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
    try {
        const {
            username,
            email,
            password
        } = req.body;
        const existingUser = await User.findOne({
            $or: [{
                email: email
            }, {
                username: username
            }]
        });
        if (existingUser) {
            alert("Username or Email already exists");
            return res.status(400).json({
                msg: "Username or Email already exists"
            });
        }

        const hashedPass = await bcrypt.hash(password, 10)

        const user = await User.create({
            username,
            email,
            password: hashedPass
        });
        alert("User Created Successfully");
        res.status(200).json({
            msg: "User Created Successfully"
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            msg: "Server error"
        });
    }
}

async function login(req, res) {
    const {
        email,
        password
    } = req.body;

    const user = await User.findOne({
        email
    });

    if (!user) {
        alert("No user Found, Register First");
        return res.status(400).json({
            msg: "No user found , Register First"
        });
    }

    const compared = await bcrypt.compare(password, user.password)

    if (compared === false) {
        return res.status(404).json({
            msg: "Invalid Password"
        });
    }

    const token = jwt.sign({
            id: user._id
        },
        process.env.JWT_SECRET, {
            expiresIn: "7d"
        });

    return res.status(200).json({
        msg: "Login successful",
        token:token
    });

}

module.exports = {
    registerUser,
    login
}