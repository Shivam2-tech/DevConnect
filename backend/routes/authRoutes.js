const {registerUser,login}=require("../controllers/authController")
const express=require("express");
const authMiddleware=require("../middleware/authMiddleware")
const router=express.Router();

router.post("/register",registerUser);
router.post("/login",login)
router.get("/me",authMiddleware,(req,res)=>{
    res.json(req.user);
})

module.exports=router;