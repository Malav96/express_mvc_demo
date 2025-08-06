const { response } = require("express");
const User = require("../models/user.js");
const { registerValidation } = require("../validations/userValidation");
const bcrypt = require("bcrypt");
const {successResponse} = require("../helpers/response")
const {errorResponse} = require("../helpers/response")

// Create new user
exports.registerUser = async (req, res) => {
  try {
    // Validate request
    const { error } = registerValidation(req.body);
    if (error) 
      return errorResponse(res, error.details[0].message, "ValidationError", 400);
    
    // Check if email already exists
    const existingUser = await User.findOne({ where: { email: req.body.email } });
    if (existingUser) 
      return errorResponse(res, "Email already in use", "DuplicateEmail", 400);

    // Hash password
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    // Create user
    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
    });

    return successResponse(res, "User registered successfully", {
      id: user.id,
      name: user.name,
      email: user.email,
    });

  } catch (err) {
    return errorResponse(res, "Something went wrong", err.message, 500);
  }
};

// Get all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ["password"] } });
    return successResponse(res, "Users fetched successfully", users);
  } catch (err) {
    return errorResponse(res, "Failed to fetch users", err.message, 500);
  }
};