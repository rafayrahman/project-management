import express from "express";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import { protect } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/role.js";

const router = express.Router();

router
  .route("/")
  .get(protect, getTasks)
  .post(protect, authorizeRoles("admin", "member"), createTask);

router
  .route("/:id")
  .get(protect, getTaskById)
  .put(protect, authorizeRoles("admin", "member"), updateTask)
  .delete(protect, authorizeRoles("admin", "member"), deleteTask);

export default router;
