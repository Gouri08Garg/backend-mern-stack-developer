//database connection
import mongoose from "mongoose";
async function connectDB() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/testing');
    console.log("database connected successfully!");
  } catch (error) {
    console.log("database connection error:", error);
  }
};
export default connectDB;