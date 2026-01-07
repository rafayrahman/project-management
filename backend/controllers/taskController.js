import prisma from "../config/prisma.js";

/**
 * STATUS MAPPER
 * Frontend → Backend
 */
const mapStatus = (status) => {
  const statusMap = {
    "pending": "backlog",
    "backlog": "backlog",

    "in progress": "in_progress",
    "in_progress": "in_progress",

    "review": "review",

    "completed": "done",
    "done": "done",
  };

  return statusMap[status] || "backlog";
};

/**
 * CREATE TASK
 */
export const createTask = async (req, res) => {
  try {
    const { title, description, status, projectId, assigneeId, priority } =
      req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        status: mapStatus(status),
        projectId: Number(projectId),
        assignedToId: assigneeId ? Number(assigneeId) : null,
        priority,
      },
      include: {
        project: true,
        assignedTo: true,
      },
    });

    // Activity log
    await prisma.activityLog.create({
      data: {
        action: `Created task "${task.title}" in project "${task.project.title}"`,
        userId: req.user.id,
        projectId: task.projectId,
      },
    });

    res.status(201).json(task);
  } catch (err) {
    console.error("Create task error:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET TASKS
 */
export const getTasks = async (req, res) => {
  try {
    const { projectId, assignedTo } = req.query;

    const where = {};
    if (projectId) where.projectId = Number(projectId);
    if (assignedTo) where.assignedToId = Number(assignedTo);

    const tasks = await prisma.task.findMany({
      where,
      include: {
        project: true,
        assignedTo: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(tasks);
  } catch (err) {
    console.error("Get tasks error:", err);
    res.status(500).json({ message: err.message });
  }
};

/**
 * GET SINGLE TASK
 */
export const getTaskById = async (req, res) => {
  try {
    const task = await prisma.task.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        project: true,
        assignedTo: true,
      },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    console.error("Get task error:", err);
    res.status(500).json({ message: err.message });
  }
};

/**
 * UPDATE TASK
 */
export const updateTask = async (req, res) => {
  try {
    const { title, description, status, assigneeId, priority } = req.body;

    const task = await prisma.task.update({
      where: { id: Number(req.params.id) },
      data: {
        title,
        description,
        status: status ? mapStatus(status) : undefined,
        assignedToId: assigneeId ? Number(assigneeId) : null,
        priority,
      },
      include: {
        project: true,
        assignedTo: true,
      },
    });

    // Activity log
    await prisma.activityLog.create({
      data: {
        action: `Updated task "${task.title}"`,
        userId: req.user.id,
        projectId: task.projectId,
      },
    });

    res.json(task);
  } catch (err) {
    console.error("Update task error:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * DELETE TASK
 */
export const deleteTask = async (req, res) => {
  try {
    const taskId = Number(req.params.id);

    const task = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    await prisma.activityLog.deleteMany({
      where: { projectId: task.projectId },
    });

    await prisma.task.delete({
      where: { id: taskId },
    });

    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    console.error("Delete task error:", err);
    res.status(500).json({ message: err.message });
  }
};
