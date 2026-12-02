let mongoose = require('mongoose');//import mongoose module
const cartSchema = new mongoose.Schema({//create schema
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
        unique:true
    },
        items:[{
        product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
        quantity:{type:Number,required:true,min:1}
    }],//items field
},{timestamps:true});//timestamps option

module.exports = mongoose.model('Cart', cartSchema);//export cart model