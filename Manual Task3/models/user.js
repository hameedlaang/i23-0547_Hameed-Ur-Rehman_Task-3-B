const mongoose = require("mongoose"); // user logic

const userSchema = new mongoose.Schema({
    username: String,
    password: String
});

const UserModel = mongoose.model("users", userSchema);
// User class for registration and login
class User {

    constructor(username,password){
        this.username = username;
        this.password = password;
    }

    async register(){
        const user = new UserModel({
            username:this.username,
            password:this.password
        });

        await user.save();
    }

    async login(){
        return await UserModel.findOne({
            username:this.username,
            password:this.password
        });
    }
}

module.exports = User;