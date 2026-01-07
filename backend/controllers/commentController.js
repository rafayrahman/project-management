import prisma from "../config/prisma.js";

// Create a comment
export const createComment = async (req, res) => {
  try {
    const { taskId, content } = req.body;

    if (!taskId || !content) {
      return res.status(400).json({ message: "taskId and content required" });
    }

    const comment = await prisma.taskComment.create({
      data: {
        content,
        taskId: Number(taskId),
        userId: req.user.id,
      },
      include: {
        user: true,
      },
    });

    res.status(201).json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create comment" });
  }
};

// Get comments for a task
export const getComments = async (req, res) => {
  try {
    const { taskId } = req.params;

    const comments = await prisma.taskComment.findMany({
      where: { taskId: Number(taskId) },
      include: { user: true },
      orderBy: { createdAt: "asc" },
    });

    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch comments" });
  }
};
