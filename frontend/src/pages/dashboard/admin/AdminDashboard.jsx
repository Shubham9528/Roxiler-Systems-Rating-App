import { useEffect, useState } from "react";
import { Users, Store, Star, AlertCircle, RefreshCw } from "lucide-react";
import api from "../../../utils/api";
import StatCard from "../components/StatCard";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get("/admin/dashboard");
      setStats(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load dashboard statistics.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4 text-slate-400">
          <RefreshCw className="animate-spin text-indigo-500" size={32} />
          <p className="font-medium">Loading statistics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4 text-rose-400 bg-rose-500/10 p-8 rounded-2xl border border-rose-500/20 max-w-md text-center">
          <AlertCircle size={48} />
          <p className="font-semibold">{error}</p>
          <button
            onClick={fetchStats}
            className="mt-4 px-6 py-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 rounded-lg transition-colors font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            System Overview
          </h1>
          <p className="text-slate-400 mt-1">
            Real-time statistics across the platform.
          </p>
        </div>
        <button
          onClick={fetchStats}
          className="p-2 text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 rounded-lg transition-all active:scale-95"
          title="Refresh Data"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Users"
          value={stats?.totalUsers || 0}
          icon={Users}
          colorClass="from-blue-500 to-cyan-500"
        />
        <StatCard
          title="Total Stores"
          value={stats?.totalStores || 0}
          icon={Store}
          colorClass="from-purple-500 to-pink-500"
        />
        <StatCard
          title="Total Ratings"
          value={stats?.totalRatings || 0}
          icon={Star}
          colorClass="from-amber-500 to-orange-500"
        />
      </div>
    </div>
  );
}
