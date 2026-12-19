const Connection = require("../models/Connection");
const User = require("../models/users");

async function sendRequest(req, res) {
    try {
        const sender = req.user.id;
        const receiver = req.params.userId;

        if (sender === receiver) {
            return res.status(400).json({
                msg: "Can't send connection to yourself"
            });
        }

        const user = await User.findById(receiver);

        if (!user) {
            return res.status(404).json({
                msg: "User not found"
            });
        }

        const existingConnection = await Connection.findOne({
            $or: [{
                    sender: sender,
                    receiver: receiver
                },
                {
                    sender: receiver,
                    receiver: sender
                }
            ]
        });

        if (existingConnection) {
            return res.status(400).json({
                msg: "Connection already exists"
            });
        }

        const connection = await Connection.create({
            sender,
            receiver
        });

        res.status(201).json({
            msg: "Connection request sent",
            connection
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}

async function getRequest(req, res) {
    try {
        const userId = req.user.id;

        const requests = await Connection.find({
            receiver: userId,
            status: "pending"
        }).populate("sender", "username profilePicture bio");

        res.status(200).json(requests);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}
async function acceptRequest(req, res) {
    try {
        const connectionId = req.params.connectionId;
        const userId = req.user.id;

        const connection = await Connection.findOne({
            _id: connectionId,
            receiver: userId,
            status: "pending"
        });

        if (!connection) {
            return res.status(404).json({
                msg: "Request not found or you are not authorized"
            });
        }

        connection.status = "accepted";
        await connection.save();
        res.status(200).json({
            msg: "Connection accepted",
            connection
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}

async function rejectRequest(req, res) {
    try {
        const connectionId = req.params.connectionId;
        const userId = req.user.id;

        const deleted = await Connection.findOneAndDelete({
            _id: connectionId,
            receiver: userId,
            status: "pending"
        });

        if (!deleted) {
            return res.status(404).json({
                msg: "Request not found or you are not authorized"
            });
        }

        res.status(200).json({
            msg: "Connection request rejected"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}
async function getConnections(req, res) {
    try {
        const userId = req.user.id;

        const connections = await Connection.find({
                $or: [{
                        sender: userId,
                        status: "accepted"
                    },
                    {
                        receiver: userId,
                        status: "accepted"
                    }
                ]
            })
            .populate("sender", "username profilePicture bio")
            .populate("receiver", "username profilePicture bio");

        res.status(200).json(connections);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}

module.exports = {
    sendRequest,
    getRequest,
    acceptRequest,
    rejectRequest,
    getConnections
};