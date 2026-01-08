import { useEffect, useState } from "react";
import { getTodayAttendanceStatus, checkIn, checkOut, getMyAttendanceReport } from "../api/attendanceApi";
import DashboardLayout from "../components/layout/DashboardLayout";
import AttendancePie from "../components/charts/AttendancePie";
import { useTheme } from "../contexts/ThemeContext";

export default function MyAttendance() {
  const { isDarkMode } = useTheme();
  const [data, setData] = useState(null);
  const [monthlyStats, setMonthlyStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });

  const loadStatus = async () => {
    try {
      const [year, month] = selectedMonth.split("-").map(Number);
      
      const [todayRes, monthlyRes] = await Promise.all([
        getTodayAttendanceStatus(),
        getMyAttendanceReport(month, year)
      ]);
      
      setData(todayRes.data);
      setMonthlyStats(monthlyRes.data);
    } catch (error) {
      console.error("Failed to load attendance status:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, [selectedMonth]);

  const handleCheckIn = async () => {
    setActionLoading(true);
    try {
      await checkIn();
      await loadStatus();
    } catch (error) {
      console.error("Check-in failed:", error);
      alert("Check-in failed. Please try again.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setActionLoading(true);
    try {
      await checkOut();
      await loadStatus();
    } catch (error) {
      console.error("Check-out failed:", error);
      alert("Check-out failed. Please try again.");
    } finally {
      setActionLoading(false);
    }
  };

  const calculateWorkingHours = () => {
    if (!data?.checkInTime) return "0h 0m";
    
    const checkIn = new Date(data.checkInTime);
    const checkOut = data.checkOutTime ? new Date(data.checkOutTime) : new Date();
    const diffMs = checkOut - checkIn;
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m`;
  };

  const isLateCheckIn = () => {
    if (!data?.checkInTime) return false;
    
    const checkIn = new Date(data.checkInTime);
    const lateThreshold = new Date(checkIn);
    lateThreshold.setHours(10, 0, 0, 0); // 10:00 AM
    
    return checkIn > lateThreshold;
  };

  if (loading) {
    return (
      <DashboardLayout title="My Attendance">
        <div className="space-y-6">
          {/* Loading Skeleton */}
          <div className={`p-6 rounded-xl animate-pulse ${
            isDarkMode ? 'bg-slate-800' : 'bg-gray-100'
          }`}>
            <div className={`h-6 rounded w-1/3 mb-4 ${
              isDarkMode ? 'bg-slate-700' : 'bg-gray-300'
            }`}></div>
            <div className={`h-32 rounded ${
              isDarkMode ? 'bg-slate-700' : 'bg-gray-300'
            }`}></div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="My Attendance">
      <div className="space-y-8">
        {/* Header */}
        <div className={`p-6 rounded-xl border ${
          isDarkMode 
            ? 'bg-slate-800/50 border-slate-700/50' 
            : 'bg-white border-gray-200 shadow-lg'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">👤</span>
            </div>
            <div>
              <h2 className={`text-2xl font-bold ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>My Attendance</h2>
              <p className={isDarkMode ? 'text-slate-400' : 'text-gray-600'}>
                Personal attendance tracking and reports
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Status Card */}
          <div className={`p-6 rounded-xl border ${
            isDarkMode 
              ? 'bg-slate-800/50 border-slate-700/50' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <h3 className={`text-xl font-semibold mb-6 flex items-center gap-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <span>📅</span> Today's Status
            </h3>

            {/* Today's Status Grid */}
            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data?.checkInTime && (
                  <div className={`p-4 rounded-lg border ${
                    isLateCheckIn()
                      ? isDarkMode ? 'bg-yellow-500/10 border-yellow-500/30' : 'bg-yellow-50 border-yellow-200'
                      : isDarkMode ? 'bg-green-500/10 border-green-500/30' : 'bg-green-50 border-green-200'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isLateCheckIn() ? 'bg-yellow-500/20' : 'bg-green-500/20'
                      }`}>
                        <span className="text-lg">{isLateCheckIn() ? '⚠️' : '🟢'}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className={`text-sm font-medium ${
                            isLateCheckIn()
                              ? isDarkMode ? 'text-yellow-400' : 'text-yellow-700'
                              : isDarkMode ? 'text-green-400' : 'text-green-700'
                          }`}>Check-In Time</p>
                          {isLateCheckIn() && (
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                              isDarkMode 
                                ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' 
                                : 'bg-yellow-100 text-yellow-700 border border-yellow-300'
                            }`}>
                              Late
                            </span>
                          )}
                        </div>
                        <p className={`text-xl font-bold ${
                          isLateCheckIn()
                            ? isDarkMode ? 'text-yellow-300' : 'text-yellow-800'
                            : isDarkMode ? 'text-green-300' : 'text-green-800'
                        }`}>
                          {new Date(data.checkInTime).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}
                        </p>
                        {isLateCheckIn() && (
                          <p className={`text-xs mt-1 ${
                            isDarkMode ? 'text-yellow-400/70' : 'text-yellow-600/70'
                          }`}>
                            Standard time: 10:00 AM
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {data?.checkOutTime && (
                  <div className={`p-4 rounded-lg border ${
                    isDarkMode ? 'bg-blue-500/10 border-blue-500/30' : 'bg-blue-50 border-blue-200'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                        <span className="text-lg">🔵</span>
                      </div>
                      <div>
                        <p className={`text-sm font-medium ${
                          isDarkMode ? 'text-blue-400' : 'text-blue-700'
                        }`}>Check-Out Time</p>
                        <p className={`text-xl font-bold ${
                          isDarkMode ? 'text-blue-300' : 'text-blue-800'
                        }`}>
                          {new Date(data.checkOutTime).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Working Hours */}
              {data?.checkInTime && (
                <div className={`p-4 rounded-lg border ${
                  isDarkMode ? 'bg-purple-500/10 border-purple-500/30' : 'bg-purple-50 border-purple-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <span className="text-lg">⏱️</span>
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${
                        isDarkMode ? 'text-purple-400' : 'text-purple-700'
                      }`}>Working Hours Today</p>
                      <p className={`text-xl font-bold ${
                        isDarkMode ? 'text-purple-300' : 'text-purple-800'
                      }`}>
                        {calculateWorkingHours()}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Button */}
            <div className="space-y-3">
              {data?.status === "NOT_CHECKED_IN" && (
                <button 
                  onClick={handleCheckIn} 
                  disabled={actionLoading} 
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-4 rounded-xl font-medium text-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover-lift shadow-lg"
                >
                  {actionLoading ? "Checking In..." : "🟢 Check In"}
                </button>
              )}

              {data?.status === "CHECKED_IN" && (
                <button 
                  onClick={handleCheckOut} 
                  disabled={actionLoading} 
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-4 rounded-xl font-medium text-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover-lift shadow-lg"
                >
                  {actionLoading ? "Checking Out..." : "🔵 Check Out"}
                </button>
              )}

              {data?.status === "CHECKED_OUT" && (
                <button 
                  disabled 
                  className={`w-full px-6 py-4 rounded-xl font-medium text-lg cursor-not-allowed ${
                    isDarkMode 
                      ? 'bg-gray-600 text-gray-300' 
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  ✅ Checked Out for Today
                </button>
              )}
            </div>
          </div>

          {/* Month Selection Card */}
          <div className={`p-6 rounded-xl border ${
            isDarkMode 
              ? 'bg-slate-800/50 border-slate-700/50' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <h3 className={`text-xl font-semibold mb-6 flex items-center gap-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <span>📊</span> Select Month for Reports
            </h3>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all mb-6 ${
                isDarkMode 
                  ? 'bg-slate-700/50 text-white border-slate-600/50' 
                  : 'bg-gray-50 text-gray-900 border-gray-300'
              }`}
            />
            
            {/* Attendance Pie Chart */}
            {monthlyStats && (
              <div className="mt-4">
                <AttendancePie 
                  presentDays={monthlyStats.presentDays || 0}
                  absentDays={monthlyStats.absentDays || 0}
                />
              </div>
            )}
          </div>
        </div>

        {/* Monthly Summary Stats - 4 Column Grid */}
        {monthlyStats && (
          <div>
            <h3 className={`text-xl font-semibold mb-6 flex items-center gap-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <span>📈</span> Monthly Summary
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Present Days */}
              <div className={`p-6 rounded-xl border hover:border-green-500/30 transition-all duration-300 hover-lift group ${
                isDarkMode 
                  ? 'bg-slate-800/50 border-slate-700/50' 
                  : 'bg-white border-gray-200 shadow-lg'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className={`text-sm font-medium mb-1 ${
                      isDarkMode ? 'text-slate-400' : 'text-gray-600'
                    }`}>Present Days</p>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                      {monthlyStats.presentDays || 0}
                    </h2>
                  </div>
                  <div className="text-3xl opacity-20 group-hover:opacity-40 transition-opacity">
                    ✅
                  </div>
                </div>
              </div>

              {/* Absent Days */}
              <div className={`p-6 rounded-xl border hover:border-red-500/30 transition-all duration-300 hover-lift group ${
                isDarkMode 
                  ? 'bg-slate-800/50 border-slate-700/50' 
                  : 'bg-white border-gray-200 shadow-lg'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className={`text-sm font-medium mb-1 ${
                      isDarkMode ? 'text-slate-400' : 'text-gray-600'
                    }`}>Absent Days</p>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                      {monthlyStats.absentDays || 0}
                    </h2>
                  </div>
                  <div className="text-3xl opacity-20 group-hover:opacity-40 transition-opacity">
                    ❌
                  </div>
                </div>
              </div>

              {/* Total Days */}
              <div className={`p-6 rounded-xl border hover:border-blue-500/30 transition-all duration-300 hover-lift group ${
                isDarkMode 
                  ? 'bg-slate-800/50 border-slate-700/50' 
                  : 'bg-white border-gray-200 shadow-lg'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className={`text-sm font-medium mb-1 ${
                      isDarkMode ? 'text-slate-400' : 'text-gray-600'
                    }`}>Total Days</p>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                      {monthlyStats.totalDays || 0}
                    </h2>
                  </div>
                  <div className="text-3xl opacity-20 group-hover:opacity-40 transition-opacity">
                    📅
                  </div>
                </div>
              </div>

              {/* Monthly Salary or Attendance Rate */}
              <div className={`p-6 rounded-xl border hover:border-purple-500/30 transition-all duration-300 hover-lift group ${
                isDarkMode 
                  ? 'bg-slate-800/50 border-slate-700/50' 
                  : 'bg-white border-gray-200 shadow-lg'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    {monthlyStats.salary ? (
                      <>
                        <p className={`text-sm font-medium mb-1 ${
                          isDarkMode ? 'text-slate-400' : 'text-gray-600'
                        }`}>Monthly Salary</p>
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                          ₹{monthlyStats.salary}
                        </h2>
                      </>
                    ) : (
                      <>
                        <p className={`text-sm font-medium mb-1 ${
                          isDarkMode ? 'text-slate-400' : 'text-gray-600'
                        }`}>Attendance Rate</p>
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                          {monthlyStats.totalDays > 0 
                            ? Math.round((monthlyStats.presentDays / monthlyStats.totalDays) * 100) + '%'
                            : '0%'
                          }
                        </h2>
                      </>
                    )}
                  </div>
                  <div className="text-3xl opacity-20 group-hover:opacity-40 transition-opacity">
                    {monthlyStats.salary ? '💰' : '📊'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}