import { Activity } from "lucide-react";

export default function DensityBadge({ level }) {
  let colors = "bg-slate-100 text-slate-500 border-slate-200";
  if (level === "HIGH" || level === "SEVERE") {
    colors = "bg-red-50 text-red-600 border-red-100";
  } else if (level === "MEDIUM") {
    colors = "bg-amber-50 text-amber-600 border-amber-100";
  } else if (level === "LOW") {
    colors = "bg-emerald-50 text-emerald-600 border-emerald-100";
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold border ${colors}`}
    >
      <Activity size={12} /> {level} DENSITY
    </span>
  );
}
