import express from "express";
import { createComment, getComments } from "../controllers/commentController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Create comment
router.post("/", protect, createComment);

// Get comments for a task
router.get("/:taskId", protect, getComments);

export default router;
