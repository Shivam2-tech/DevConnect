const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.put("/profile", authMiddleware, userController.updateProfile);
router.get("/profile", authMiddleware, userController.getProfile)
router.get("/search", authMiddleware, userController.searchUsers)
router.get("/:userId", authMiddleware, userController.getUser)

module.exports = router;