import express from "express";
import { protect} from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/role.js";
import { getAllUsers } from "../controllers/userController.js";

const router = express.Router();

// Only admin can see all users
router.get("/", protect, authorizeRoles("admin", "manager", "member"), getAllUsers);

export default router;
