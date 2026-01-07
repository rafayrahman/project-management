import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { getTasks, updateTask, deleteTask } from "../services/api";
import DashboardLayout from "../components/DashboardLayout";
import TaskCard from "../components/TaskCard";
import Modal from "../components/Modal";
import TaskForm from "../components/TaskForm";

const TaskView = () => {
  const { user } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingTask, setEditingTask] = useState(null);
  const [taskModalOpen, setTaskModalOpen] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const allTasks = await getTasks();
      setTasks(allTasks);
    } catch (err) {
      console.error(err);
      alert("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleTaskDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    await deleteTask(id);
    fetchTasks();
  };

  const handleTaskSubmit = async (data) => {
    try {
      await updateTask(editingTask.id, data);
      setTaskModalOpen(false);
      fetchTasks();
    } catch {
      alert("Failed to update task");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading tasks...</p>;

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">All Tasks</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              canManage={user.role !== "client"}
              onEdit={(t) => { setEditingTask(t); setTaskModalOpen(true); }}
              onDelete={handleTaskDelete}
            />
          ))}
        </div>

        <Modal isOpen={taskModalOpen} onClose={() => setTaskModalOpen(false)}>
          <TaskForm
            onSubmit={handleTaskSubmit}
            initialData={editingTask || {}}
            projects={[]} // optionally pass projects if needed
            onClose={() => setTaskModalOpen(false)}
          />
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default TaskView;
