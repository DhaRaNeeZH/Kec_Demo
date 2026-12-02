var express = require('express');//import express module
var router = express.Router();//create a new router object
var {
    postproduct,
    getproduct,
    getProductById,
    getProductByIdAndUpdate,
    getProductByIdAndDelete
    }=require('../Controller/productController');//import product controller //productController.js file contains the logic for handling product operations
var { authMiddleware, adminMiddleware } = require('../Middleware/authMiddleware');//import auth middleware //authMiddleware.js file contains the logic for authentication and authorization
router.post('/',authMiddleware,adminMiddleware,postproduct);//route for creating a new product, only accessible to authenticated admin users
router.get('/',getproduct);//route for retrieving all products, accessible to all users
router.get('/:id',getProductById);//route for retrieving a specific product by its ID, accessible to all users
router.put('/:id',authMiddleware,adminMiddleware,getProductByIdAndUpdate);//route for updating a specific product by its ID, only accessible to authenticated admin users
router.delete('/:id',authMiddleware,adminMiddleware,getProductByIdAndDelete);//route for deleting a specific product by its ID, only accessible to authenticated admin users

module.exports = router