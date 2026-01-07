import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { getTasks, getProjects } from "../services/api";

import DashboardLayout from "../components/DashboardLayout";
import KanbanBoard from "../components/KanbanBoard";

const ClientView = () => {
  const { user } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClientData();
  }, []);

  const fetchClientData = async () => {
    try {
      setLoading(true);
      const allTasks = await getTasks();
      const allProjects = await getProjects();

      // Filter tasks client can see
      const clientTasks = allTasks.filter((t) =>
        t.allowedClients?.includes(user.id)
      );

      setTasks(clientTasks);
      setProjects(allProjects);
    } catch (err) {
      console.error(err);
      alert("Failed to load tasks/projects");
    } finally {
      setLoading(false);
    }
  };

  // Calculate progress per project
  const getProjectProgress = (projectId) => {
    const projectTasks = tasks.filter((t) => t.projectId === projectId);
    if (projectTasks.length === 0) return 0;
    const completed = projectTasks.filter((t) => t.status === "done").length;
    return Math.round((completed / projectTasks.length) * 100);
  };

  if (loading) return <p className="text-center mt-20">Loading...</p>;

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Your Tasks & Projects
        </h2>

        {/* Project Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => {
            const progress = getProjectProgress(project.id);
            if (progress === 0 && !tasks.some((t) => t.projectId === project.id)) {
              return null; // skip projects with no tasks for this client
            }
            return (
              <div
                key={project.id}
                className="bg-white p-4 rounded-lg shadow hover:shadow-md transition"
              >
                <h3 className="text-lg font-bold text-gray-800">{project.title}</h3>
                <p className="text-gray-600 mt-1">{project.description}</p>
                <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
                  <div
                    className={`h-3 rounded-full ${
                      progress === 100
                        ? "bg-green-500"
                        : progress >= 50
                        ? "bg-yellow-400"
                        : "bg-blue-400"
                    }`}
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-1">{progress}% completed</p>
              </div>
            );
          })}
        </div>

        {/* Kanban Board */}
        <KanbanBoard
          tasks={tasks}
          canManage={false} // read-only for clients
          onTaskEdit={() => {}}
          onTaskDelete={() => {}}
          onStatusChange={() => {}} 
        />
      </div>
    </DashboardLayout>
  );
};

export default ClientView;
