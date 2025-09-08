import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  // For Local auth
  username: { type: String, required: true, unique:true, trim:true },
  email: { type: String, required: false, unique: true,sparse:true },
  password: { type: String},


  //For OAuth login
  Provider:{type:String},
  ProviderId:{type:String},
  avatar:{type:String}
},{
  timestamps:true
});



export const User = mongoose.model('User',userSchema) || mongoose.models.User;