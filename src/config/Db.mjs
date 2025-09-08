import mongoose from "mongoose";
import dotenv from 'dotenv';


dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/diaryApiDb';

export async function connectDB(){
  try{
    await mongoose.connect(MONGO_URI,{
      useNewUrlParser:true,
      useUnifiedTopology:true
    });
    console.log("MongoDB connected")
  }

  catch(err){
    console.error("Databse Not Connected Due to", err.message);
    process.exit(1)
  }
}