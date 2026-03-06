const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
// Advanced User class with password hashing
const UserModel = mongoose.model("users", userSchema);

class User {
    constructor(username, password) {
        this.username = username;
        this.password = password;
    }

    // Register user with hashed password
    async register() {
        const hashedPassword = await bcrypt.hash(this.password, 10);
        const user = new UserModel({
            username: this.username,
            password: hashedPassword
        });
        await user.save();
    }

    // Login user by comparing hashed passwords
    async login() {
        const user = await UserModel.findOne({ username: this.username });
        if (!user) return false;
        const match = await bcrypt.compare(this.password, user.password);
        return match ? user : false;
    }
}

module.exports = User;