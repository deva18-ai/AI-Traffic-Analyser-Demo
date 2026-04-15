export default function StatCard({ label, value, icon: Icon, color = "blue" }) {
  const colors = {
    blue: "bg-slate-900/80 border-cyber-cyan/40 text-cyber-cyan shadow-neon-cyan",
    red: "bg-slate-900/80 border-red-500/40 text-red-500 shadow-neon-red",
    green: "bg-slate-900/80 border-cyber-green/40 text-cyber-green shadow-neon-green",
    yellow: "bg-slate-900/80 border-amber-500/40 text-amber-500 shadow-neon-amber",
  };

  return (
    <div className={`rounded-sm border p-5 backdrop-blur-md transition-transform hover:-translate-y-1 group ${colors[color]}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-lcd">{label}</span>
        {Icon && <Icon size={20} className="opacity-80 group-hover:animate-pulse" />}
      </div>
      <div className="text-4xl font-lcd font-bold text-glow">{value ?? "—"}</div>
    </div>
  );
}
