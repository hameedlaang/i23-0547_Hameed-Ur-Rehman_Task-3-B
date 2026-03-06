const express = require("express");
const router = express.Router();
const User = require("../models/user");
const isAuthenticated = require("../middleware/authmiddleware");
// Auth Routes
// Register route
router.post("/register", async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = new User(username, password);
        await user.register();
        res.status(201).send("User registered successfully");
    } catch (err) {
        console.error(err);
        res.status(400).send("Username already exists or invalid input");
    }
});

// Login route
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = new User(username, password);
        const result = await user.login();
        if (result) {
            req.session.user = username;
            res.send("Login successful");
        } else {
            res.status(401).send("Invalid credentials");
        }
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

// Protected dashboard
router.get("/dashboard", isAuthenticated, (req, res) => {
    res.send(`Welcome ${req.session.user}`);
});
// Logout Logic

router.get("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).send("Logout failed");
        res.send("Logout successful");
    });
});

module.exports = router;