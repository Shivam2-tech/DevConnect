const User = require("../models/users");

async function updateProfile(req, res) {
    try {
        const userId = req.user.id;

        const {
            bio,
            profilePicture,
            location,
            skills
        } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            userId, {
                bio,
                profilePicture,
                location,
                skills
            }, {
                new: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                msg: "User not found"
            });
        }

        res.status(200).json({
            msg: "Profile updated successfully",
            user: updatedUser
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}

async function getProfile(req, res) {
    try {
        const userId = req.user.id;

        const showUser = await User.findById(userId).select("-password");

        res.json(showUser);
    } catch (error) {
        res.status(400).json(error)
    }
}

async function searchUsers(req, res) {
    try {
        const {
            q
        } = req.query;

        if (!q) {
            return res.status(400).json({
                msg: "Search query is required"
            });
        }

        const users = await User.find({
            $or: [{
                    username: {
                        $regex: q,
                        $options: "i"
                    }
                },
                {
                    email: {
                        $regex: q,
                        $options: "i"
                    }
                }
            ]
        }).select("-password");

        res.status(200).json(users);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}

async function getUser(req, res) {
    try {
        const userId = req.params.userId;

        const user = await User.findById(userId).select("-password");

        if (!user) {
            return res.status(404).json({
                msg: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}

module.exports = {
    updateProfile,
    getProfile,
    searchUsers,
    getUser
}