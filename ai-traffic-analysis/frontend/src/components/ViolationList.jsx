import { AlertTriangle } from "lucide-react";

export default function ViolationList({ violations }) {
  if (!violations || violations.length === 0) {
    return (
      <div className="text-slate-400 text-sm italic flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <div className="w-2 h-2 rounded-full bg-emerald-500"></div> No violations logged.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {violations.map((v, i) => (
        <div
          key={i}
          className="flex items-start gap-3 bg-red-50/50 border border-red-100 p-4 rounded-xl transition-colors hover:bg-red-50"
        >
          <div className="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
             <AlertTriangle size={16} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-red-700 capitalize">
              {v.type.replace(/_/g, " ")}
            </p>
            <p className="text-xs text-red-500/80 mt-1 uppercase font-semibold">Track ID: {v.track_id}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
