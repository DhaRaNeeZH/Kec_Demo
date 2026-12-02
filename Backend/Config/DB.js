let mongoose = require('mongoose');//import mongoose module
const connectDB = async () => {//function to connect to database
await mongoose.connect("mongodb://localhost:27017/RDD")//connect to MongoDB
.then(() => {//if connection is successful
    console.log("Connected to MongoDB");//log message
}).catch((err) => {//if connection fails
    console.error("Error connecting to MongoDB:", err);//log error
});
};
module.exports = connectDB;//export connectDB function