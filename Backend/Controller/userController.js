let userModel = require('../Model/userSchema');//import user model
let bcrpyt = require('bcrypt');//import bcrypt module for password hashing
let jwt = require('jsonwebtoken');//import jsonwebtoken module for generating JWT tokens
const generateToken = (id) => {//function to generate JWT token
    return jwt.sign({id},process.env.jwt_secret,{expiresIn:"7d"});//sign the token with user id and secret key, set expiration time to 7 days
}
exports.registerUser = async (req,res)=>{//register user function
    try{//try block to handle errors
    const {name,email,password,isAdmin} = req.body;//destructure name,email,password and isAdmin from request body
    const existed = await userModel.findOne({email});//check if user with the same email already exists
    if(existed){
        return res.status(400).json({message:"User with this email already exists"});
    }
    const hashedPassword = await bcrpyt.hash(password,10);//hash the password with a salt of 10
    var userData = await userModel.create({name,email,password:hashedPassword,isAdmin:isAdmin||false //create new user with hashed password
});
res.status(201).json({message:"User registered successfully",user:userData})//send success response with user data
    }catch(err){
        res.status(500).json({message:"Error occurred while registering user"});    
}
}
exports.login = async (req,res)=>{//login user function
    try{//try block to handle errors
    const {email,password} = req.body;//destructure email and password from request body
    const user = await userModel.findOne({email});//find user by email
    if(!user){
        return res.status(400).json({message:"User not registered"});//if user not found, send error response
    }
    if (user && (await bcrpyt.compare(password,user.password))){//compare entered password with hashed password
        return res.status(201).json({message:"Login successful",user:user,token:generateToken(user._id)})//if password matches, send success response with user data and JWT token
    }
    return res.status(400).json({message:"Invalid email or password"});//if password doesn't match, send error response
    }catch(err){
        res.status(500).json({message:"Error occurred while logging in"});    
    }
};