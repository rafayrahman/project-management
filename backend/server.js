import { errorHandler } from "./middleware/errorHandler.js";

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import projectRoutes from "./routes/projects.js";
import taskRoutes from "./routes/tasks.js";
import commentRoutes from "./routes/comment.js";
import attachmentRoutes from "./routes/attachment.js";
import activityRoutes from "./routes/activity.js";
import userRoutes from "./routes/users.js";

import { protect } from "./middleware/auth.js";
import { authorizeRoles } from "./middleware/role.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // serve uploaded files

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/attachments", attachmentRoutes);
app.use("/api/activity", activityRoutes);
app.use("/api/users", userRoutes);



// Health check
app.get("/", (req, res) => {
  res.send("Project Management API running");
});

// Protected test route
app.get(
  "/api/protected",
  protect,
  authorizeRoles("admin", "member"),
  (req, res) => {
    res.json({ message: `Hello ${req.user.role}, you are authorized!` });
  }
);

app.use(errorHandler);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
