import { Bar } from "react-chartjs-2";
import "chart.js/auto";
import { Activity } from "lucide-react";

export default function LaneDensityChart({ laneCounts }) {
  if (!laneCounts || Object.keys(laneCounts).length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-center text-slate-500">
        No lane data available.
      </div>
    );
  }

  const chartData = {
    labels: Object.keys(laneCounts),
    datasets: [
      {
        label: "Vehicles per Lane",
        data: Object.values(laneCounts),
        backgroundColor: "#3b82f6", // blue-500
        borderRadius: 4,
        barPercentage: 0.6,
      },
    ],
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-[300px] flex flex-col">
      <h3 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <Activity size={18} className="text-blue-500" /> Lane Density Analysis
      </h3>
      <div className="flex-1 w-full relative">
        <Bar
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: { grid: { color: "#f1f5f9" }, border: { display: false }, ticks: { color: "#64748b" } },
              x: { grid: { display: false }, border: { display: false }, ticks: { color: "#64748b", font: { weight: "600" } } },
            },
            plugins: { legend: { display: false } },
          }}
        />
      </div>
    </div>
  );
}
