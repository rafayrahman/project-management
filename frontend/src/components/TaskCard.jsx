import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Modal from "./Modal";
import TaskComments from "./TaskComments";
import TaskAttachments from "./TaskAttachments";

const TaskCard = ({ task, onEdit, onDelete, canManage }) => {
  const [open, setOpen] = useState(false);

  const priorityColors = {
    High: "bg-red-500",
    Medium: "bg-yellow-400",
    Low: "bg-green-400",
  };

  return (
    <>
      {/* TASK CARD */}
      <div
        onClick={() => setOpen(true)}
        className="bg-white border rounded-lg shadow-sm hover:shadow-md transition p-4 relative cursor-pointer"
      >
        <h4 className="text-lg font-bold text-gray-800">{task.title}</h4>
        <p className="text-gray-600 mt-1">{task.description}</p>

        {/* Tags */}
        {task.tags?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {task.tags.map((tag, i) => (
              <span
                key={i}
                className="bg-gray-200 text-gray-800 px-2 py-0.5 rounded text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex justify-between mt-2">
          <p className="text-sm">
            Status:{" "}
            <span className="font-semibold capitalize">{task.status}</span>
          </p>
          <p className="text-sm text-gray-500">
            Due:{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "—"}
          </p>
        </div>

        {task.priority && (
          <span
            className={`text-white px-2 py-0.5 rounded text-xs mt-2 inline-block ${
              priorityColors[task.priority] || "bg-gray-300"
            }`}
          >
            {task.priority}
          </span>
        )}

        <p className="text-sm text-gray-500 mt-1">
          Project: {task.project?.title || "—"}
        </p>

        {canManage && (
          <div
            className="absolute top-2 right-2 flex gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => onEdit(task)}
              className="text-blue-600 hover:text-blue-800"
            >
              <FaEdit />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="text-red-500 hover:text-red-700"
            >
              <FaTrash />
            </button>
          </div>
        )}
      </div>

      {/* TASK DETAILS MODAL */}
      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">{task.title}</h2>
            <p className="text-gray-600 mt-1">{task.description}</p>

            {/* Tags in modal */}
            {task.tags?.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {task.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-gray-200 text-gray-800 px-2 py-0.5 rounded text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <p>
              <span className="font-semibold">Status:</span> {task.status}
            </p>
            <p>
              <span className="font-semibold">Priority:</span> {task.priority || "—"}
            </p>
            <p>
              <span className="font-semibold">Due Date:</span>{" "}
              {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}
            </p>
            <p>
              <span className="font-semibold">Project:</span> {task.project?.title || "—"}
            </p>
          </div>

          {/* COMMENTS */}
         {/* <TaskComments task={task} /> */}

          {/* ATTACHMENTS */}
          {/* <TaskAttachments task={task} /> */}
        </div>
      </Modal>
    </>
  );
};

export default TaskCard;
