const express = require("express"); // server.js
const mongoose = require("mongoose");
const session = require("express-session");

const authRoutes = require("./routes/authroutes");

const app = express();

app.use(express.json());

app.use(session({
    secret: "secret",
    resave: false,
    saveUninitialized: true
}));

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(()=>console.log("MongoDB Connected"));

app.use("/", authRoutes);

app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});