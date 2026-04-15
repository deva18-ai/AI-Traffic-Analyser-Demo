import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bar, Doughnut } from "react-chartjs-2";
import { getResults } from "../services/api";
import { 
  MoreHorizontal, Car, Truck, Bus, 
  Clock, AlertTriangle, Monitor, RotateCcw, Volume2
} from "lucide-react";
import "chart.js/auto";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getResults()
      .then((r) => {
        setData(r.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load dashboard data.");
        setLoading(false);
      });
  }, []);

  // Aggregations from real data
  const totalProcessed = data.length;
  // Let's use latest data for the main visual, or fallback to mock
  const latest = data[0] || {};
  
  // Real or mock data processing
  const cars = latest?.vehicle_counts?.car || 14210;
  const trucks = latest?.vehicle_counts?.truck || 3451;
  const buses = latest?.vehicle_counts?.bus || 1081;
  const bikes = latest?.vehicle_counts?.motorcycle || 1319; // For doughnut
  const totalTop = cars + trucks + buses;
  
  const percentage = (val) => Math.round((val / totalTop) * 100) || 0;

  // Chart configs to match exactly the image
  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { display: true, border: { display: false }, grid: { color: "#f1f5f9" } },
      x: { display: true, border: { display: false }, grid: { display: false } },
    },
  };
  
  const peakFlowOptions = { ...barOptions, scales: { ...barOptions.scales, y: { display: true, border: { display: false }, grid: { display: false } } } };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 pb-12">
      
      {/* LEFT COLUMN: 1/4 Width */}
      <div className="lg:col-span-1 space-y-6 flex flex-col">
        {/* Top Vehicles */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-5 flex-shrink-0">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Top Vehicles</h2>
          
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-500">
                    <Car size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-700">Cars</p>
                    <p className="text-lg font-bold text-slate-900 leading-tight">{cars.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-sm text-slate-500 font-medium">[{percentage(cars)}%]</div>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${percentage(cars)}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500">
                    <Truck size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-700">Trucks</p>
                    <p className="text-lg font-bold text-slate-900 leading-tight">{trucks.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-sm text-slate-500 font-medium">[{percentage(trucks)}%]</div>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full" style={{ width: `${percentage(trucks)}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
                    <Bus size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-700">Buses</p>
                    <p className="text-lg font-bold text-slate-900 leading-tight">{buses.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-sm text-slate-500 font-medium">[{percentage(buses)}%]</div>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: `${percentage(buses)}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Traffic Flow Bar Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-5 flex flex-col flex-1 min-h-[300px]">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Traffic Flow</h2>
              <p className="text-xs text-slate-500">Cars/min<br/>Bar Chart [12:00-15:00]</p>
            </div>
            <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={20} /></button>
          </div>
          <div className="flex-1 w-full h-[200px] mt-2">
            <Bar
              data={{
                labels: ["12:00", "", "", "13:00", "", "", "15:00"],
                datasets: [{
                  data: [50, 37, 35, 38, 52, 62, 51, 47, 32],
                  backgroundColor: "#10b981",
                  borderRadius: 2,
                  barPercentage: 0.7,
                }]
              }}
              options={barOptions}
            />
          </div>
        </div>
      </div>

      {/* RIGHT BLOCK: 3/4 Width Main Area */}
      <div className="lg:col-span-3 flex flex-col gap-6">
        
        {/* Top Sub-Grid: Live Feed + Side Stats */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 flex-1">
          
          {/* Live Traffic Feed */}
          <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200/60 p-5 flex flex-col">
             <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Live Traffic Feed</h2>
                <p className="text-sm text-slate-500">Livestream - Intersection A, San Francisco</p>
              </div>
              <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={20} /></button>
            </div>
            
            <div className="flex-1 w-full bg-slate-100 rounded-xl overflow-hidden relative min-h-[300px]">
               {latest?.processed_url ? (
                  latest.media_type === "image" ? (
                    <img src={latest.processed_url} alt="feed" className="w-full h-full object-cover" />
                  ) : (
                    <video src={latest.processed_url} autoPlay loop muted className="w-full h-full object-cover" />
                  )
               ) : (
                 <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-800 relative">
                    <img src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" className="opacity-60 absolute inset-0 w-full h-full object-cover mix-blend-overlay" alt="placeholder traffic" />
                 </div>
               )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-sm">
                <span className="flex items-center gap-1.5 text-emerald-600 font-medium bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live
                </span>
                <span className="flex items-center gap-1.5 text-red-600 font-medium bg-red-50 px-2.5 py-1 rounded-md border border-red-100">
                  <div className="w-2 h-2 rounded-full bg-red-500" /> Rec
                </span>
                <span className="text-slate-600 font-medium bg-slate-100 px-2.5 py-1 rounded-md">Cam 1</span>
                <span className="flex items-center gap-1 text-slate-600 font-medium bg-slate-100 px-2.5 py-1 rounded-md"><Clock size={14}/> 14:32:01</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                 <Monitor size={18} className="cursor-pointer hover:text-slate-600" />
                 <RotateCcw size={18} className="cursor-pointer hover:text-slate-600" />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
              <p className="text-slate-700 font-medium">Today&apos;s Total: <span className="text-lg font-bold text-slate-900 border-b border-transparent">18,742</span></p>
              <div className="flex items-center gap-2 text-emerald-600 font-semibold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_5px_theme(colors.emerald.500)]" /> Normal Flow
              </div>
            </div>
          </div>

          {/* Right Side Stats Stack */}
          <div className="xl:col-span-1 flex flex-col gap-6">
            
            {/* Current Count */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-5 flex-1">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center justify-between">
                Current Count
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2"><Car size={16} /> <span className="font-medium">Cars</span></div>
                  <span className="font-bold text-slate-900 text-lg">247</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2"><Truck size={16} /> <span className="font-medium">Trucks</span></div>
                  <span className="font-bold text-slate-900 text-lg">51</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2"><Bus size={16} /> <span className="font-medium">Buses</span></div>
                  <span className="font-bold text-slate-900 text-lg">14</span>
                </div>
              </div>
            </div>

            {/* Average Speed */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-5 flex-1 relative">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center justify-between">
                Average Speed
                <Monitor size={16} className="text-slate-400" />
              </h2>
              <div className="space-y-4 relative">
                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2"><Car size={16} /> <span className="font-medium">Cars</span></div>
                  <span className="font-bold text-slate-900">32 <span className="text-sm font-medium text-slate-500">mph</span></span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2"><Truck size={16} /> <span className="font-medium">Trucks</span></div>
                  <span className="font-bold text-slate-900">26 <span className="text-sm font-medium text-slate-500">mph</span></span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <div className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2"/></svg> <span className="font-medium">Bikes</span></div>
                 <span className="font-bold text-slate-900">18 <span className="text-sm font-medium text-slate-500">mph</span></span>
                </div>
              </div>
            </div>

            {/* Incident Alerts */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-5">
              <h2 className="text-md font-bold text-slate-800 mb-3 flex items-center justify-between">
                Incident Alerts
                <AlertTriangle size={16} className="text-slate-400" />
              </h2>
              <div className="text-emerald-600 font-semibold flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                None Detected
              </div>
              <p className="text-sm text-slate-400 mt-1 ml-4">0 active</p>
            </div>

          </div>
        </div>

        {/* Bottom Sub-Grid: Doughnut & Peak Hours */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          
          {/* Classification Doughnut */}
          <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200/60 p-5 flex flex-col justify-between">
             <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold text-slate-800">Vehicle Classification</h2>
                <Volume2 size={18} className="text-slate-400" />
             </div>
             <div className="flex items-center justify-between flex-1 relative h-[180px]">
                <div className="w-3/5 h-full relative">
                  <Doughnut
                    data={{
                      labels: ["Cars", "Trucks", "Buses", "Bikes"],
                      datasets: [{
                        data: [72, 16, 5, 7],
                        backgroundColor: ["#10b981", "#fbbf24", "#eab308", "#94a3b8"],
                        borderWidth: 0,
                        cutout: "70%",
                      }]
                    }}
                    options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }}
                  />
                </div>
                <div className="w-2/5 pl-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-slate-600 font-medium"><div className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Cars</span>
                    <span className="font-bold text-slate-900">72%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-slate-600 font-medium"><div className="w-2.5 h-2.5 rounded-sm bg-amber-400" /> Trucks</span>
                    <span className="font-bold text-slate-900">16%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-slate-600 font-medium"><div className="w-2.5 h-2.5 rounded-sm bg-yellow-500" /> Buses</span>
                    <span className="font-bold text-slate-900">5%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-slate-600 font-medium"><div className="w-2.5 h-2.5 rounded-sm bg-slate-400" /> Bikes</span>
                    <span className="font-bold text-slate-900">7%</span>
                  </div>
                </div>
             </div>
          </div>

          {/* Peak Traffic Hours Bar */}
          <div className="xl:col-span-3 bg-white rounded-2xl shadow-sm border border-slate-200/60 p-5 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-800">Peak Traffic Hours</h2>
              <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={20} /></button>
            </div>
            <div className="flex-1 w-full h-[180px]">
              <Bar
                data={{
                  labels: ["8AM", "9AM", "10AM", "11AM", "2PM", "3PM", "4PM", "5PM", "6PM", "7PM", "8PM"],
                  datasets: [{
                    data: [500, 800, 1300, 1600, 1100, 850, 1200, 1350, 700, 450, 150],
                    backgroundColor: "#10b981",
                    borderRadius: 4,
                  }]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    y: { 
                      display: true, 
                      suggestedMax: 2000, 
                      grid: { color: "#f8fafc", tickLength: 0 },
                      border: { display: false },
                      ticks: { stepSize: 500, color: "#94a3b8", font: { size: 10 } }
                    },
                    x: { 
                      display: true, 
                      grid: { display: false },
                      border: { display: false },
                      ticks: { color: "#64748b", font: { size: 10, weight: "500" } }
                    },
                  },
                }}
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
