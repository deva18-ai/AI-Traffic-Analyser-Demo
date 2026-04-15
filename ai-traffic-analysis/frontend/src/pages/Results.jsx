import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getResults } from "../services/api";
import DensityBadge from "../components/DensityBadge";
import { AlertTriangle, Car, ChevronRight, Search } from "lucide-react";

export default function Results() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getResults()
      .then((r) => setResults(r.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center p-12 text-slate-400 font-medium animate-pulse">Loading system logs...</div>;

  if (!results.length) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm text-slate-500">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
          <Search size={24} />
        </div>
        <p className="text-lg font-semibold text-slate-700">No logs found.</p>
        <p className="text-sm mt-1 mb-6 text-slate-500">Upload your first image or video to see analysis results.</p>
        <Link to="/upload" className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2.5 px-6 rounded-xl transition-colors">
          Initiate New Scan
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      <h1 className="text-2xl font-bold text-slate-800">System Logs</h1>
      <div className="space-y-4">
        {results.map((r) => (
          <Link
            key={r.id}
            to={`/results/${r.id}`}
            className="flex items-center gap-4 bg-white border border-slate-200 hover:border-emerald-300 rounded-2xl p-4 transition-all group shadow-sm hover:shadow-md"
          >
            <img
              src={r.processed_url}
              alt={r.filename}
              className="w-24 h-16 object-cover rounded-lg bg-slate-100 shrink-0 border border-slate-200"
              onError={(e) => { e.target.style.display = "none"; }}
            />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-slate-800 truncate group-hover:text-emerald-600 transition-colors text-lg">{r.filename}</p>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Processed: {new Date(r.created_at).toLocaleString()}
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                  <Car size={12} className="text-slate-500" /> {r.total_vehicles} Vehicles
                </span>
                {r.violation_count > 0 && (
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded-md">
                    <AlertTriangle size={12} className="text-red-500" /> {r.violation_count} Violations
                  </span>
                )}
                <DensityBadge level={r.density_level} />
              </div>
            </div>
            <ChevronRight size={20} className="text-slate-400 group-hover:text-emerald-500 transition-colors shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
}
