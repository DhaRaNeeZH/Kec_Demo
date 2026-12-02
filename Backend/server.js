// var let const
// //var - global scope
// //let const - local scope
// const a = 10;
// var b = "RD";
// a= 20; // This will throw an error because 'a' is a constant and cannot be reassigned
// console.log(a);

// function sum() {
//     return 10 + 20;
// }
// console.log(sum());

// arrow function
// const sum1 = () => {//arrow function  
//     console.log(1+2);//function body
// }
// sum1();

// const http = require('http');//import http module
// const server = http.createServer(
//     (req, res, next) => {//create server
//         res.write("Hello World");//write response
//         res.end();//end response
// });         
// server.listen(3000, () => {//listen on port 3000
//     console.log("Server is running on port 3000");//log message
// });

// var a = 10;
// if(a>18){//if condition
//     console.log("You are eligible to vote");//log message
// }
// else{
//     console.log("You are not eligible to vote");//log message
// }   
// //ternary operator
// (a>18)?console.log("You are eligible to vote"):console.log("You are not eligible to vote");


// const fetchdata = () => {//function to fetch data
    
//     try{
//         const response =await fetch("https://jsonplaceholder.typicode.com/posts")//fetch data from API
//     return await response.json(); //convert response to JSON
//     } catch {
//          return error;
// }
// }
// //async await
// const getData = async () => {//async function
//    var data = await fetchdata();//wait for fetchdata to complete
//    console.log(data);//log data
// }
// getData();  

// const fetchdata1 = async () => {//function to fetch data
//     return await fetch("https://dummyjson.com/posts")//fetch data from API
//     .then((res)=>{//convert response to JSON
//         return res.json();
//     })
//     .catch((err)=>{//catch error
//         return err;
//     })
// }

// //async await
// const getData=async()=>{//async function
//   var data= await fetchdata1();//wait for fetchdata to complete
//   console.log(data)//log data
// }
// getData();

// //array methods
// var arr = [1,2,3,4,5];//array
// //1. map
// arr.map((e) => {//map is used to iterate over an array and perform a function on each element
//     console.log(e);//log each element
// })
// //2. slice
// var arr1 = arr.slice(1,4);//slice is used to extract a portion of an array and return a new array
// console.log(arr1);
// //3. filter
// var arr2 = arr.filter((e) => {//filter is used to create a new array with all elements that pass the test implemented by the provided function
//     return e%2!=0;//return odd numbers
// })
// console.log(arr2);
// //4. find
// var arr3 = arr.find((e) => {//find is used to return the first element in the array that satisfies the provided testing function
//     return e%2!=0;//return first odd number
// })
// console.log(arr3);


// fetch only first 10 data from api and view only product title and price

// const fetchapi = async () => {//function to fetch data
//     try{
//         let res = await fetch("https://dummyjson.com/products")//fetch data from API
//         let data = await res.json();//convert response to JSON
//         data.products.slice(0,10).map((e,index) => {
//             console.log('${index + 1}.product title: ${e.title}, product price: ${e.price}');//log product title and price
//         })
//         } catch{
//             console.log("error");//log error
//         }  
// }
// fetchapi();