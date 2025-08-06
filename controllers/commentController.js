const Comment = require("../models/comment");
const User = require("../models/user");
const { commentValidation } = require("../validations/commentValidation");
const { successResponse, errorResponse } = require("../helpers/response");

// Post a comment
exports.addComment = async (req, res) => {
  try {
    const { error } = commentValidation(req.body);
    if (error) {
      return errorResponse(
        res,
        "Validation failed",
        error.details.map((err) => err.message),
        400
      );
    }

    const { userId, content } = req.body;

    // Check if user exists
    const user = await User.findByPk(userId);
    if (!user) return errorResponse(res, "User not found", "InvalidUser", 404);

    // Create comment
    const comment = await Comment.create({ userId, content });

    // Fetch comment with user details
    const savedComment = await Comment.findByPk(comment.id, {
      include: {
        model: User,
        as: "user",
        attributes: ["id", "name", "email"],
      },
    });
    return successResponse(res, "Comment added successfully", savedComment);
  } catch (err) {
    console.log(err)
    return errorResponse(res, "Failed to add comment", err.message, 500);
  }
};

// Get all comments by a user with user info
exports.getUserComments = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByPk(userId, {
      attributes: ["id", "name", "email"],
      include: [
        {
          model: Comment,
          as: "comments",
          attributes: ["id", "content", "createdAt"],
        },
      ],
    });

    if (!user) return errorResponse(res, "User not found", "InvalidUser", 404);

    return successResponse(res, "User comments fetched successfully", user);
  } catch (err) {
    return errorResponse(res, "Failed to fetch comments", err.message, 500);
  }
};