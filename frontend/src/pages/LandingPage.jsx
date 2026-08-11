import { Link } from "react-router-dom";
import { Star, ShieldCheck, Store, Users, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      {/* Background Orbs / Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-300/30 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-300/30 rounded-full blur-3xl pointer-events-none translate-y-1/2" />

      {/* Header */}
      <header className="h-20 border-b border-slate-200/80 backdrop-blur-md sticky top-0 z-40 bg-white/70">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl shadow-lg shadow-indigo-500/20">
              <Store className="text-white" size={24} />
            </div>
            <span className="text-xl font-semibold text-slate-900">
              Roxiler Rating
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all duration-200"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="px-5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-200"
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100/80 backdrop-blur-sm text-xs font-medium text-indigo-600 shadow-sm">
            <Star size={14} className="fill-indigo-600 text-indigo-600" />
            <span>Empowering Transparent Store Reviews</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Discover & Rate Stores <br />
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
              With Confidence
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
            The premier platform connecting users with quality stores. Share your ratings, explore verified business reviews, and monitor store performance seamlessly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/signup"
              className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 group"
            >
              <span>Create Free Account</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-medium bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 shadow-sm transition-all flex items-center justify-center"
            >
              Sign In to Your Dashboard
            </Link>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          <div className="bg-white/80 backdrop-blur border border-slate-200/80 shadow-sm rounded-2xl p-8 hover:border-indigo-200 hover:shadow-md transition-all duration-300 group">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
              <Star size={28} />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Interactive Ratings</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-normal">
              Users can rate registered stores on a 1–5 star scale, edit previous ratings anytime, and discover top-rated local stores.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur border border-slate-200/80 shadow-sm rounded-2xl p-8 hover:border-violet-200 hover:shadow-md transition-all duration-300 group">
            <div className="p-3 bg-violet-50 text-violet-600 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
              <Users size={28} />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Admin Control Center</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-normal">
              System administrators manage platform metrics, add stores, onboard store owners, and monitor active users with powerful sorting & filtering tools.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur border border-slate-200/80 shadow-sm rounded-2xl p-8 hover:border-purple-200 hover:shadow-md transition-all duration-300 group">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Store Owner Dashboards</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-normal">
              Store owners gain real-time visibility into overall customer sentiment, breakdown of raters, and average store ratings.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-500 font-normal">
        <p>© {new Date().getFullYear()} Roxiler Systems. All rights reserved.</p>
      </footer>
    </div>
  );
}

