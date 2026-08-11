import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  MapPin,
  Calendar,
  Store,
  Star,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get(`/admin/users/${id}`);
        setUser(res.data);
      } catch (err) {
        toast.error(
          err.response?.data?.message || "Failed to load user details",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-indigo-500" size={32} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">User not found.</p>
        <button
          onClick={() => navigate("/admin/users")}
          className="mt-4 text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          Back to Users
        </button>
      </div>
    );
  }

  const roleStyles = {
    admin: "bg-indigo-50 text-indigo-600 border border-indigo-100",
    store_owner: "bg-emerald-50 text-emerald-600 border border-emerald-100",
    user: "bg-slate-100 text-slate-600 border border-slate-200",
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/admin/users")}
          className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          title="Back to Users"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Details</h1>
          <p className="text-slate-500 text-sm">
            View detailed information about the user.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info Card */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-xl p-6 shadow-sm">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
              <User size={32} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">{user.name}</h2>
              <span
                className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${roleStyles[user.role]}`}
              >
                {user.role}
              </span>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="flex items-start gap-3">
              <Mail className="text-slate-400 mt-1" size={18} />
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Email Address
                </p>
                <p className="text-slate-900 font-medium">{user.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="text-slate-400 mt-1" size={18} />
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Physical Address
                </p>
                <p className="text-slate-900 font-medium">
                  {user.address || (
                    <span className="text-slate-400 italic">Not provided</span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="text-slate-400 mt-1" size={18} />
              <div>
                <p className="text-sm font-medium text-slate-500">Joined On</p>
                <p className="text-slate-900 font-medium">
                  {new Date(user.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Store Owner Card (Conditional) */}
        {user.role === "store_owner" && (
          <div className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-sm h-fit">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Store size={20} className="text-indigo-600" />
              Store Information
            </h3>

            {user.store ? (
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Store Name
                  </p>
                  <p className="text-slate-900 font-semibold">{user.store.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Store Address
                  </p>
                  <p className="text-slate-900 line-clamp-2">
                    {user.store.address || "N/A"}
                  </p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500 mb-1">
                        Average Rating
                      </p>
                      <div className="flex items-center gap-2">
                        <Star
                          className="text-amber-400 fill-amber-400"
                          size={18}
                        />
                        <span className="text-xl font-bold text-slate-900">
                          {user.store.average_rating}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-500 mb-1">
                        Total Ratings
                      </p>
                      <span className="text-lg font-semibold text-slate-900">
                        {user.store.total_ratings}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-slate-500 text-sm">No store assigned yet.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
