import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Edit,
  Save,
  Cancel,
  CloudUpload,
  ArrowBack,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Profile = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from || "/";

  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [updated, setUpdated] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/users/profile", {
          withCredentials: true,
        });
        setUser(res.data);
        localStorage.setItem("ownData", JSON.stringify(res.data));
      } catch (err) {
        console.error("Failed to load profile", err);
        toast.error("Failed to fetch profile");
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const res = await axios.put(
        "http://localhost:5000/api/users/profile",
        user,
        {
          withCredentials: true,
        }
      );
      setUser(res.data);
      setEditMode(false);
      setUpdated(true);
      toast.success("Profile updated!");
      localStorage.setItem("ownData", JSON.stringify(res.data));
      setTimeout(() => {
        setUpdated(false);
        navigate(returnTo);
      }, 2000);
    } catch (err) {
      console.error("Update failed", err);
      setError("Update failed. Please try again.");
    }
  };



  const handleLogout = () => {
    localStorage.removeItem("ownData");
    navigate("/login");
  };

  if (!user) return <div className="text-center py-10">Loading...</div>;

  const fields = [
    { label: "Full Name", name: "name" },
    { label: "Email", name: "email", disabled: true },
    { label: "Phone Number", name: "phone" },
    { label: "City", name: "city" },
    { label: "Postal Code", name: "postalCode" },
    { label: "Country", name: "country" },
    { label: "Address", name: "address", full: true },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-sm text-indigo-600 hover:underline"
        >
          <ArrowBack className="mr-1" fontSize="small" />
          Back
        </button>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Your Profile</h2>
          {editMode ? (
            <div className="space-x-2">
              <button
                onClick={handleSave}
                className="inline-flex items-center px-4 py-1.5 bg-green-600 text-white rounded hover:bg-green-700"
              >
                <Save className="mr-1" fontSize="small" /> Save
              </button>
              <button
                onClick={() => setEditMode(false)}
                className="inline-flex items-center px-4 py-1.5 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
              >
                <Cancel className="mr-1" fontSize="small" /> Cancel
              </button>
            </div>
          ) : (
            <div className="space-x-2">
              <button
                onClick={() => setEditMode(true)}
                className="inline-flex items-center px-4 py-1.5 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                <Edit className="mr-1" fontSize="small" /> Edit
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-1.5 bg-red-600 text-white rounded hover:bg-red-700"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>

        {updated && (
          <p className="text-green-600 mb-4">
            ✅ Profile updated successfully!
          </p>
        )}
        {error && <p className="text-red-500 mb-4">{error}</p>}


        {/* Input Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.name} className={field.full ? "sm:col-span-2" : ""}>
              <label className="text-sm text-gray-600 font-medium">
                {field.label}
              </label>
              <input
                type="text"
                name={field.name}
                value={user[field.name] || ""}
                onChange={handleChange}
                disabled={field.disabled || !editMode}
                className={`mt-1 w-full p-2 border rounded ${
                  editMode && !field.disabled
                    ? "bg-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
