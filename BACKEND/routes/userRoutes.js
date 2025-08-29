const express = require("express");
const router = express.Router();
const { createUser, getAllUsers } = require("../controllers/userController");
const User = require("../models/User");


// Create user route
router.post("/", createUser);

router.get("/", getAllUsers);
router.get("/demo",(req,res)=>{
    res.send("hello from user routes")
})

    

module.exports = router;
