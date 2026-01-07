import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {
  getProjects,
  getTasks,
  updateProject,
  deleteProject,
  updateTask,
  deleteTask,
} from "../services/api";

import DashboardLayout from "../components/DashboardLayout";
import Modal from "../components/Modal";
import ProjectForm from "../components/ProjectForm";
import TaskForm from "../components/TaskForm";
import KanbanBoard from "../components/KanbanBoard";

const ProjectView = () => {
  const { user } = useContext(AuthContext);
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  /* ------------------ INITIAL LOAD ------------------ */
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);

        const projects = await getProjects();
        const found = projects.find(p => p.id === Number(projectId));
        setProject(found);

        const allTasks = await getTasks();
        setTasks(allTasks.filter(t => t.projectId === Number(projectId)));
      } catch {
        alert("Failed to load project");
      } finally {
        setLoading(false);
      }
    })();
  }, [projectId]);

  /* ------------------ PROJECT ------------------ */
  const handleProjectUpdate = async (data) => {
    const prevProject = project;
    // Optimistic UI update
    setProject(p => ({ ...p, ...data }));
    setProjectModalOpen(false);

    try {
      await updateProject(project.id, data);
    } catch {
      // rollback
      setProject(prevProject);
      alert("Failed to update project");
    }
  };

  const handleProjectDelete = async () => {
    if (!window.confirm("Delete this project?")) return;

    try {
      navigate("/projects"); // Optimistic redirect
      await deleteProject(project.id);
    } catch {
      alert("Failed to delete project");
    }
  };

  /* ------------------ TASKS ------------------ */
  const handleTaskEdit = async (data) => {
    if (!editingTask) return;

    const prevTasks = tasks;
    // Optimistic UI update
    setTasks(t => t.map(ts => ts.id === editingTask.id ? { ...ts, ...data } : ts));
    setTaskModalOpen(false);

    try {
      await updateTask(editingTask.id, data);
    } catch {
      setTasks(prevTasks); // rollback
      alert("Failed to save task");
    }
  };

  const handleTaskDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    const prevTasks = tasks;
    setTasks(t => t.filter(ts => ts.id !== id)); // optimistic

    try {
      await deleteTask(id);
    } catch {
      setTasks(prevTasks); // rollback
      alert("Failed to delete task");
    }
  };

  const handleStatusChange = async (id, status) => {
    const prevTasks = tasks;
    // Optimistic UI update
    setTasks(t => t.map(ts => ts.id === id ? { ...ts, status } : ts));

    try {
      await updateTask(id, { status });
    } catch {
      setTasks(prevTasks); // rollback
      alert("Failed to update task status");
    }
  };

  if (loading) return <p className="text-center mt-20">Loading...</p>;
  if (!project) return <p className="text-center mt-20">Project not found</p>;

  const canManage = user.role !== "client";

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto space-y-6">

        {/* Project Info */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">{project.title}</h2>
            <p>{project.description}</p>
          </div>

          {canManage && (
            <div className="flex gap-2">
              <button onClick={() => setProjectModalOpen(true)} className="btn-primary">
                Edit
              </button>
              <button onClick={handleProjectDelete} className="btn-danger">
                Delete
              </button>
            </div>
          )}
        </div>

        {/* Kanban */}
        <KanbanBoard
          tasks={tasks}
          canManage={canManage}
          onTaskEdit={(t) => { setEditingTask(t); setTaskModalOpen(true); }}
          onTaskDelete={handleTaskDelete}
          onStatusChange={handleStatusChange}
        />

        {/* Modals */}
        <Modal isOpen={projectModalOpen} onClose={() => setProjectModalOpen(false)}>
          <ProjectForm initialData={project} onSubmit={handleProjectUpdate} />
        </Modal>

        <Modal isOpen={taskModalOpen} onClose={() => setTaskModalOpen(false)}>
          <TaskForm
            initialData={editingTask}
            projects={[project]}
            onSubmit={handleTaskEdit}
          />
        </Modal>

      </div>
    </DashboardLayout>
  );
};

export default ProjectView;
