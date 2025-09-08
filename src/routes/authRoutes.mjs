import express from 'express';
import { register,login } from '../controllers/authController.mjs';
import { validateLogin,validateRegistration } from '../utils/authValidator.mjs';
const router = express.Router();


router.post('/register',validateRegistration,register);
router.post('/login',validateLogin,login);

export default router;