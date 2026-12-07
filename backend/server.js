//const express = require('express');
import dotenv from "dotenv";
import express from "express";
import path from "path";
import { connectDB } from "./config/db.js";
//import Product from "./models/product.model.js"; // import the Product model from the product.model.js file
//import mongoose from "mongoose";

import productRoutes from "./routes/product.route.js"; // import the product routes from the product.route.js file

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000; // use the PORT from the .env file, or default to 5000 if not set

const __dirname = path.resolve(); // get the current directory path

app.use(express.json()); // Allows us to accept JSON data in the req.body

app.use("/api/products", productRoutes); // use the product routes for any requests to /api/products

/*
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find({}); // find all products in the database using the Product model
    res.status(200).json({ success: true, data: products }); // send the products as a JSON response with a success status
  } catch (error) {
    console.log("Error in fetching products:", error.message);
    res.status(500).json({ success: false, message: "Server Error" }); // send a server error response if there is an error
  }
});

app.post("/api/products", async (req, res) => {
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
});

app.delete("/api/products/:id", async (req, res) => {
  const { id } = req.params; // get the product id from the request parameters

  try {
    await Product.findByIdAndDelete(id); // find the product by id and delete it from the database
    res.status(200).json({ success: true, message: "Product deleted" });
  } catch (error) {
    console.error("Error in deleting product:", error.message);
    res.status(404).json({ success: false, message: "Product not found" });
  }
});

app.put("/api/products/:id", async (req, res) => {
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
}); */

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist"))); // serve the static files from the frontend build folder
  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html")); // send the index.html file for any unknown routes
  }); // serve the index.html file for any unknown routes
}

app.listen(PORT, () => {
  connectDB();
  console.log("Server started at http://localhost:" + PORT);
});
