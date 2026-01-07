import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  getProjects,
  getTasks,
  createProject,
  updateProject,
  deleteProject,
  createTask,
  updateTask,
  deleteTask,
} from "../services/api";

import DashboardLayout from "../components/DashboardLayout";
import Modal from "../components/Modal";
import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";
import TaskForm from "../components/TaskForm";
import KanbanBoard from "../components/KanbanBoard";
import { FaEdit, FaTrash } from "react-icons/fa";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);

  const [editingProject, setEditingProject] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  /* ------------------ INITIAL LOAD ------------------ */
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setProjects(await getProjects());
        setTasks(await getTasks());
      } catch {
        alert("Failed to load data");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  /* ------------------ PROJECTS ------------------ */
  const handleProjectSubmit = async (data) => {
    if (editingProject) {
      const prev = projects;
      setProjects(p =>
        p.map(pr => pr.id === editingProject.id ? { ...pr, ...data } : pr)
      );

      try {
        await updateProject(editingProject.id, data);
      } catch {
        setProjects(prev);
        alert("Failed to update project");
      }
    } else {
      const tempProject = { ...data, id: Date.now(), userId: user.id };
      setProjects(p => [...p, tempProject]); // optimistic

      try {
        const saved = await createProject(data);
        setProjects(p => p.map(pr => pr.id === tempProject.id ? saved : pr));
      } catch {
        setProjects(p => p.filter(pr => pr.id !== tempProject.id));
        alert("Failed to create project");
      }
    }
    setProjectModalOpen(false);
  };

  const handleProjectDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    const prev = projects;
    setProjects(p => p.filter(pr => pr.id !== id)); // optimistic

    try {
      await deleteProject(id);
    } catch {
      setProjects(prev); // rollback
      alert("Failed to delete project");
    }
  };

  /* ------------------ TASKS ------------------ */
  const handleTaskSubmit = async (data) => {
    if (editingTask) {
      const prev = tasks;
      setTasks(t =>
        t.map(ts => ts.id === editingTask.id ? { ...ts, ...data } : ts)
      );

      try {
        await updateTask(editingTask.id, data);
      } catch {
        setTasks(prev);
        alert("Failed to update task");
      }
    } else {
      const tempTask = { ...data, id: Date.now() };
      setTasks(t => [...t, tempTask]); // optimistic

      try {
        const saved = await createTask(data);
        setTasks(t => t.map(ts => ts.id === tempTask.id ? saved : ts));
      } catch {
        setTasks(t => t.filter(ts => ts.id !== tempTask.id));
        alert("Failed to create task");
      }
    }
    setTaskModalOpen(false);
  };

  const handleTaskDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    const prev = tasks;
    setTasks(t => t.filter(ts => ts.id !== id)); // optimistic

    try {
      await deleteTask(id);
    } catch {
      setTasks(prev); // rollback
      alert("Failed to delete task");
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    const prev = tasks;
    setTasks(t =>
      t.map(ts => ts.id === taskId ? { ...ts, status: newStatus } : ts)
    ); // optimistic

    try {
      await updateTask(taskId, { status: newStatus });
    } catch {
      setTasks(prev); // rollback
      alert("Failed to update status");
    }
  };

  if (loading) return <p className="text-center mt-20">Loading...</p>;

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto space-y-10">

        {/* Projects */}
        <div>
          <div className="flex justify-between mb-3">
            <h2 className="text-2xl font-bold">Projects</h2>
            {(user.role === "admin" || user.role === "member") && (
              <button
                onClick={() => { setEditingProject(null); setProjectModalOpen(true); }}
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                + New Project
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map(project => (
              <div key={project.id} className="relative">
                <ProjectCard
                  project={project}
                  taskCount={tasks.filter(t => t.projectId === project.id).length}
                />
                {(user.role === "admin" || user.id === project.userId) && (
                  <div className="absolute top-2 right-2 flex gap-2">
                    <button onClick={() => { setEditingProject(project); setProjectModalOpen(true); }}>
                      <FaEdit />
                    </button>
                    <button onClick={() => handleProjectDelete(project.id)}>
                      <FaTrash />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tasks */}
        <div>
          <div className="flex justify-between mb-3">
            <h2 className="text-2xl font-bold">Tasks</h2>
            {(user.role === "admin" || user.role === "member") && (
              <button
                onClick={() => { setEditingTask(null); setTaskModalOpen(true); }}
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                + New Task
              </button>
            )}
          </div>

          <KanbanBoard
            tasks={tasks}
            canManage={user.role !== "client"}
            onTaskEdit={(t) => { setEditingTask(t); setTaskModalOpen(true); }}
            onTaskDelete={handleTaskDelete}
            onStatusChange={handleStatusChange}
          />
        </div>

        {/* Modals */}
        <Modal isOpen={projectModalOpen} onClose={() => setProjectModalOpen(false)}>
          <ProjectForm
            onSubmit={handleProjectSubmit}
            initialData={editingProject || {}}
          />
        </Modal>

        <Modal isOpen={taskModalOpen} onClose={() => setTaskModalOpen(false)}>
          <TaskForm
            onSubmit={handleTaskSubmit}
            initialData={editingTask || {}}
            projects={projects}
          />
        </Modal>

      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
