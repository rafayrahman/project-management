import express from "express";
import { protect } from "../middleware/auth.js";
import { getActivity } from "../controllers/activityController.js";

const router = express.Router();

// Get activity log for a task
router.get("/:taskId", protect, getActivity);

export default router;
