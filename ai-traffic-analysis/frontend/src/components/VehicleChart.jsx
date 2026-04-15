import { Bar } from "react-chartjs-2";
import "chart.js/auto";

export default function VehicleChart({ counts }) {
  if (!counts) return null;

  const labels = Object.keys(counts);
  const data = Object.values(counts);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Vehicles",
        data,
        backgroundColor: "#10b981", // emerald-500
        borderRadius: 4,
        barPercentage: 0.6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { 
        beginAtZero: true, 
        grid: { color: "#f1f5f9" }, 
        border: { display: false },
        ticks: { color: "#64748b", font: { family: "Inter", size: 11 } }
      },
      x: { 
        grid: { display: false }, 
        border: { display: false },
        ticks: { color: "#64748b", font: { family: "Inter", size: 11, weight: "600" } }
      },
    },
  };

  return (
    <div className="h-48 w-full">
      <Bar data={chartData} options={options} />
    </div>
  );
}
