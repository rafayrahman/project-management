import express from "express";
import { protect } from "../middleware/auth.js";
import { upload, uploadAttachment, getAttachments } from "../controllers/attachmentController.js";

const router = express.Router();

// Upload a file
router.post("/", protect, upload.single("file"), uploadAttachment);

// Get attachments for a task
router.get("/:taskId", protect, getAttachments);

export default router;
