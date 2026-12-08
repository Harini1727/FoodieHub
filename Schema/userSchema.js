const mongoose = require("mongoose");

let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        minlength:[3,"Atleast 3 characters needed"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[8,"Minimum 8 characters required"]
    }
},{timestamps:true})

let userModel = mongoose.model("Users",userSchema);

module.exports = userModel;