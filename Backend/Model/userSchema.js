let mongoose = require('mongoose');//import mongoose module
const userSchema = new mongoose.Schema({//create schema
    name:{ type:String,required:true},//name field
    email:{type:String,required:true,lowercase:true,unique:true},//email field
    password:{type:String,required:true},//password field   
    isAdmin:{type:Boolean,default:true}},//isAdmin field
    {timestamps:true}//timestamps option
);
module.exports = mongoose.model('User',userSchema)//export user model