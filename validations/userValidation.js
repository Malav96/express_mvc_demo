const Joi = require("joi");

const registerValidation = (data) => {
  const schema = Joi.object({
    name: Joi.string()
      .min(3)
      .max(10)
      .required()
      .messages({
        "string.base": "Name must be a string",
        "string.empty": "Name cannot be empty",
        "string.min": "Name should have at least 3 characters",
        "string.max": "Name should not have more than 10 characters",
        "any.required": "Name is required",
      }),
    email: Joi.string()
      .email()
      .required()
      .messages({
        "string.email": "Please provide a valid email address",
        "any.required": "Email is required",
      }),
    password: Joi.string()
      .min(6)
      .required()
      .messages({
        "string.min": "Password must be at least 6 characters long",
        "any.required": "Password is required",
      }),
  });

  return schema.validate(data, { abortEarly: false }); 
  // abortEarly: false => shows all errors at once
};

module.exports = { registerValidation };