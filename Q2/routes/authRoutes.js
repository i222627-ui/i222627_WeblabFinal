const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  registerValidation,
  loginValidation,
  updateProfileValidation,
} = require('../validators/authValidators');
const {
  register,
  login,
  getProfile,
  updateProfile,
} = require('../controllers/authController');

router.post('/register', registerValidation, validate, register);
router.post('/login', loginValidation, validate, login);
router.get('/profile', protect, getProfile);
router.patch('/profile', protect, updateProfileValidation, validate, updateProfile);

module.exports = router;
