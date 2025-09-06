// app.mjs
import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./config/Db.mjs";

dotenv.config();

const PORT = process.env.PORT;

const app = express()

// --------- Global Middlewares ---------
app.use(express.json());           // parse JSON bodies
app.use(express.urlencoded({ extended: true })); // parse URL-encoded bodies
app.use(cookieParser());           // parse cookies


// ---------- Database Connection ------------
await connectDB();

// ------------ Routes

app.get("/",(req,res)=>{
  res.json({ msg: "Diary API - server is running" });
})

// 404 handler 
app.use((req,res,next)=>{
  res.status(404).json({error:"Not Found"});
})


//Central error handler
app.use((err,req,res,next)=>{
  console.error(err);
  res.status(err.status || 500).json({error:err.message || "Internal Server Error"})
})

app.listen(PORT,()=>{console.log(`Server running on http://localhost:${PORT}`);})