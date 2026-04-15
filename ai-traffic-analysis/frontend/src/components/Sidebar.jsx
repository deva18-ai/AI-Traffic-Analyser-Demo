import { NavLink } from "react-router-dom";
import { LayoutDashboard, Video, BarChart2, AlertTriangle, FileText, Settings } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user } = useAuth();

  const links = [
    { name: "Dashboard", to: "/", icon: LayoutDashboard },
    { name: "Livestream", to: "/livestream", icon: Video },
    { name: "Analytics", to: "/analytics", icon: BarChart2 },
    { name: "Incidents", to: "/results", icon: AlertTriangle },
    { name: "Reports", to: "/reports", icon: FileText },
    { name: "Settings", to: "/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white min-h-screen border-r border-slate-200 flex flex-col pt-6 pb-4 shadow-sm w-full">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 mb-8">
        <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center shadow-sm">
          <BarChart2 size={18} />
        </div>
        <div className="font-bold text-slate-800 leading-tight">
          AI Traffic<br />Analyzer
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                isActive
                  ? "bg-slate-100 text-slate-900"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              }`
            }
          >
            <link.icon size={18} />
            {link.name}
          </NavLink>
        ))}
      </nav>

      {/* User Profile bottom */}
      <div className="px-6 mt-auto">
        <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
          <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden shrink-0">
            {/* Dummy profile image */}
            <img src="https://i.pravatar.cc/100?img=11" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-slate-800 truncate">{user?.name || "A. Chen"}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email || "aachen@aitraffic.io"}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
