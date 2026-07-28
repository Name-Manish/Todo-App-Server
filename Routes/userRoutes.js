const {register,login,logout,getProfile} = require("../Controllers/userControllers");
const authMiddleware = require("../Middleware/AuthMiddleware");

const express = require("express")
const router = express.Router();

router.get("/",(req,res)=>{
    res.send("hello");
})

router.post("/register",register);
router.post("/login",login);
router.post("/logout",logout);
// New Route
router.get("/profile", authMiddleware, getProfile);




module.exports = router;