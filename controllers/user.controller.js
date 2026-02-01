const { validationResult } = require('express-validator');
const userModel = require('../models/user.model');
const userService = require('../services/user.service');

module.exports.registerUser = async(req,res,next)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()){
    return res.status(400).json({errors:errors.array()});
  }

  const {fullname,email, password} = req.body;
   
  const hashedpassword = await userModel.hashPassword(password);
console.log("BODY:", req.body);
const user = await userService.createUser({
  fullname: {
    firstname: fullname.firstname,
    lastname: fullname.lastname
  },
  email,
  password: hashedpassword
});
return res.status(201).json({
  message: "User registered successfully",
  user
});
}



module.exports.loginUser=async(req,res,next)=>{
  const errors = validationResult(req);
    if(!errors.isEmpty()){
    return res.status(400).json({errors:errors.array()});
  }
const{email,password}=req.body;
const user =await  userModel.findOne({email}).select('+password');

if(!user){
  return res.status(404).json({message:'user not found'})
}
const isMatch = await user.comparePassword(password);

 if(!isMatch){
  return res.status(401).json({message:'Invalid email or password'})
 }

 const token =user.generateAuthToken();
 return res.status(200).json({token,user});

};

