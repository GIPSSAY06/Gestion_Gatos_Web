const User = require("../model/User.model");
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.registerUser = async (email,password)=>{
    const user = new User({email,password});
    return await user.save();
}


exports.loginUser = async (email,password)=>{
    const user = await User.findOne({email});
    if (!user || !(await user.comparePassword(password,user.password))){
        throw new Error("Credenciales Invalidas");
    }
    const token = exports.generateToken(user);
    return {token};
}


exports.generateToken = (user)=>{
    return jwt.sign({_id: user._id},process.env.JWT_KEY,{expiresIn:"130d"});
}