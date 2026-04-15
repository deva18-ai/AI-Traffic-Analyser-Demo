import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Car, AlertTriangle } from "lucide-react";
import { getResult } from "../services/api";
import VehicleChart from "../components/VehicleChart";
import ViolationList from "../components/ViolationList";
import DensityBadge from "../components/DensityBadge";
import TrafficSignalPanel from "../components/TrafficSignalPanel";
import LaneDensityChart from "../components/LaneDensityChart";
import EmergencyAlertBanner from "../components/EmergencyAlertBanner";
import TrafficAlertCard from "../components/TrafficAlertCard";

export default function ResultDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getResult(id)
      .then((r) => setData(r.data))
      .catch(() => setError("Error: Could not load the specified log."));
  }, [id]);

  if (error) return <p className="text-red-500 font-medium">{error}</p>;
  if (!data) return <p className="text-slate-500 font-semibold animate-pulse p-12 text-center">Loading Log File...</p>;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4">
        <Link to="/results" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-emerald-500 hover:border-emerald-200 shadow-sm transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-slate-800 truncate px-2">{data.filename}</h1>
        <DensityBadge level={data.density_level} />
      </div>

      {/* Alert banners */}
      <EmergencyAlertBanner emergencyStatus={data.emergency_status} />
      <TrafficAlertCard trafficAlert={data.traffic_alert} totalVehicles={data.total_vehicles} />

      {/* Annotated output + vehicle stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 pt-5 pb-3 border-b border-slate-100">Telemetry Feed</p>
          {data.media_type === "image" ? (
            <img
              src={data.processed_url}
              alt="annotated"
              className="w-full object-contain max-h-[28rem] bg-slate-100 flex-1"
            />
          ) : (
            <video src={data.processed_url} controls className="w-full max-h-[28rem] bg-slate-100 flex-1" />
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4 text-emerald-600">
              <Car size={20} />
              <span className="font-semibold">Total Entities Detected</span>
            </div>
            <p className="text-5xl font-bold text-slate-800 mb-2">{data.total_vehicles}</p>
            <div className="mt-6 max-w-xs mx-auto">
              {/* Note: This component might also need styling updates separately */}
              <VehicleChart counts={data.vehicle_counts} />
            </div>
          </div>

          {data.vehicle_counts && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <p className="text-sm font-semibold text-slate-800 mb-4">Classification Breakdown</p>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(data.vehicle_counts).map(([type, count]) => (
                  <div key={type} className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 flex items-center justify-between">
                    <span className="text-sm font-medium capitalize text-slate-600">{type}</span>
                    <span className="text-base font-bold text-emerald-600">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lane density + signal control */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LaneDensityChart laneCounts={data.lane_counts} />
        <TrafficSignalPanel
          laneCounts={data.lane_counts}
          signalTiming={data.signal_timing}
          emergencyStatus={data.emergency_status}
        />
      </div>

      {/* Violations */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center">
             <AlertTriangle size={18} />
          </div>
          <span className="font-bold text-slate-800 text-lg">Security Breach Log</span>
          {data.violations?.length > 0 && (
            <span className="ml-auto bg-red-50 text-red-600 font-semibold border border-red-100 text-xs px-3 py-1 rounded-full">
              {data.violations.length} Logs
            </span>
          )}
        </div>
        <ViolationList violations={data.violations} />
      </div>

      <p className="text-xs font-medium text-slate-400 pl-2">
        Timestamp: {new Date(data.created_at).toLocaleString()}
      </p>
    </div>
  );
}
