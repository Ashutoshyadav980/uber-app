const express = require('express')
const router = express.Router();
const {body} = require('express-validator');
const userController = require('../controllers/user.controller')

router.post('/register',[
  body('fullname.firstname').isLength({min:3}).withMessage("First name should of min 3 character"),

  body('password').isLength({min:6}).withMessage('password must be of 6 character'),

  body('email').isEmail().withMessage('invalid email')

],
userController.registerUser
)

router.post('/login',[
  
  body('password').isLength({min:6}).withMessage('password must be of 6 character'),

  body('email').isEmail().withMessage('invalid email')

],
userController.loginUser
)




module.exports = router;