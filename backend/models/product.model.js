import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // createdAt and updatedAt fields will be automatically added to the schema
  },
);

const product = mongoose.model("Product", productSchema);
// product is the name of the model, and it will be used to create a collection in the database. The collection name will be the plural form of the model name, so in this case, it will be "products".

export default product;
