const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const authRoutes = require("./routes/authRoutes");
// MongoDB Connection Logic
const app = express();
app.use(express.json());

// Session setup with better security
app.use(session({
    secret: "supersecretkey",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, httpOnly: true } // set secure:true in production
}));

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error(err));

app.use("/", authRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));