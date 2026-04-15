import { AlertTriangle, CheckCircle, AlertCircle } from "lucide-react";

const LEVEL_CONFIG = {
  CRITICAL: {
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-600",
    icon: AlertTriangle,
    iconColor: "text-red-500",
  },
  WARNING: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-600",
    icon: AlertCircle,
    iconColor: "text-amber-500",
  },
  OK: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-600",
    icon: CheckCircle,
    iconColor: "text-emerald-500",
  },
};

export default function TrafficAlertCard({ trafficAlert, totalVehicles }) {
  if (!trafficAlert) return null;

  const level = trafficAlert.level || "OK";
  const cfg = LEVEL_CONFIG[level] || LEVEL_CONFIG.OK;
  const Icon = cfg.icon;

  return (
    <div className={`flex items-center gap-4 ${cfg.bg} border ${cfg.border} rounded-2xl px-5 py-4 shadow-sm`}>
      <Icon size={24} className={`${cfg.iconColor} shrink-0 ${level !== "OK" ? "animate-pulse" : ""}`} />
      <div className="flex-1">
        <p className={`font-bold text-base ${cfg.text}`}>{trafficAlert.alert}</p>
        <p className="text-slate-500 text-sm mt-0.5 font-medium">
          {totalVehicles} Entities Detected
        </p>
      </div>
      <span
        className={`text-[11px] uppercase font-bold px-3 py-1 rounded-full border ${cfg.border} ${cfg.text} bg-white/50`}
      >
        {level}
      </span>
    </div>
  );
}
