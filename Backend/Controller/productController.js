let productModel = require('../Model/ProductSchema');//import product model

exports.postproduct = async (req, res) => {
    try {
        const product = await productModel.create(req.body);//create a new product using the data from the request body
        return res.status(201).json({ message: "Product created successfully", product:product });//return a success response with the created product  
    }catch (err) {{
        return res.status(500).json({ message: "something went wrong",Err:err });      
    }}
};    

exports.getproduct = async (req, res) => {
    try {
        const product = await productModel.find();//get all products from the database 
        return res.status(201).json({ message: "Product created successfully", product:product });//return a success response with the created product  
    }catch (err) {{
        return res.status(500).json({ message: "something went wrong",Err:err }); //return an error response if something went wrong     
    }}
};

exports.getProductById = async (req, res) => {//function to get a product by its ID
  try {//try block to handle errors
    const product = await productModel.findById(req.params.id);//get the product from the database using the ID from the request parameters
    if (!product) {//if the product is not found, return a 400 status code with an error message
      return res.status(400).json({//return a 400 status code with an error message
        mse: "Product not found...",//error message
      });
    }
    return res.status(201).json({//return a 201 status code with the product data
      mse: "Data fetched...",//message
      product: product,//product data
    });
  } catch (err) {//catch block to handle errors
    return res.status(500).json({//return a 500 status code with an error message
      mse: "Something went wrong",//message
      Err: err,//error object
    });
  }
};
exports.getProductByIdAndUpdate = async (req, res) => {//function to update a product by its ID
  try {//try block to handle errors
    const product = await productModel.findByIdAndUpdate(//update the product in the database using the ID from the request parameters and the data from the request body
      req.params.id,//get the product ID from the request parameters
      req.body,//get the updated product data from the request body
    );
    if (!product) {//if the product is not found, return a 400 status code with an error message
      return res.status(400).json({//return a 400 status code with an error message
        mse: "Product not found...",//error message
      });
    }
    return res.status(201).json({//return a 201 status code with the updated product data
      mse: "Data updated successfully...",//message
      product: product,//updated product data
    });
  } catch (err) {//catch block to handle errors
    return res.status(500).json({//return a 500 status code with an error message
      mse: "Something went wrong",//message
      Err: err,//error object
    });
  }
};
exports.getProductByIdAndDelete = async (req, res) => {//function to delete a product by its ID
  try {//try block to handle errors
    const product = await productModel.findByIdAndDelete(req.params.id);//delete the product from the database using the ID from the request parameters
    if (!product) {//if the product is not found, return a 400 status code with an error message
      return res.status(400).json({//return a 400 status code with an error message
        mse: "Product not found...",//error message
      });
    }
    return res.status(201).json({//return a 201 status code with a success message
      mse: "Data deleted successfully...",//message
    });
  } catch (err) {
    return res.status(500).json({//catch block to handle errors
      mse: "Something went wrong",//message
      Err: err,
    });
  }
};