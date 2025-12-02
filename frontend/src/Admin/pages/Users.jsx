import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CloseIcon from "@mui/icons-material/Close";
import SearchBar from "../components/SearchBar";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Users = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editableRole, setEditableRole] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.status} ${user.role}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const handleView = (user) => {
    setSelectedUser(user);
    setEditableRole(user.role);
  };

  const handleUpdateRole = async () => {
    await axios
      .put(`http://localhost:5000/api/users/update-role/${selectedUser._id}`, {
        role: editableRole,
      })
      .then((res) => {
        toast.success(res?.data?.message);
        setUsers((prev) =>
          prev.map((user) =>
            user._id === selectedUser._id
              ? { ...user, role: editableRole }
              : user
          )
        );
        setSelectedUser(null);
      })
      .catch((err) => {
        console.error("Failed to update role:", err);
      });
  };

  useEffect(() => {
    const getAllUsers = async () => {
      await axios
        .get("http://localhost:5000/api/users/getAllUsers")
        .then((res) => {
          setUsers(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    };
    getAllUsers();
  }, []);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition"
      >
        ← Back
      </button>
      <h1 className="text-2xl font-bold text-gray-800">👥 Users</h1>

      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="bg-white shadow overflow-x-auto">
        <table className="min-w-full text-sm border border-gray-200">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wider">
            <tr>
              <th className="py-3 px-4 border">S.NO</th>
              <th className="py-3 px-4 border">Name</th>
              <th className="py-3 px-4 border hidden md:table-cell">Email</th>
              <th className="py-3 px-4 border hidden md:table-cell">Role</th>
              <th className="py-3 px-4 border">Status</th>
              <th className="py-3 px-4 border hidden md:table-cell">Joined</th>
              <th className="py-3 px-4 border text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="py-3 px-4 border text-gray-600">{index + 1}</td>
                <td className="py-3 px-4 border">{user.name}</td>
                <td className="py-3 px-4 border hidden md:table-cell">
                  {user.email}
                </td>
                <td className="py-3 px-4 border hidden md:table-cell">
                  {user.role}
                </td>
                <td className="py-3 px-4 border">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="py-3 px-4 border hidden md:table-cell">
                  {user?.createdAt
                    ?.slice(0, 10)
                    ?.split("-")
                    ?.reverse()
                    .join("-")}
                </td>
                <td className="py-3 px-4 border text-center">
                  <button
                    onClick={() => handleView(user)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <VisibilityIcon fontSize="small" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl w-[90%] max-w-sm relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
              onClick={() => setSelectedUser(null)}
            >
              <CloseIcon />
            </button>
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              👤 User Info
            </h2>
            <div className="space-y-2 text-gray-700 text-sm">
              <p>
                <strong>ID:</strong> {selectedUser._id}
              </p>
              <p>
                <strong>Name:</strong> {selectedUser.name}
              </p>
              <p>
                <strong>Email:</strong> {selectedUser.email}
              </p>
              <p>
                <strong>Phone:</strong> {selectedUser.phone}
              </p>
              <p>
                <strong>Address:</strong> {selectedUser.address}
              </p>
              <p>
                <strong>City:</strong> {selectedUser.city}
              </p>
              <p>
                <strong>Postal Code:</strong> {selectedUser.postalCode}
              </p>
              <p>
                <strong>Country:</strong> {selectedUser.country}
              </p>
              <p>
                <strong>Status:</strong> {selectedUser.status}
              </p>
              <p>
                <strong>Joined:</strong>{" "}
                {selectedUser?.createdAt
                  ?.slice(0, 10)
                  ?.split("-")
                  ?.reverse()
                  .join("-")}
              </p>
              <div className="flex items-center border p-1 rounded pt-2">
                <label className="block font-medium mb-1">Role:</label>
                <select
                  value={editableRole}
                  onChange={(e) => setEditableRole(e.target.value)}
                  className="w-full outline-0 px-4 mb-1"
                >
                  <option value="User">User</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <button
                onClick={handleUpdateRole}
                className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
