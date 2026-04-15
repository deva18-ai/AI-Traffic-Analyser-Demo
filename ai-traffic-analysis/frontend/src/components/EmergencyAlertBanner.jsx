import { AlertTriangle } from "lucide-react";

export default function EmergencyAlertBanner({ emergencyStatus }) {
  if (!emergencyStatus?.emergency) return null;

  return (
    <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
            <AlertTriangle size={20} className="text-red-500 animate-pulse" />
        </div>
        <p className="font-bold text-lg">EMERGENCY VEHICLE DETECTED</p>
      </div>
      <p className="font-bold text-red-600 bg-red-100 px-3 py-1 rounded-full text-sm border border-red-200">
        ACTION REQUIRES OVERRIDE
      </p>
    </div>
  );
}
