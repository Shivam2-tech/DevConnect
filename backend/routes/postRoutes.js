const postController=require("../controllers/postController");
const express=require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router=express.Router();

router.post("/posts",authMiddleware,postController.createPost);
router.get("/posts",authMiddleware,postController.getPosts);
router.delete("/posts/:id",authMiddleware,postController.deletePost);
router.put("/posts/:id",authMiddleware,postController.updatePost);
router.post("/posts/:id/like",authMiddleware,postController.likePost)

module.exports=router;