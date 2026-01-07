import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard.jsx";
import PrivateRoute from "./components/PrivateRoute";
import PublicRoute from "./components/PublicRoute";
import { AuthProvider } from "./context/AuthContext.jsx";
import ProjectView from "./pages/ProjectView.jsx";
import Projects from "./pages/Projects.jsx";
import TaskView from "./pages/taskView.jsx";
import Profile from "./pages/Profile.jsx";
import ClientView from "./pages/ClientView.jsx";
import Analytics from "./pages/Analytics.jsx";
import Register from "./pages/register.jsx";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Public */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          {/* Dashboard */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* Projects */}
          <Route
            path="/projects"
            element={
              <PrivateRoute>
                <Projects />
              </PrivateRoute>
            }
          />

          <Route
            path="/projects/:projectId"
            element={
              <PrivateRoute>
                <ProjectView />
              </PrivateRoute>
            }
          />

          {/* Tasks */}
          <Route
            path="/tasks"
            element={
              <PrivateRoute>
                <TaskView />
              </PrivateRoute>
            }
          />

          {/* Other pages */}
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />

          <Route
            path="/client"
            element={
              <PrivateRoute>
                <ClientView />
              </PrivateRoute>
            }
          />

          <Route
            path="/analytics"
            element={
              <PrivateRoute>
                <Analytics />
              </PrivateRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
