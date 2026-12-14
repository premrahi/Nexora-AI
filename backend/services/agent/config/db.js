import mongoose from "mongoose";
import dotenv from "dotenv" 
dotenv.config() ;

const mongoDB_URI = process.env.MONGODB_URI;

const connectDB = async () => {
  try {
    await mongoose
      .connect(mongoDB_URI)
      .then(console.log("Database connected successfully"));
  } catch(e) {
    console.log("error in  connecting DB, ", e);
  }
};

export default connectDB ;
