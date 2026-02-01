const userModel = require('../models/user.model');

const createUser = async ({ fullname, email, password }) => {
  if (!fullname?.firstname || !email || !password) {
    throw new Error('Firstname, email and password are required');
  }

  const user = await userModel.create({
    fullname,
    email,
    password
  });

  return user;
};

module.exports = {
  createUser
};