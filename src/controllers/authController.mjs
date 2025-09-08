import jwt from 'jsonwebtoken';
import {User} from '../models/User.mjs';

//Generate jwt Token
const SignToken = (id)=>{
  return jwt.sign({id},'jwtaccesssecret',{expiresIn:'1h'})
}

// Register User;
export const register = async (req, res, next)=>{
  try {
    const {username, email, password} = req.body;
    const user = await User.create({
      username,email,password
    })

    const token  = SignToken(user._id);

    res.status(201).json({
      success:true,
      token,
      data:{
        user:{
          id:user._id,
          username:user.username,
          email:user.email
        }
      }
    })
  }
  catch(error){
    next(error)
  }
}

//Login user
export const login = async (req, res, next)=>{
  try{
    const {email,password} = req.body;

    if (!email || !password){
      return res.status(400).json({
        success:false,
        message:'Please Provide Email and Password'
      })
    }

    const user = await User.findOne({email}).select('+password');

    if(!user || !(await user.password === password)){
      return res.status(401).json({
        sucess:false,
        message:'Incorrect email or Password'
      })
    }

    const token = SignToken(user._id);
    res.status(200).json({
      success:true,
      token,
      data:{
        user:{
          id:user._id,
          username:user.username,
          email:user.email
        }
      }
    })
  }
  catch(err){
    next(err)
  }
}