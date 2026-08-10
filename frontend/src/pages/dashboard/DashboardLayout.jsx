import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Sidebar from "./components/Sidebar";

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-900 flex text-slate-200">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-slate-800/50 backdrop-blur border-b border-slate-700/50 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700/50 transition-colors"
            >
              <Menu size={24} />
            </button>
            <div className="hidden sm:block">
              <span className="text-sm font-medium text-slate-400">Welcome back, </span>
              <span className="font-bold text-white">{user?.name || "User"}</span>
            </div>
          </div>

          <button 
            onClick={logout}
            className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-700/30 hover:bg-slate-700/50 px-4 py-2 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {/* Dashboard pages will be rendered here by the React Router */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
