const authMiddleware = require("../middleware/authMiddleware");
const {
    commentPost,
    getComment,
    deleteComment
} = require("../controllers/commentController");
const express = require("express");
const router = express.Router();

router.post("/:postId", authMiddleware, commentPost);
router.get("/:postId", getComment);
router.delete("/:postId/comment/:commentId", authMiddleware, deleteComment)

module.exports = router;