const Joi = require("joi");

const commentValidation = (data) => {
  const schema = Joi.object({
    content: Joi.string()
      .min(3)
      .max(500)
      .required()
      .messages({
        "string.empty": "Comment cannot be empty",
        "string.min": "Comment must be at least 3 characters long",
        "string.max": "Comment cannot exceed 500 characters",
        "any.required": "Comment is required",
      }),
    userId: Joi.number().integer().required().messages({
      "any.required": "User ID is required",
      "number.base": "User ID must be a number",
    }),
  });

  return schema.validate(data, { abortEarly: false });
};

module.exports = { commentValidation };