import { useEffect, useState } from "react";
import { getTasks, getUsers, getProjects } from "../services/api";
import DashboardLayout from "../components/DashboardLayout";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

const COLORS = ["#94a3b8", "#3b82f6", "#facc15", "#22c55e"];

const Analytics = () => {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);

  const [selectedProject, setSelectedProject] = useState("");
  const [selectedUser, setSelectedUser] = useState("");

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    const t = await getTasks();
    const u = await getUsers();
    const p = await getProjects();
    setTasks(t);
    setUsers(u);
    setProjects(p);
  };

  // Filter tasks based on selections
  const filteredTasks = tasks.filter(
    (t) =>
      (!selectedProject || t.projectId === Number(selectedProject)) &&
      (!selectedUser || t.assignedTo?.id === Number(selectedUser))
  );

  // Pie chart: status distribution
  const statusData = ["backlog", "in-progress", "review", "done"].map(
    (status) => ({
      name: status,
      value: filteredTasks.filter((t) => t.status === status).length
    })
  );

  // Bar chart: workload per member
  const workloadData = users.map((u) => ({
    name: u.name,
    tasks: filteredTasks.filter((t) => t.assignedTo?.id === u.id).length
  }));

  // Completion rate
  const completionRate =
    filteredTasks.length === 0
      ? 0
      : Math.round(
          (filteredTasks.filter((t) => t.status === "done").length /
            filteredTasks.length) *
            100
        );

  // Project Timeline Chart: tasks per status per project
  const timelineData = projects.map((p) => ({
    name: p.title,
    backlog: filteredTasks.filter(
      (t) => t.projectId === p.id && t.status === "backlog"
    ).length,
    "in-progress": filteredTasks.filter(
      (t) => t.projectId === p.id && t.status === "in-progress"
    ).length,
    review: filteredTasks.filter(
      (t) => t.projectId === p.id && t.status === "review"
    ).length,
    done: filteredTasks.filter(
      (t) => t.projectId === p.id && t.status === "done"
    ).length
  }));

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto space-y-8">
        <h2 className="text-2xl font-bold">Analytics Dashboard</h2>

        {/* Filters */}
        <div className="flex gap-4 mb-4">
          <select
            className="p-2 border rounded"
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
          >
            <option value="">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>

          <select
            className="p-2 border rounded"
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
          >
            <option value="">All Members</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>

        {/* Completion Rate */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Task Completion</h3>
          <p className="text-4xl font-bold text-green-600">{completionRate}%</p>
        </div>

        {/* Status Distribution */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-4">Tasks by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
              >
                {statusData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Workload per Member */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-4">Workload per Member</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={workloadData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tasks" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Project Timeline */}
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-4">Project Timeline</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={timelineData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="backlog" stackId="a" fill="#94a3b8" />
              <Bar dataKey="in-progress" stackId="a" fill="#3b82f6" />
              <Bar dataKey="review" stackId="a" fill="#facc15" />
              <Bar dataKey="done" stackId="a" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
