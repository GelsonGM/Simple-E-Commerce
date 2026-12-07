import mongoose from "mongoose";
import Product from "../models/product.model.js";

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({}); // find all products in the database using the Product model
    res.status(200).json({ success: true, data: products }); // send the products as a JSON response with a success status
  } catch (error) {
    console.log("Error in fetching products:", error.message);
    res.status(500).json({ success: false, message: "Server Error" }); // send a server error response if there is an error
  }
};

export const createProduct = async (req, res) => {
  const product = req.body; // user will send the product data in the request body, and we will store it in the product variable

  if (!product.name || !product.price || !product.image) {
    return res.status(400).json({ message: "Please provide all fields" });
  }

  const newProduct = new Product(product); // create a new product instance using the Product model and the product data from the request body

  try {
    await newProduct.save(); // save the new product to the database
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error("Error in create product:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params; // get the product id from the request parameters

  const product = req.body; // get the updated product data from the request body

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ success: false, message: "Invalid product ID" }); // send a bad request response if the product id is not valid
  }

  try {
    const updatedProduct = await Product.findByIdAndUpdate(id, product, {
      new: true,
    }); // find the product by id and update it with the new data, return the updated product
    res.status(200).json({ success: true, data: updatedProduct }); // send the updated product as a JSON response with a success status
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" }); // send a server error response if there is an error
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params; // get the product id from the request parameters

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ success: false, message: "Invalid product ID" });
  }

  try {
    await Product.findByIdAndDelete(id); // find the product by id and delete it from the database
    res.status(200).json({ success: true, message: "Product deleted" });
  } catch (error) {
    console.error("Error in deleting product:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
