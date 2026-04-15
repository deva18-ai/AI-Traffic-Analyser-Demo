import { Link, useLocation } from "react-router-dom";
import { Activity, Upload, List, LayoutDashboard } from "lucide-react";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/upload", label: "Analyze", icon: Upload },
  { to: "/results", label: "History", icon: List },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="bg-slate-950/80 backdrop-blur-md border-b border-cyber-cyan/30 shadow-[0_4px_30px_rgba(0,240,255,0.1)] px-4 py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-cyber-cyan font-bold text-lg font-lcd text-glow tracking-widest">
          <Activity size={22} className="text-cyber-cyan" />
          AI TRAFFIC OP-CENTER
        </Link>
        <div className="flex gap-2">
          {links.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-sm text-sm font-lcd tracking-wider transition-all duration-300 border
                ${pathname === to
                  ? "bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan shadow-neon-cyan text-glow"
                  : "text-slate-400 border-transparent hover:text-cyber-cyan hover:border-cyber-cyan/50"
                }`}
            >
              <Icon size={16} />
              {label.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
