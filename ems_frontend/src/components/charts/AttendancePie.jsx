import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useTheme } from "../../contexts/ThemeContext";

const COLORS = ["#10b981", "#f59e0b", "#ef4444"];

export default function AttendancePie({ presentDays, absentDays }) {
  const { isDarkMode } = useTheme();
  
  const data = [
    { name: "Present", value: presentDays, color: "#10b981" },
    { name: "Absent", value: absentDays, color: "#ef4444" },
  ];

  const total = presentDays + absentDays;
  const presentPercentage = total > 0 ? ((presentDays / total) * 100).toFixed(1) : 0;

  const CustomLegend = ({ payload }) => {
    return (
      <div className="flex justify-center space-x-6 mt-4">
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div
              className="w-4 h-4 rounded-full shadow-sm"
              style={{ backgroundColor: entry.color }}
            ></div>
            <span className={`text-sm font-medium ${isDarkMode ? "text-slate-300" : "text-gray-700"}`}>
              {entry.value}: {entry.payload.value} days
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={`p-6 transition-all duration-300 ${
      isDarkMode ? "" : "bg-white"
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-lg">📊</span>
          </div>
          <div>
            <h3 className={`text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
              Attendance Overview
            </h3>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
              Monthly attendance breakdown
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
            Total Days
          </p>
          <p className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
            {total}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={120}
              innerRadius={60}
              dataKey="value"
              stroke="none"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={index} 
                  fill={COLORS[index]} 
                  className="hover:opacity-80 transition-opacity cursor-pointer"
                />
              ))}
            </Pie>
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Stats */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className={`text-sm font-medium ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
              Attendance Rate
            </p>
            <p className={`text-2xl font-bold ${isDarkMode ? "text-green-400" : "text-green-600"}`}>
              {presentPercentage}%
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className={`p-4 rounded-xl border ${
          isDarkMode 
            ? "bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-green-500/30"
            : "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200"
        }`}>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">✓</span>
            </div>
            <div>
              <p className={`text-sm font-medium ${isDarkMode ? "text-green-300" : "text-green-800"}`}>
                Present Days
              </p>
              <p className={`text-xl font-bold ${isDarkMode ? "text-green-400" : "text-green-700"}`}>
                {presentDays}
              </p>
            </div>
          </div>
        </div>
        
        <div className={`p-4 rounded-xl border ${
          isDarkMode 
            ? "bg-gradient-to-r from-red-500/10 to-rose-500/10 border-red-500/30"
            : "bg-gradient-to-r from-red-50 to-rose-50 border-red-200"
        }`}>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">✗</span>
            </div>
            <div>
              <p className={`text-sm font-medium ${isDarkMode ? "text-red-300" : "text-red-800"}`}>
                Absent Days
              </p>
              <p className={`text-xl font-bold ${isDarkMode ? "text-red-400" : "text-red-700"}`}>
                {absentDays}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
