import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import DataTable from "../components/DataTable";
import Modal from "../../../components/Modal";
import {
  validateName,
  validateEmail,
  validatePassword,
  validateAddress,
} from "../../../utils/validators";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "user",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  ///----------------------------PREV BUGGY CODE-------------------------------////

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      address: validateAddress(formData.address),
    };

    if (Object.values(newErrors).some((err) => err)) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/admin/users", formData);
      toast.success("User added successfully");
      setIsModalOpen(false);
      setFormData({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "user",
      });
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add user");
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    {
      key: "role",
      label: "Role",
      render: (val) => (
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
            val === "admin"
              ? "bg-indigo-50 text-indigo-600 border border-indigo-100"
              : val === "store_owner"
                ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                : "bg-slate-100 text-slate-600 border border-slate-200"
          }`}
        >
          {val}
        </span>
      ),
    },
    {
      key: "address",
      label: "Address",
      render: (val) => (
        <div className="max-w-[200px] truncate text-slate-600" title={val}>
          {val}
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-indigo-600" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Users</h1>
          <p className="text-slate-500 text-sm">
            Manage platform users, admins, and store owners.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors"
        >
          <Plus size={16} /> Add User
        </button>
      </div>

      <DataTable
        columns={columns}
        data={users}
        onRowClick={(row) => navigate(`/admin/users/${row.id}`)}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New User"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full bg-slate-50 border ${errors.name ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"} rounded-lg px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-colors`}
              placeholder="Full Name"
            />
            {errors.name && (
              <p className="text-rose-600 text-xs mt-1 font-medium">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full bg-slate-50 border ${errors.email ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"} rounded-lg px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-colors`}
              placeholder="user@example.com"
            />
            {errors.email && (
              <p className="text-rose-600 text-xs mt-1 font-medium">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full bg-slate-50 border ${errors.password ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"} rounded-lg px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-colors`}
              placeholder="Password"
            />
            {errors.password && (
              <p className="text-rose-600 text-xs mt-1 font-medium">{errors.password}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            >
              <option value="user">User</option>
              <option value="store_owner">Store Owner</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className={`w-full bg-slate-50 border ${errors.address ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"} rounded-lg px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-colors resize-none`}
              placeholder="Full address"
            />
            {errors.address && (
              <p className="text-rose-600 text-xs mt-1 font-medium">{errors.address}</p>
            )}
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors font-medium text-sm"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center min-w-[100px] px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
            >
              {submitting ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                "Save User"
              )}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
