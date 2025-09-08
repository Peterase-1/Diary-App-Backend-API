import {Entry} from '../models/Entry.mjs'

//get all enries for logged in user
export const getEntries = async (req, res, next)=>{
  try{
    const entries = await Entry.find({user:req.user.id}).sort({createdAt:-1});
    res.status(200).json({
      success:true,
      count:entries.length,
      data:entries
    })
  }
  catch(err){
    next(err)
  }
}

//Get single entry
export const getEntry = async(req,res,next)=>{
  try{
    const entry = await Entry.findById(req.params.id);
    if(!entry){
      return res.status(404).json({
        success:false,
        message:'Entry not found'
      })
    }
    if(entry.user.toString()!==req.user.id){
      return res.status(401).json({
        success:false,
        message:'Unauthoized to access this Content'
      })
    }

    res.status(200).json({
      success:true,
      data:entry
    })
  }
  catch(err){
    next(err)
  }
}

// create new Entry
export const createEntry = async (req,res,next)=>{
  try{
    req.body.user = req.user.id;
    const entry =await Entry.create(req.body);

    res.status(201).json({
      success:true,
      data:entry
    })
  }

  catch(err){
    next(err)
  }
}


//update entry
export const updateEntey = async (req,res,next)=>{
  try{
    let entry = await Entry.findById(req.params.id);
    if(!entry){
      return res.status(404).json({
        success: false,
        message: 'Entry not found'
      });
    }
    if(entry.user.toString()!==req.user.id){
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this entry'
      });
    }

    entry = await Entry.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});
    return res.status(200).json({
      success:true,
      data:entry
    })
  }
  catch(err){
    next(err)
  }
}

//Delate entry
export const deleteEntry = async(req,res,next)=>{
  try{
    const entry = await Entry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Entry not found'
      });
    }

    if (entry.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this entry'
      });
    }
    await Entry.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      data: {}
    });
  }
  catch(err){
    next(err)
  }
}