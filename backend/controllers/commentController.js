const Comment = require("../models/Comment");

async function commentPost(req, res) {
    try {
        const userId = req.user.id;
        const postId = req.params.postId;
        const {
            content
        } = req.body;

        const comment = await Comment.create({
            author: userId,
            post: postId,
            content
        });

        res.status(201).json({
            msg: "Comment Posted",
            comment
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            msg: "Server error"
        });
    }
}

async function getComment(req, res) {
    try {
        const postId = req.params.postId;

        const comments = await Comment
            .find({
                post: postId
            })
            .populate("author", "username profilePicture");

        res.status(200).json(comments);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            msg: "Server error"
        });
    }
}

async function deleteComment(req, res) {
    try {
        const userId = req.user.id;
        const {
            postId,
            commentId
        } = req.params;

        const deletedComment = await Comment.findOneAndDelete({
            _id: commentId,
            post: postId,
            author: userId
        });

        if (!deletedComment) {
            return res.status(404).json({
                msg: "Comment not found or you are not the owner"
            });
        }

        return res.status(200).json({
            msg: "Comment deleted successfully",
            comment: deletedComment
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg: "Server error"
        });
    }
}

module.exports = {
    commentPost,
    getComment,
    deleteComment
};