import { Bell, ChevronDown, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Header({ title = "Dashboard" }) {
  const { user, logout } = useAuth();
  
  // Format current date matching the mockup
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' });
  const timeStr = now.toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' });

  return (
    <header className="h-20 bg-slate-50/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
      <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
      
      <div className="flex items-center gap-6">
        <div className="text-sm text-slate-500 font-medium">
          {dateStr} - {timeStr}
        </div>
        
        <div className="w-px h-6 bg-slate-200"></div>
        
        <button className="relative text-slate-500 hover:text-slate-700 transition-colors">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-500 border border-white"></span>
        </button>
        
        <button onClick={logout} className="flex items-center gap-2 hover:bg-slate-100 p-1.5 rounded-lg transition-colors cursor-pointer" title="Click to logout">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
            <User size={16} />
          </div>
          <span className="text-sm font-semibold text-slate-700">{user?.name || "A. Chen"}</span>
          <ChevronDown size={14} className="text-slate-400" />
        </button>
      </div>
    </header>
  );
}
