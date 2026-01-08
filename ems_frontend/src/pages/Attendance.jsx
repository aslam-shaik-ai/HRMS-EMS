import { useEffect, useState } from "react";
import { getAdminEmployeeAttendanceReport, getMyAttendanceReport } from "../api/attendanceApi";
import AttendancePie from "../components/charts/AttendancePie";
import EmployeeTable from "../components/table/EmployeeTable";
import { getRole } from "../auth/authService";
import DashboardLayout from "../components/layout/DashboardLayout";
import { useTheme } from "../contexts/ThemeContext";

export default function Attendance() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const { isDarkMode } = useTheme();

  const role = getRole();
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());

  useEffect(() => {
    if (role === "ADMIN" && selectedEmployeeId) {
      getAdminEmployeeAttendanceReport(selectedEmployeeId, month, year)
        .then((res) => setReport(res.data))
        .catch((err) => console.error("Attendance error", err))
        .finally(() => setLoading(false));
    }

    if (role === "EMPLOYEE") {
      getMyAttendanceReport(month, year)
        .then((res) => setReport(res.data))
        .catch((err) => console.error("Attendance error", err))
        .finally(() => setLoading(false));
    }
  }, [role, selectedEmployeeId, month, year]);

  if (role === "ADMIN" && !selectedEmployeeId) {
    return (
      <DashboardLayout title="Attendance Report">
        <div className="space-y-6">
          {/* Header */}
          <div className={`p-6 rounded-2xl border transition-all duration-300 ${
            isDarkMode 
              ? "gradient-card border-slate-700/50" 
              : "bg-white border-gray-200 shadow-lg"
          }`}>
            <div className="flex items-center gap-3">
              <span className="text-3xl">⏰</span>
              <div>
                <h2 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  Attendance Management
                </h2>
                <p className={`${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                  Select an employee to view their attendance report
                </p>
              </div>
            </div>
          </div>

          {/* Employee Selection */}
          <div className="transform transition-all duration-300 hover:scale-[1.01]">
            <EmployeeTable onSelectEmployee={setSelectedEmployeeId} />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (loading) {
    return (
      <DashboardLayout title="Attendance Report">
        <div className={`p-8 rounded-2xl border transition-all duration-300 ${
          isDarkMode 
            ? "gradient-card border-slate-700/50" 
            : "bg-white border-gray-200 shadow-lg"
        }`}>
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className={isDarkMode ? "text-slate-400" : "text-gray-600"}>
              Loading attendance report...
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!report) {
    return (
      <DashboardLayout title="Attendance Report">
        <div className={`p-8 rounded-2xl border transition-all duration-300 ${
          isDarkMode 
            ? "gradient-card border-red-500/30 bg-red-500/10" 
            : "bg-white border-red-200 shadow-lg"
        }`}>
          <div className="text-center">
            <span className="text-4xl mb-4 block">📊</span>
            <h3 className={`text-xl font-semibold mb-2 ${isDarkMode ? "text-red-400" : "text-red-600"}`}>
              No Attendance Data
            </h3>
            <p className={isDarkMode ? "text-red-300" : "text-red-500"}>
              No attendance data found for the selected period
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Attendance Report">
      <div className="space-y-8">
        {/* Header with Month Selector */}
        <div className={`p-6 rounded-2xl border transition-all duration-300 ${
          isDarkMode 
            ? "gradient-card border-slate-700/50" 
            : "bg-white border-gray-200 shadow-lg"
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">📊</span>
              <div>
                <h2 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  Attendance Report
                </h2>
                <p className={`${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                  View detailed attendance statistics
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <label className={`text-sm font-medium ${isDarkMode ? "text-slate-300" : "text-gray-700"}`}>
                Select Month:
              </label>
              <input
                type="month"
                value={`${year}-${String(month).padStart(2, "0")}`}
                onChange={(e) => {
                  const [y, m] = e.target.value.split("-");
                  setYear(Number(y));
                  setMonth(Number(m));
                }}
                className={`px-4 py-2 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
                  isDarkMode 
                    ? "bg-slate-700/50 text-white border-slate-600/50 focus:border-blue-500/50" 
                    : "bg-white text-gray-900 border-gray-300 focus:border-blue-500"
                }`}
              />
            </div>
          </div>
        </div>

        {/* Stats and Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Stats Card */}
          <div className={`p-6 rounded-2xl border transition-all duration-300 ${
            isDarkMode 
              ? "gradient-card border-slate-700/50" 
              : "bg-white border-gray-200 shadow-lg"
          }`}>
            <h3 className={`text-xl font-semibold mb-6 flex items-center gap-2 ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}>
              <span>📈</span> Monthly Summary
            </h3>
            
            <div className="space-y-4">
              <div className={`flex items-center justify-between p-4 rounded-xl ${
                isDarkMode ? "bg-slate-800/50" : "bg-gray-50"
              }`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📅</span>
                  <span className={`font-medium ${isDarkMode ? "text-slate-300" : "text-gray-700"}`}>
                    Month/Year
                  </span>
                </div>
                <span className={`text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  {report.month}/{report.year}
                </span>
              </div>
              
              <div className={`flex items-center justify-between p-4 rounded-xl border ${
                isDarkMode 
                  ? "bg-green-500/10 border-green-500/30" 
                  : "bg-green-50 border-green-200"
              }`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <span className={`font-medium ${isDarkMode ? "text-green-300" : "text-green-700"}`}>
                    Present Days
                  </span>
                </div>
                <span className={`text-xl font-bold ${isDarkMode ? "text-green-400" : "text-green-600"}`}>
                  {report.presentDays}
                </span>
              </div>
              
              <div className={`flex items-center justify-between p-4 rounded-xl border ${
                isDarkMode 
                  ? "bg-red-500/10 border-red-500/30" 
                  : "bg-red-50 border-red-200"
              }`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">❌</span>
                  <span className={`font-medium ${isDarkMode ? "text-red-300" : "text-red-700"}`}>
                    Absent Days
                  </span>
                </div>
                <span className={`text-xl font-bold ${isDarkMode ? "text-red-400" : "text-red-600"}`}>
                  {report.absentDays}
                </span>
              </div>
              
              <div className={`flex items-center justify-between p-4 rounded-xl border ${
                isDarkMode 
                  ? "bg-blue-500/10 border-blue-500/30" 
                  : "bg-blue-50 border-blue-200"
              }`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📊</span>
                  <span className={`font-medium ${isDarkMode ? "text-blue-300" : "text-blue-700"}`}>
                    Total Days
                  </span>
                </div>
                <span className={`text-xl font-bold ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>
                  {report.totalDays}
                </span>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
            isDarkMode 
              ? "gradient-card border-slate-700/50" 
              : "bg-white border-gray-200 shadow-lg"
          }`}>
            <AttendancePie presentDays={report.presentDays} absentDays={report.absentDays} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
