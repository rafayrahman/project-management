import { useNavigate } from "react-router-dom";

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const taskCount = project.tasks?.length || 0;

  const statusColors = {
    ongoing: "bg-blue-500",
    completed: "bg-green-500",
    "on-hold": "bg-yellow-500",
  };

  return (
    <div
      onClick={() => navigate(`/projects/${project.id}`)}
      className="bg-white border rounded-lg shadow-sm hover:shadow-md transition p-4 cursor-pointer"
    >
      <h3 className="text-lg font-bold text-gray-800">{project.title}</h3>
      <p className="text-gray-600 mt-1">{project.description}</p>

      <div className="flex justify-between mt-2 items-center">
        <span
          className={`px-2 py-0.5 text-white rounded text-xs ${
            statusColors[project.status] || "bg-gray-400"
          }`}
        >
          {project.status}
        </span>

        <span className="text-sm text-gray-500">
          Tasks: {taskCount}
        </span>
      </div>

      <p className="text-sm text-gray-500 mt-1">
        Created by: {project.user?.name || "—"}
      </p>
    </div>
  );
};

export default ProjectCard;
