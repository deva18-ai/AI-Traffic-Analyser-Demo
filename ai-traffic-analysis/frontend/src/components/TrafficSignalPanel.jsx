import { Timer } from "lucide-react";

export default function TrafficSignalPanel({ laneCounts, signalTiming, emergencyStatus }) {
  if (!laneCounts || Object.keys(laneCounts).length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-center text-slate-500">
        Signal timing data unavailable.
      </div>
    );
  }

  // Basic derivation for UI visual
  const lanes = Object.keys(laneCounts);
  const dominantLane = lanes.reduce((a, b) => (laneCounts[a] > laneCounts[b] ? a : b));

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
      <h3 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <Timer size={18} className="text-emerald-500" /> Optimal Signal Timing
      </h3>

      {emergencyStatus?.emergency ? (
        <div className="flex-1 flex flex-col items-center justify-center bg-red-50 border border-red-100 rounded-xl p-4 text-center">
          <div className="w-16 h-16 rounded-full bg-red-500 border-4 border-red-200 flex items-center justify-center mb-3 animate-pulse">
            <span className="text-white font-bold text-xl">ERR</span>
          </div>
          <p className="text-red-700 font-bold mb-1">EMERGENCY OVERRIDE</p>
          <p className="text-sm text-red-500 font-medium">Standard timing suspended.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-center flex flex-col items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-emerald-500 shadow-sm mb-2" />
              <p className="text-xs text-emerald-700 font-semibold uppercase">Green Phase Lane</p>
              <p className="font-bold text-emerald-900 text-lg">{dominantLane}</p>
            </div>
            <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-center flex flex-col items-center justify-center">
               <div className="w-10 h-10 rounded-full bg-red-500 shadow-sm mb-2" />
               <p className="text-xs text-red-700 font-semibold uppercase">Red Phase Lanes</p>
               <p className="font-bold text-red-900 text-lg">
                 {lanes.filter((l) => l !== dominantLane).join(", ") || "None"}
               </p>
            </div>
          </div>
          
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-600">Calculated Cycle</span>
            <span className="font-bold text-slate-900 text-lg">{signalTiming || "60"}s</span>
          </div>
        </div>
      )}
    </div>
  );
}
