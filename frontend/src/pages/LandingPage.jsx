import { Link } from "react-router-dom";
import { Star, ShieldCheck, Store, Users, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      {/* Background Orbs / Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none translate-y-1/2" />

      {/* Header */}
      <header className="h-20 border-b border-slate-800/80 backdrop-blur-md sticky top-0 z-40 bg-slate-900/60">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-xl shadow-lg shadow-indigo-500/20">
              <Store className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Roxiler Rating
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 transition-all duration-200"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-200"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-16 flex flex-col justify-center relative z-10">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700/60 backdrop-blur-sm text-xs font-medium text-indigo-400">
            <Star size={14} className="fill-indigo-400" />
            <span>Empowering Transparent Store Reviews</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Discover & Rate Stores <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              With Confidence
            </span>
          </h1>

          <p className="text-slate-400 text-lg sm:text-xl leading-relaxed">
            The premier platform connecting users with quality stores. Share your ratings, explore verified business reviews, and monitor store performance seamlessly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/signup"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
            >
              <span>Create Free Account</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white transition-all flex items-center justify-center"
            >
              Sign In to Your Dashboard
            </Link>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          <div className="bg-slate-800/40 backdrop-blur border border-slate-800 rounded-2xl p-8 hover:border-slate-700 transition-all duration-300 group">
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
              <Star size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Interactive Ratings</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Users can rate registered stores on a 1–5 star scale, edit previous ratings anytime, and discover top-rated local stores.
            </p>
          </div>

          <div className="bg-slate-800/40 backdrop-blur border border-slate-800 rounded-2xl p-8 hover:border-slate-700 transition-all duration-300 group">
            <div className="p-3 bg-violet-500/10 text-violet-400 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
              <Users size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Admin Control Center</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              System administrators manage platform metrics, add stores, onboard store owners, and monitor active users with powerful sorting & filtering tools.
            </p>
          </div>

          <div className="bg-slate-800/40 backdrop-blur border border-slate-800 rounded-2xl p-8 hover:border-slate-700 transition-all duration-300 group">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Store Owner Dashboards</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Store owners gain real-time visibility into overall customer sentiment, breakdown of raters, and average store ratings.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Roxiler Systems. All rights reserved.</p>
      </footer>
    </div>
  );
}
