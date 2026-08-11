import { useState, useEffect } from "react";
import {
  Loader2,
  Store,
  Star,
  MapPin,
  Mail,
  MessageSquareText,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import DataTable from "../components/DataTable";

export default function OwnerDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/store_owner/dashboard");
        setDashboardData(res.data);
      } catch (err) {
        if (err.response?.status === 404) {
          setError(err.response.data.message || "No store assigned.");
        } else {
          toast.error("Failed to load dashboard data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-indigo-600" size={32} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-slate-200 shadow-sm">
        <Store size={64} className="text-slate-400 mb-4" />
        <h2 className="text-xl font-semibold text-slate-900 mb-2">
          No Store Found
        </h2>
        <p className="text-slate-600">{error}</p>
        <p className="text-slate-400 text-sm mt-4 text-center max-w-sm">
          Please contact a system administrator to assign a store to your
          account.
        </p>
      </div>
    );
  }

  if (!dashboardData) return null;

  const { store, ratings } = dashboardData;

  const columns = [
    {
      key: "user_name",
      label: "Customer",
      render: (val, row) => (
        <div>
          <p className="text-sm font-medium text-slate-900">{val}</p>
          <p className="text-xs text-slate-500">{row.user_email}</p>
        </div>
      ),
    },
    {
      key: "rating",
      label: "Rating Given",
      render: (val) => (
        <div className="flex items-center gap-1">
          <Star className="text-amber-400 fill-amber-400" size={14} />
          <span className="font-medium text-slate-900">{val}</span>
        </div>
      ),
    },
    {
      key: "created_at",
      label: "Date Rated",
      render: (val) =>
        new Date(val).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Owner Dashboard</h1>
        <p className="text-slate-500 text-sm">
          Overview of your store's performance and ratings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Store Info Overview */}
        <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-xl p-6 shadow-sm">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
              <Store size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{store.name}</h2>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                  <Mail size={16} />
                  <span>{store.email}</span>
                </div>
                {store.address && (
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm max-w-[200px] truncate">
                    <MapPin size={16} className="shrink-0" />
                    <span className="truncate" title={store.address}>
                      {store.address}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 flex flex-col justify-center">
              <p className="text-sm font-medium text-slate-500 mb-2">
                Overall Average Rating
              </p>
              <div className="flex items-end gap-3">
                <div className="flex items-center gap-2">
                  <Star className="text-amber-400 fill-amber-400" size={32} />
                  <span className="text-4xl font-bold text-slate-900 leading-none">
                    {store.average_rating}
                  </span>
                </div>
                <span className="text-slate-400 mb-1">/ 5.0</span>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 flex flex-col justify-center">
              <p className="text-sm font-medium text-slate-500 mb-2">
                Total Customer Ratings
              </p>
              <div className="flex items-end gap-3">
                <div className="flex items-center gap-2">
                  <MessageSquareText className="text-indigo-600" size={32} />
                  <span className="text-4xl font-bold text-slate-900 leading-none">
                    {store.total_ratings}
                  </span>
                </div>
                <span className="text-slate-400 mb-1">reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">
          Customer Ratings List
        </h3>
        <DataTable columns={columns} data={ratings} />
      </div>
    </div>
  );
}
