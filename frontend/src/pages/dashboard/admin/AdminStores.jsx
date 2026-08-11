import { useState, useEffect } from "react";
import { Plus, Loader2, Star } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import DataTable from "../components/DataTable";
import Modal from "../../../components/Modal";
import {
  validateName,
  validateEmail,
  validateAddress,
} from "../../../utils/validators";

export default function AdminStores() {
  const [stores, setStores] = useState([]);
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    owner_id: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [storesRes, ownersRes] = await Promise.all([
        api.get("/admin/stores"),
        api.get("/admin/users?role=store_owner"),
      ]);
      setStores(storesRes.data);
      setOwners(ownersRes.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load stores data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();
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
      address: validateAddress(formData.address),
    };

    if (Object.values(newErrors).some((err) => err)) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = { ...formData };
      if (!payload.owner_id) {
        delete payload.owner_id;
      }

      await api.post("/admin/stores", payload);
      toast.success("Store added successfully");
      setIsModalOpen(false);
      setFormData({
        name: "",
        email: "",
        address: "",
        owner_id: "",
      });
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add store");
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    { key: "name", label: "Store Name" },
    { key: "email", label: "Email" },
    {
      key: "owner_name",
      label: "Owner",
      render: (val, row) => (
        <div>
          <p className="text-sm font-medium text-slate-900">
            {val || "Unassigned"}
          </p>
          {row.owner_email && (
            <p className="text-xs text-slate-500">{row.owner_email}</p>
          )}
        </div>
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
    {
      key: "average_rating",
      label: "Rating",
      render: (val, row) => (
        <div className="flex items-center gap-1">
          <Star className="text-amber-400 fill-amber-400" size={14} />
          <span className="font-medium text-slate-900">{val}</span>
          <span className="text-xs text-slate-500">({row.total_ratings})</span>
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
          <h1 className="text-2xl font-bold text-slate-900">Stores</h1>
          <p className="text-slate-500 text-sm">
            Manage stores and assign store owners.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors"
        >
          <Plus size={16} /> Add Store
        </button>
      </div>

      <DataTable columns={columns} data={stores} />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Store"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Store Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full bg-slate-50 border ${errors.name ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"} rounded-lg px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-colors`}
              placeholder="20-60 characters"
            />
            {errors.name && (
              <p className="text-rose-600 text-xs mt-1 font-medium">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full bg-slate-50 border ${errors.email ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"} rounded-lg px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-colors`}
              placeholder="store@example.com"
            />
            {errors.email && (
              <p className="text-rose-600 text-xs mt-1 font-medium">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Assign Owner
            </label>
            <select
              name="owner_id"
              value={formData.owner_id}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            >
              <option value="">Unassigned</option>
              {owners.map((owner) => (
                <option key={owner.id} value={owner.id}>
                  {owner.name} ({owner.email})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Store Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className={`w-full bg-slate-50 border ${errors.address ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"} rounded-lg px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-colors resize-none`}
              placeholder="Full address (optional, max 400 chars)"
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
              className="inline-flex items-center justify-center min-w-[100px] px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg shadow-sm transition-colors"
            >
              {submitting ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                "Save Store"
              )}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
