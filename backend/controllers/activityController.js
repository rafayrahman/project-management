import prisma from "../config/prisma.js";

// Log activity (internal use)
export const logActivity = async (taskId, userId, action) => {
  return await prisma.taskActivity.create({
    data: {
      taskId: Number(taskId),
      userId: Number(userId),
      action,
    },
  });
};

// Get activity log for a task
export const getActivity = async (req, res) => {
  try {
    const { taskId } = req.params;
    const activities = await prisma.taskActivity.findMany({
      where: { taskId: Number(taskId) },
      include: { user: true },
      orderBy: { createdAt: "asc" },
    });
    res.json(activities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch activity" });
  }
};
