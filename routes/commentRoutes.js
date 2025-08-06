const express = require("express");
const router = express.Router();
const commentController = require("../controllers/commentController");

// POST a new comment
router.post("/", commentController.addComment);

// GET comments by user ID
router.get("/:userId", commentController.getUserComments);

module.exports = router;