import { useState } from "react";
import { addTaskComment } from "../services/api";

const TaskComments = ({ task, onUpdate }) => {
  const [text, setText] = useState("");

  const handleSubmit = async () => {
    if (!text.trim()) return;
    await addTaskComment(task._id, { text });
    setText("");
    onUpdate();
  };

  return (
    <div className="mt-4">
      <h4 className="font-semibold mb-2">Comments</h4>

      <div className="space-y-2">
        {task.comments?.map((c, i) => (
          <div key={i} className="bg-gray-100 p-2 rounded">
            <p className="text-sm">{c.text}</p>
            <span className="text-xs text-gray-500">
              {new Date(c.createdAt).toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      <textarea
        className="w-full border rounded p-2 mt-2"
        placeholder="Add a comment..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="mt-2 bg-blue-600 text-white px-3 py-1 rounded"
      >
        Add Comment
      </button>
    </div>
  );
};

export default TaskComments; 
