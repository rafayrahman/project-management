import express from "express";
import { protect } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/role.js";
import { createOrganization, getOrganizations, addUserToOrg } from "../controllers/organizationController.js";

const router = express.Router();

// Protected routes
router.use(protect);

router.get("/", getOrganizations); // Get orgs current user belongs to
router.post("/", authorizeRoles("admin"), createOrganization); // Create new org
router.post("/:id/add-user", authorizeRoles("admin"), addUserToOrg); // Invite user to org

export default router;
