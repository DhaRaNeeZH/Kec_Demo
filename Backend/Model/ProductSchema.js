let mongoose = require('mongoose');//import mongoose module
const productSchema = new mongoose.Schema({//create schema
    name:{type:String,required:true,trim:true},//name field
    description:{type:String,required:true,lowercase:true},//description field
    price:{type:Number,required:true,min:0},//price field
    stock:{type:Number,required:true,min:0,default:0},//stock field
    image:{type:String,required:true},//image field
},{timestamps:true});//timestamps option

module.exports = mongoose.model('Product', productSchema);//export product model