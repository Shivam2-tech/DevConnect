const express = require("express");
const router = express.Router();
const {
    sendRequest,
    getRequest,
    acceptRequest,
    rejectRequest,
    getConnections
} = require("../controllers/connectionController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/:userId", authMiddleware, sendRequest);
router.get("/requests", authMiddleware, getRequest)
router.put("/:connectionId/accept", authMiddleware, acceptRequest)
router.delete("/:connectionId/reject", authMiddleware, rejectRequest)
router.get("/", authMiddleware, getConnections)

module.exports = router;