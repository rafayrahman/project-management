import express from "express";
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";
import { protect } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/role.js";

const router = express.Router();

router
  .route("/")
  .get(protect, getProjects) // everyone logged in
  .post(protect, authorizeRoles("admin", "member"), createProject);

router
  .route("/:id")
  .get(protect, getProjectById)
  .put(protect, authorizeRoles("admin", "member"), updateProject)
  .delete(protect, authorizeRoles("admin", "member"), deleteProject);

export default router;
