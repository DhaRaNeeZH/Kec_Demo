var express = require('express');//import express module
var router = express.Router();//create a new router object
let {registerUser,login} = require('../Controller/userController');//import user controller //userController.js file contains the logic for handling user registration
router.post("/register",registerUser);//define a route for user registration, which will call the registerUser function from the userController when a POST request is made to the /register endpoint
router.post("/login",login);//define a route for user login, which will call the login function from the userController when a POST request is made to the /login endpoint
module.exports=router