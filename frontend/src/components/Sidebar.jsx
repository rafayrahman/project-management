import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaProjectDiagram,
  FaTasks,
  FaUser,
  FaChartBar, // ✅ Analytics icon
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="h-full bg-gray-900 text-gray-200 flex flex-col">
      {/* Logo / App Name */}
      <div className="px-4 py-5 border-b border-gray-800">
        <h2 className="text-lg font-bold text-white">
          Project Manager
        </h2>
        <p className="text-xs text-gray-400">
          Team Workspace
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <SidebarLink to="/" icon={<FaTachometerAlt />} label="Overview" />
        <SidebarLink to="/projects" icon={<FaProjectDiagram />} label="Projects" />
        <SidebarLink to="/tasks" icon={<FaTasks />} label="Tasks" />

        {/* ✅ Analytics */}
        <SidebarLink to="/analytics" icon={<FaChartBar />} label="Analytics" />

        <SidebarLink to="/profile" icon={<FaUser />} label="Profile" />
      </nav>
    </div>
  );
};

const SidebarLink = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition ${
        isActive
          ? "bg-gray-800 text-white"
          : "text-gray-300 hover:bg-gray-800 hover:text-white"
      }`
    }
  >
    <span className="text-base">{icon}</span>
    <span>{label}</span>
  </NavLink>
);

export default Sidebar;
