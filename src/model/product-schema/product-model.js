import { model, Schema } from "mongoose";

const productSchema = new Schema({
    PName: String,
    PPrice: String,
    PCategory: String,
    PImage: String,
    PDescription: String,
});

export const Product = model("products", productSchema);