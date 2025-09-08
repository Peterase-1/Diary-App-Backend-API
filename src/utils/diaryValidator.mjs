export const validateEntry = (req,res,next)=>{
  const {title,content} = req.body;
  let errors = [];

  if (!content || content.trim().length === 0) {
    errors.push('Content is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(', ')
    });
  }

  next()
}