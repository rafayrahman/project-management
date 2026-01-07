import axios from "axios";

const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

// Axios instance
const api = axios.create({
  baseURL: API_URL + "/api",
});

// Add token automatically to requests if logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ------------------ AUTH ------------------
export const registerUser = async (userData) => {
  try {
    const res = await api.post("/auth/register", userData);
    return res.data;
  } catch (error) {
    console.error("Register failed:", error);
    throw error.response?.data || error;
  }
};

export const loginUser = async (userData) => {
  try {
    const res = await api.post("/auth/login", userData);
    return res.data;
  } catch (error) {
    console.error("Login failed:", error);
    throw error.response?.data || error;
  }
};

// ------------------ PROJECTS ------------------
export const getProjects = async (params = {}) => {
  try {
    const res = await api.get("/projects", { params });
    return res.data;
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    throw error.response?.data || error;
  }
};

export const getProjectById = async (id) => {
  try {
    const res = await api.get(`/projects/${id}`);
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch project ${id}:`, error);
    throw error.response?.data || error;
  }
};

export const createProject = async (projectData) => {
  try {
    const res = await api.post("/projects", projectData);
    return res.data;
  } catch (error) {
    console.error("Failed to create project:", error);
    throw error.response?.data || error;
  }
};

export const updateProject = async (id, projectData) => {
  try {
    const res = await api.put(`/projects/${id}`, projectData);
    return res.data;
  } catch (error) {
    console.error(`Failed to update project ${id}:`, error);
    throw error.response?.data || error;
  }
};

export const deleteProject = async (id) => {
  try {
    const res = await api.delete(`/projects/${id}`);
    return res.data;
  } catch (error) {
    console.error(`Failed to delete project ${id}:`, error);
    throw error.response?.data || error;
  }
};

// ------------------ TASKS ------------------
export const getTasks = async (params = {}) => {
  try {
    const res = await api.get("/tasks", { params });
    return res.data;
  } catch (error) {
    console.error("Failed to fetch tasks:", error);
    throw error.response?.data || error;
  }
};

export const getTasksByProject = async (projectId) => {
  try {
    const res = await api.get("/tasks", { params: { projectId } });
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch tasks for project ${projectId}:`, error);
    throw error.response?.data || error;
  }
};

export const createTask = async (taskData) => {
  try {
    const res = await api.post("/tasks", taskData);
    return res.data;
  } catch (error) {
    console.error("Failed to create task:", error);
    throw error.response?.data || error;
  }
};

export const updateTask = async (id, taskData) => {
  try {
    const res = await api.put(`/tasks/${id}`, taskData);
    return res.data;
  } catch (error) {
    console.error(`Failed to update task ${id}:`, error);
    throw error.response?.data || error;
  }
};

export const deleteTask = async (id) => {
  try {
    const res = await api.delete(`/tasks/${id}`);
    return res.data;
  } catch (error) {
    console.error(`Failed to delete task ${id}:`, error);
    throw error.response?.data || error;
  }
};

// ------------------ DRAG & DROP (Kanban) ------------------
export const updateTaskStatus = async (id, status) => {
  try {
    const res = await api.patch(`/tasks/${id}/status`, { status });
    return res.data;
  } catch (error) {
    console.error(`Failed to update status for task ${id}:`, error);
    throw error.response?.data || error;
  }
};

// ------------------ ANALYTICS ------------------
export const getProjectAnalytics = async (projectId) => {
  try {
    const res = await api.get(`/projects/${projectId}/analytics`);
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch analytics for project ${projectId}:`, error);
    throw error.response?.data || error;
  }
};

// ------------------ TASK COMMENTS ------------------
export const getTaskComments = async (taskId) => {
  try {
    const res = await api.get(`/comments/task/${taskId}`);
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch comments for task ${taskId}:`, error);
    throw error.response?.data || error;
  }
};

export const addTaskComment = async (taskId, commentData) => {
  try {
    const res = await api.post(`/comments/task/${taskId}`, commentData);
    return res.data;
  } catch (error) {
    console.error(`Failed to add comment to task ${taskId}:`, error);
    throw error.response?.data || error;
  }
};

// ------------------ TASK ATTACHMENTS ------------------
export const getTaskAttachments = async (taskId) => {
  try {
    const res = await api.get(`/attachments/task/${taskId}`);
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch attachments for task ${taskId}:`, error);
    throw error.response?.data || error;
  }
};

export const addTaskAttachment = async (taskId, attachmentData) => {
  try {
    const res = await api.post(`/attachments/task/${taskId}`, attachmentData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  } catch (error) {
    console.error(`Failed to add attachment to task ${taskId}:`, error);
    throw error.response?.data || error;
  }
};
export const uploadTaskFile = async (taskId, fileData) => {
  const formData = new FormData();
  formData.append("file", fileData);

  const res = await api.post(`/tasks/${taskId}/attachments`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};
export const getUsers = async () => {
  const res = await api.get("/users"); 
  return res.data;
};

export default api;
