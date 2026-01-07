import multer from "multer";
import prisma from "../config/prisma.js";
import path from "path";

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  },
});
export const upload = multer({ storage });

export const uploadAttachment = async (req, res) => {
  try {
    const { taskId } = req.body;
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const attachment = await prisma.taskAttachment.create({
      data: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        taskId: Number(taskId),
        uploadedById: req.user.id,
        url: `/uploads/${req.file.filename}`,
      },
    });

    res.status(201).json(attachment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to upload attachment" });
  }
};

export const getAttachments = async (req, res) => {
  try {
    const { taskId } = req.params;
    const attachments = await prisma.taskAttachment.findMany({
      where: { taskId: Number(taskId) },
      orderBy: { createdAt: "asc" },
    });
    res.json(attachments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch attachments" });
  }
};
