import mongoose, { Types } from 'mongoose';

const EntryShema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId, ref:'User',reqired:true},
  title:{type:String, reqired:true},
  content:{type:String,reqired:true},
  date:{type:Date,default:Date.now},
  public:{type:Boolean,default:false}
},{
  timestamps:true
})

export const Entry = mongoose.models.Entry || mongoose.model("Entry",EntryShema)