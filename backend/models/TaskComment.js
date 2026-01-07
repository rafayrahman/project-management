import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";
import Task from "./Task.js";

const TaskComment = sequelize.define(
  "TaskComment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);

/* Associations */
TaskComment.belongsTo(User, { foreignKey: "userId" });
TaskComment.belongsTo(Task, { foreignKey: "taskId" });

User.hasMany(TaskComment, { foreignKey: "userId" });
Task.hasMany(TaskComment, { foreignKey: "taskId" });

export default TaskComment;
