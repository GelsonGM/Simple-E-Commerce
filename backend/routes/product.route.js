import express from "express";
//import mongoose from "mongoose";

//import Product from "../models/product.model.js";
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

const router = express.Router();

router.get("/", getProducts); // use the getProducts controller function for any GET requests to /api/products
router.post("/", createProduct); // use the createProduct controller function for any POST requests to /api/products
router.put("/:id", updateProduct); // use the updateProduct controller function for any PUT requests to /api/products/:id
router.delete("/:id", deleteProduct); // use the deleteProduct controller function for any DELETE requests to /api/products/:id

export default router;
