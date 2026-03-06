const express = require("express"); // authroutes.js

const router = express.Router();
const User = require("../models/user");
// Middleware protected dashboard.
router.post("/register", async (req,res)=>{

    const {username,password} = req.body;

    const user = new User(username,password);

    await user.register();

    res.send("User registered successfully");
});
// Finalizing logout logic.

router.post("/login", async (req,res)=>{

    const {username,password} = req.body;

    const user = new User(username,password);

    const result = await user.login();

    if(result){
        req.session.user = username;
        res.send("Login successful");
    }
    else{
        res.send("Invalid credentials");
    }
});
// Finalizing dashboard protection.
router.get("/dashboard",(req,res)=>{

    if(req.session.user){
        res.send("Welcome " + req.session.user);
    }
    else{
        res.send("Please login first");
    }

});

router.get("/logout",(req,res)=>{

    req.session.destroy();

    res.send("Logout successful");

});

module.exports = router;