let express = require('express');//import express module
let cors = require('cors');//import cors middleware
let userRoute = require('./Routing/userRouting');//import user routing
let productRoute = require('./Routing/productRouter');//import product routing
let cartRoute = require('./Routing/cartRouter');//import cart routing
let database = require('./Config/DB');//import database connection
var env = require("dotenv");
var port = 3000;//set port number
env.config();
let server = express();//create express server
server.use(cors());
server.use(express.json());
database();
server.use(cors({
    origin:'http://localhost:5173',//allow requests from this origin
    credentials:true,//allow credentials
}));
server.use('/auth',userRoute);//import user routing
server.use('/product',productRoute);//import product routing
server.use('/cart',cartRoute);

// mongoose.connect("mongodb://localhost:27017/RDD")
// .then(() => {//connect to MongoDB
//     console.log("Connected to MongoDB");//log message
// })
// .catch((err) => {//catch error
//     console.error("Error connecting to MongoDB:", err);//log error
// });
// //api 1
// server.get("/", (req, res) => {//create route
//     res.status(200).send("Welcome, Dharaneesh!");//send response
// });
// //api 2
// server.get("/home", (req, res) => {//create route
//     res.status(200).send("Hello Everyone, I am Dharaneesh!");//send response
// });
// //api 3
// server.get("/about", (req, res) => {//create route
//     res.status(200).send({education: "BSc Information Technology and MCA"});//send response
// });
// //api 4
// server.get("/contact", (req, res) => {//create route
//     res.status(200).send("Contact: rddharaneesh@gmail.com ");//send response
// }); 
// server.use((req, res) => {//handle 404 error
//     res.status(404).send("Page not found");//send response
// });
server.listen(port, () => {//log message
    console.log("Server is running on port " + port);//log message
});
