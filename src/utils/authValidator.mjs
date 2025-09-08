import validator from 'validator'; 
// Registration Validation
export const validateRegistration = (req, res, next) => {
  const { username, email, password } = req.body;
  let errors = [];

  if (!username || username.length < 3) {
    errors.push('Username must be at least 3 characters long');
  }
  if (!email || !validator.isEmail(email)) { 
    errors.push('Please provide valid email');
  }
  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  }
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(', ')
    });
  }
  next();
};

// Login Validation
export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  let errors = [];

  if (!email || !validator.isEmail(email)) { // ← Now it will work
    errors.push('Please provide valid email');
  }
  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  }
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(', ')
    });
  }
  next();
};