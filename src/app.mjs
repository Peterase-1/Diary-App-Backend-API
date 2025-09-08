// app.mjs
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cookieParser from "cookie-parser";

import { connectDB } from "./config/Db.mjs";
import errorHandler from "./middlewares/errorHandler.mjs";
import authRoutes from './routes/authRoutes.mjs';
import diaryRoutes from './routes/diaryRoutes.mjs';




const PORT = process.env.PORT || 3000;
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

app.use('/api/auth',authRoutes);
app.use('/api/diary',diaryRoutes);


app.use(errorHandler)

app.listen(PORT,()=>{console.log(`Server running on http://localhost:${PORT}`);})