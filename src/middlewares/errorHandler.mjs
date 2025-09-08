const errorHandler = (err,req,res,next)=>{
  let error = {...err};
  error.message = err.message;

  //for dev
  console.log(err);

  //Databse errors
  if (err.name === 'CastError'){
    const message = "Resource Not Found";
    error = {message, statuscode:404}
  }

  if(err.code === 11000){
    const message = 'Duplicate Field Value Created';
    error = {message, statusCode:400};
  }
  // validation Error
  
  if(err.name === 'ValidationError'){
    const message = Object.values(err.errors).map(val=>val.message);
    error = {message:message.join(', '),statusCode:400};
  }
  res.status(error.statusCode || 500).json({
    sucess:false,
    message:error.message || 'Server Error'
  })
}

export default errorHandler;