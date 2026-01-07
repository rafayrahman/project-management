import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const roleStyles = {
  admin: "bg-red-100 text-red-700",
  manager: "bg-purple-100 text-purple-700",
  member: "bg-blue-100 text-blue-700",
  client: "bg-green-100 text-green-700",
};

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="h-full flex items-center justify-between px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-gray-800">
          Dashboard
        </h1>

        {user?.role && (
          <span
            className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
              roleStyles[user.role]
            }`}
          >
            {user.role}
          </span>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600 capitalize">
          {user?.name}
        </span>

        <button
          onClick={handleLogout}
          className="text-sm px-3 py-1.5 rounded-md border hover:bg-gray-100 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
