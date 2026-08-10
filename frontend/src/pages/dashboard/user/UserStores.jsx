import { useState, useEffect } from "react";
import { Search, Loader2, Store, MapPin, Star } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import Modal from "../../../components/Modal";
import StarRating from "../../../components/StarRating";

export default function UserStores() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal State
  const [selectedStore, setSelectedStore] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [storeDetails, setStoreDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [submittingRating, setSubmittingRating] = useState(false);

  const fetchStores = async (query = "") => {
    try {
      setLoading(true);
      const res = await api.get(`/stores${query ? `?search=${query}` : ""}`);
      setStores(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load stores");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStores();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchStores(search);
  };

  const openStoreModal = async (store) => {
    setSelectedStore(store);
    setIsModalOpen(true);
    setDetailsLoading(true);
    setUserRating(0);

    try {
      const res = await api.get(`/stores/${store.id}`);
      setStoreDetails(res.data);
      if (res.data.user_rating) {
        setUserRating(res.data.user_rating);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to load store details",
      );
      setIsModalOpen(false);
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleRatingSubmit = async () => {
    if (!userRating) {
      toast.error("Please select a rating first");
      return;
    }

    setSubmittingRating(true);
    try {
      const payload = { rating: userRating };
      if (storeDetails.user_rating) {
        // Update existing rating
        await api.put(`/stores/${selectedStore.id}/rating`, payload);
        toast.success("Rating updated successfully");
      } else {
        // Create new rating
        await api.post(`/stores/${selectedStore.id}/rating`, payload);
        toast.success("Rating submitted successfully");
      }

      // Update local state to reflect changes without re-fetching everything
      setStoreDetails((prev) => ({ ...prev, user_rating: userRating }));
      fetchStores(search); // Refresh the list to get new averages
      setIsModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit rating");
    } finally {
      setSubmittingRating(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Stores</h1>
          <p className="text-slate-400 text-sm">
            Browse and rate stores in the platform.
          </p>
        </div>

        <form onSubmit={handleSearch} className="relative w-full sm:w-auto">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stores..."
            className="w-full sm:w-64 bg-slate-900 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-500 transition-colors"
          />
          <Search
            className="absolute left-3 top-2.5 text-slate-500"
            size={18}
          />
          <button type="submit" className="hidden">
            Search
          </button>
        </form>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="animate-spin text-indigo-500" size={32} />
        </div>
      ) : stores.length === 0 ? (
        <div className="text-center py-12 bg-slate-800/30 rounded-xl border border-slate-700/50">
          <Store className="mx-auto text-slate-500 mb-3" size={48} />
          <h3 className="text-lg font-medium text-white mb-1">
            No stores found
          </h3>
          <p className="text-slate-400 text-sm">
            Try adjusting your search criteria
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {stores.map((store) => (
            <div
              key={store.id}
              onClick={() => openStoreModal(store)}
              className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-indigo-500/50 rounded-xl p-5 cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/10"
            >
              <h3 className="text-lg font-semibold text-white truncate mb-2">
                {store.name}
              </h3>

              <div className="flex items-start gap-2 text-slate-400 mb-4">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <p className="text-sm line-clamp-2">
                  {store.address || "No address provided"}
                </p>
              </div>

              <div className="flex items-center gap-2 mt-auto pt-4 border-t border-slate-700/50">
                <Star className="text-amber-400 fill-amber-400" size={16} />
                <span className="text-white font-medium">
                  {store.average_rating}
                </span>
                <span className="text-slate-500 text-sm">Avg Rating</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedStore?.name || "Store Details"}
      >
        {detailsLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="animate-spin text-indigo-500" size={24} />
          </div>
        ) : storeDetails ? (
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-slate-400 mb-1">Address</p>
              <p className="text-white">{storeDetails.address || "N/A"}</p>
            </div>

            <div className="flex items-center gap-6 p-4 bg-slate-900 rounded-lg border border-slate-800">
              <div>
                <p className="text-sm text-slate-400 mb-1">Overall Rating</p>
                <div className="flex items-center gap-2">
                  <Star className="text-amber-400 fill-amber-400" size={20} />
                  <span className="text-xl font-bold text-white">
                    {storeDetails.average_rating}
                  </span>
                  <span className="text-sm text-slate-500">
                    ({storeDetails.total_ratings} reviews)
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-6">
              <h4 className="text-white font-medium mb-4">
                {storeDetails.user_rating ? "Your Rating" : "Rate this store"}
              </h4>
              <div className="flex flex-col items-center gap-4 bg-slate-900/50 p-6 rounded-xl border border-slate-700/50">
                <StarRating rating={userRating} setRating={setUserRating} />

                <button
                  onClick={handleRatingSubmit}
                  disabled={
                    submittingRating ||
                    !userRating ||
                    userRating === storeDetails.user_rating
                  }
                  className="w-full mt-2 inline-flex items-center justify-center py-2 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 disabled:text-slate-400 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  {submittingRating ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : storeDetails.user_rating ? (
                    "Update Rating"
                  ) : (
                    "Submit Rating"
                  )}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-slate-400 py-4">
            Failed to load details.
          </p>
        )}
      </Modal>
    </div>
  );
}
