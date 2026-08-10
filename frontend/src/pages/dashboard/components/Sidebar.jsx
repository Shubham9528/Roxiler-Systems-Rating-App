import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, Store, KeyRound, X } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

export default function Sidebar({ isOpen, setIsOpen }) {
  const { user } = useAuth();
  
  const role = user?.role || "user"; // fallback

  const getLinks = () => {
    switch (role) {
      case "superadmin": // Handling 'superadmin' just in case, based on memory, though plan says admin
      case "admin":
        return [
          { path: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
          { path: "/admin/users", label: "Users", icon: Users },
          { path: "/admin/stores", label: "Stores", icon: Store },
        ];
      case "store_owner":
        return [
          { path: "/owner/dashboard", label: "Dashboard", icon: LayoutDashboard },
          { path: "/owner/password", label: "Change Password", icon: KeyRound },
        ];
      case "user":
      default:
        return [
          { path: "/user/stores", label: "Browse Stores", icon: Store },
          { path: "/user/password", label: "Change Password", icon: KeyRound },
        ];
    }
  };

  const links = getLinks();

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <aside 
        className={`fixed lg:static top-0 left-0 h-full w-64 bg-slate-800 border-r border-slate-700/50 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } flex flex-col`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-700/50">
          <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Roxiler Rating
          </h2>
          <button 
            className="lg:hidden text-slate-400 hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
            Menu
          </div>
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => 
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive 
                      ? "bg-indigo-500/10 text-indigo-400 font-medium" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/30"
                  }`
                }
              >
                <Icon size={20} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
