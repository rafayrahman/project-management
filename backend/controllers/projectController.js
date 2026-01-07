import prisma from "../config/prisma.js";
const projectInclude = {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  },
  tasks: true,
};

/**
 * CREATE PROJECT
 */
export const createProject = async (req, res) => {
  const { title, description, status } = req.body;

  try {
    const project = await prisma.project.create({
      data: {
        title,
        description,
        status,
        userId: req.user.id, // creator
      },
      include: projectInclude,
    });
    // Activity log
    await prisma.activityLog.create({
      data: {
        action: `Created project "${project.title}"`,
        userId: req.user.id,
        projectId: project.id,
      },
    });

    res.status(201).json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

/* GET ALL PROJECTS (optionally filter by userId) */
export const getProjects = async (req, res) => {
  try {
    const { userId } = req.query;

    const where = {};
    if (userId) where.userId = Number(userId);

    const projects = await prisma.project.findMany({
      where,
      include:projectInclude,
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(projects);
  } catch (err) {
    console.error("Get projects error:", err);
    res.status(500).json({ message: "Failed to fetch projects" });
  }
};

/*GET SINGLE PROJECT BY ID */
export const getProjectById = async (req, res) => {
  const { id } = req.params;

  try {
    const project = await prisma.project.findUnique({
      where: { id: Number(id) },
      include:projectInclude,
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch (err) {
    console.error("Get project error:", err);
    res.status(500).json({ message: "Failed to fetch project" });
  }
};

/* UPDATE PROJECT */
export const updateProject = async (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  try {
    const project = await prisma.project.update({
      where: { id: Number(id) },
      data: { title, description, status },
      include:projectInclude, 
    });

    res.json(project);
  } catch (err) {
    console.error("Update project error:", err);
    res.status(500).json({ message: "Failed to update project" });
  }
};

/*DELETE PROJECT*/
export const deleteProject = async (req, res) => {
  const { id } = req.params;
  const projectId = Number(id);

  try {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

     // 1️⃣ delete activity logs of tasks in this project
    await prisma.activityLog.deleteMany({
      where: { projectId },
    });

    // 2️⃣ delete tasks of this project
    await prisma.task.deleteMany({
      where: { projectId },
    });

    // 3️⃣ delete project
    await prisma.project.delete({
      where: { id: projectId },
    });

    res.json({ message: "Project deleted successfully" });
  } catch (err) {
    console.error("Delete project error:", err);
    res.status(500).json({ message: "Failed to delete project" });
  }
};
