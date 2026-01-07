import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import DashboardLayout from "../components/DashboardLayout";

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext); // assume you have updateUser in AuthContext
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateUser({ name, email });
      alert("Profile updated!");
    } catch {
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-md mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Profile</h2>

        {/* Avatar */}
        <div className="flex flex-col items-center space-y-2">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-3xl">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <p className="text-gray-600">{user.email}</p>
        </div>

        {/* Editable Fields */}
        <div className="flex flex-col gap-4 mt-4">
          <input
            type="text"
            className="p-2 border rounded"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            className="p-2 border rounded"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            onClick={handleSave}
            disabled={loading}
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
