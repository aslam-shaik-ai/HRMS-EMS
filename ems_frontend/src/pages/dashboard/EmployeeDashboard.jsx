import { useEffect, useState } from "react";
import { getTodayAttendanceStatus, checkIn, checkOut, getMonthlyAttendance } from "../../api/attendanceApi";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { useTheme } from "../../contexts/ThemeContext";

export default function EmployeeDashboard() {
  const { isDarkMode } = useTheme();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // My Attendance states
  const [attendanceData, setAttendanceData] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [monthlyData, setMonthlyData] = useState(null);
  const [weeklyData, setWeeklyData] = useState([]);

  // Chart colors
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  // Generate sample weekly data for charts
  const generateWeeklyData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => ({
      day,
      hours: Math.floor(Math.random() * 4) + 6, // 6-10 hours
      productivity: Math.floor(Math.random() * 30) + 70, // 70-100%
    }));
  };

  // Generate sample monthly trend data
  const generateMonthlyTrend = () => {
    const weeks = [];
    for (let i = 1; i <= 4; i++) {
      weeks.push({
        week: `Week ${i}`,
        attendance: Math.floor(Math.random() * 20) + 80, // 80-100%
        performance: Math.floor(Math.random() * 15) + 85, // 85-100%
      });
    }
    return weeks;
  };

  // Load attendance data for Today's Status only
  const loadAttendanceStatus = async () => {
    try {
      const todayRes = await getTodayAttendanceStatus();
      setAttendanceData(todayRes.data);
      
      // Generate sample data for charts
      setWeeklyData(generateWeeklyData());
      
      // Try to get monthly data, fallback to sample data
      try {
        const now = new Date();
        const monthlyRes = await getMonthlyAttendance(now.getMonth() + 1, now.getFullYear());
        setMonthlyData(monthlyRes.data);
      } catch {
        // Fallback to sample data if API fails
        setMonthlyData({
          totalDays: 22,
          presentDays: 20,
          absentDays: 2,
          leaveDays: 0,
          attendancePercentage: 91
        });
      }
    } catch (error) {
      console.error("Failed to load attendance status:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    setActionLoading(true);
    try {
      await checkIn();
      await loadAttendanceStatus();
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
      await loadAttendanceStatus();
    } catch (error) {
      console.error("Check-out failed:", error);
      alert("Check-out failed. Please try again.");
    } finally {
      setActionLoading(false);
    }
  };

  const calculateWorkingHours = () => {
    if (!attendanceData?.checkInTime) return "0h 0m";
    
    const checkIn = new Date(attendanceData.checkInTime);
    const checkOut = attendanceData.checkOutTime ? new Date(attendanceData.checkOutTime) : new Date();
    const diffMs = checkOut - checkIn;
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m`;
  };

  const isLateCheckIn = () => {
    if (!attendanceData?.checkInTime) return false;
    
    const checkIn = new Date(attendanceData.checkInTime);
    const lateThreshold = new Date(checkIn);
    lateThreshold.setHours(10, 0, 0, 0); // 10:00 AM
    
    return checkIn > lateThreshold;
  };

  useEffect(() => {
    loadAttendanceStatus();
  }, []);

  if (loading) {
    return (
      <DashboardLayout 
        title="Employee Overview" 
        subtitle="Personal productivity and attendance management"
      >
        <div className="space-y-8">
          <div className={`p-6 rounded-xl animate-pulse max-w-2xl ${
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

  if (error) {
    return (
      <DashboardLayout 
        title="Employee Overview" 
        subtitle="Personal productivity and attendance management"
      >
        <div className={`gradient-card p-8 rounded-2xl border border-red-500/30 bg-red-500/10 max-w-2xl ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
          <div className="text-center">
            <span className="text-4xl mb-4 block">⚠️</span>
            <h3 className="text-xl font-semibold text-red-400 mb-2">Error Loading Dashboard</h3>
            <p className="text-red-300">{error}</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout 
      title="Employee Overview" 
      subtitle="Personal productivity and attendance management"
    >
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      <div className="relative z-10 space-y-8">
        {/* Quick Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Today's Status */}
          <div className={`p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
            isDarkMode 
              ? 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50' 
              : 'bg-white/70 border-gray-200/50 hover:bg-white/90 shadow-lg'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                attendanceData?.status === "CHECKED_IN" 
                  ? 'bg-green-500/20 text-green-400' 
                  : attendanceData?.status === "CHECKED_OUT"
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'bg-gray-500/20 text-gray-400'
              }`}>
                {attendanceData?.status === "CHECKED_IN" ? '🟢' : 
                 attendanceData?.status === "CHECKED_OUT" ? '✅' : '⏰'}
              </div>
              <div className={`text-2xl font-bold ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {attendanceData?.status === "CHECKED_IN" ? 'Active' : 
                 attendanceData?.status === "CHECKED_OUT" ? 'Done' : 'Pending'}
              </div>
            </div>
            <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>
              Today's Status
            </p>
          </div>

          {/* Working Hours */}
          <div className={`p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
            isDarkMode 
              ? 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50' 
              : 'bg-white/70 border-gray-200/50 hover:bg-white/90 shadow-lg'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400">
                ⏱️
              </div>
              <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {calculateWorkingHours()}
              </div>
            </div>
            <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>
              Hours Today
            </p>
          </div>

          {/* Monthly Attendance */}
          <div className={`p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
            isDarkMode 
              ? 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50' 
              : 'bg-white/70 border-gray-200/50 hover:bg-white/90 shadow-lg'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
                📊
              </div>
              <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {monthlyData?.attendancePercentage || 91}%
              </div>
            </div>
            <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>
              This Month
            </p>
          </div>

          {/* Performance Score */}
          <div className={`p-6 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
            isDarkMode 
              ? 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50' 
              : 'bg-white/70 border-gray-200/50 hover:bg-white/90 shadow-lg'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center text-yellow-400">
                ⭐
              </div>
              <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {Math.floor(Math.random() * 10) + 90}%
              </div>
            </div>
            <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>
              Performance
            </p>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Details */}
          <div className={`lg:col-span-2 p-8 rounded-2xl border backdrop-blur-sm ${
            isDarkMode 
              ? 'bg-slate-800/30 border-slate-700/50' 
              : 'bg-white/70 border-gray-200/50 shadow-lg'
          }`}>
            <h3 className={`text-xl font-semibold mb-6 flex items-center gap-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              📅 Today's Activity
            </h3>

            {/* Check-in/Check-out Status */}
            <div className="space-y-6">
              {attendanceData?.checkInTime && (
                <div className={`p-6 rounded-xl border ${
                  isLateCheckIn()
                    ? isDarkMode ? 'bg-yellow-500/10 border-yellow-500/30' : 'bg-yellow-50 border-yellow-200'
                    : isDarkMode ? 'bg-green-500/10 border-green-500/30' : 'bg-green-50 border-green-200'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      isLateCheckIn() ? 'bg-yellow-500/20' : 'bg-green-500/20'
                    }`}>
                      <span className="text-2xl">{isLateCheckIn() ? '⚠️' : '🟢'}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className={`text-lg font-semibold ${
                          isLateCheckIn()
                            ? isDarkMode ? 'text-yellow-400' : 'text-yellow-700'
                            : isDarkMode ? 'text-green-400' : 'text-green-700'
                        }`}>Check-In Time</h4>
                        {isLateCheckIn() && (
                          <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                            isDarkMode 
                              ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' 
                              : 'bg-yellow-100 text-yellow-700 border border-yellow-300'
                          }`}>
                            Late Arrival
                          </span>
                        )}
                      </div>
                      <p className={`text-2xl font-bold ${
                        isLateCheckIn()
                          ? isDarkMode ? 'text-yellow-300' : 'text-yellow-800'
                          : isDarkMode ? 'text-green-300' : 'text-green-800'
                      }`}>
                        {new Date(attendanceData.checkInTime).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}
                      </p>
                      {isLateCheckIn() && (
                        <p className={`text-sm mt-1 ${
                          isDarkMode ? 'text-yellow-400/70' : 'text-yellow-600/70'
                        }`}>
                          Standard time: 10:00 AM
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {attendanceData?.checkOutTime && (
                <div className={`p-6 rounded-xl border ${
                  isDarkMode ? 'bg-blue-500/10 border-blue-500/30' : 'bg-blue-50 border-blue-200'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">🔵</span>
                    </div>
                    <div>
                      <h4 className={`text-lg font-semibold mb-2 ${
                        isDarkMode ? 'text-blue-400' : 'text-blue-700'
                      }`}>Check-Out Time</h4>
                      <p className={`text-2xl font-bold ${
                        isDarkMode ? 'text-blue-300' : 'text-blue-800'
                      }`}>
                        {new Date(attendanceData.checkOutTime).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Working Hours Display */}
              {attendanceData?.checkInTime && (
                <div className={`p-6 rounded-xl border ${
                  isDarkMode ? 'bg-purple-500/10 border-purple-500/30' : 'bg-purple-50 border-purple-200'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <span className="text-2xl">⏱️</span>
                    </div>
                    <div>
                      <h4 className={`text-lg font-semibold mb-2 ${
                        isDarkMode ? 'text-purple-400' : 'text-purple-700'
                      }`}>Working Hours</h4>
                      <p className={`text-2xl font-bold ${
                        isDarkMode ? 'text-purple-300' : 'text-purple-800'
                      }`}>
                        {calculateWorkingHours()}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className={`p-8 rounded-2xl border backdrop-blur-sm ${
            isDarkMode 
              ? 'bg-slate-800/30 border-slate-700/50' 
              : 'bg-white/70 border-gray-200/50 shadow-lg'
          }`}>
            <h3 className={`text-xl font-semibold mb-6 flex items-center gap-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              ⚡ Quick Actions
            </h3>
            <div className="space-y-4">
              {/* Check In/Out Button */}
              {attendanceData?.status === "NOT_CHECKED_IN" && (
                <button 
                  onClick={handleCheckIn} 
                  disabled={actionLoading} 
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-4 rounded-xl font-medium text-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 shadow-lg"
                >
                  {actionLoading ? "Checking In..." : "🟢 Check In"}
                </button>
              )}

              {attendanceData?.status === "CHECKED_IN" && (
                <button 
                  onClick={handleCheckOut} 
                  disabled={actionLoading} 
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-4 rounded-xl font-medium text-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 shadow-lg"
                >
                  {actionLoading ? "Checking Out..." : "🔵 Check Out"}
                </button>
              )}

              {attendanceData?.status === "CHECKED_OUT" && (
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

              {/* Monthly Stats */}
              <div className={`p-4 rounded-lg border ${
                isDarkMode ? 'bg-slate-700/30 border-slate-600' : 'bg-gray-50 border-gray-200'
              }`}>
                <h4 className={`text-sm font-medium mb-3 ${
                  isDarkMode ? 'text-slate-300' : 'text-gray-700'
                }`}>This Month</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Present Days</span>
                    <span className={`text-sm font-semibold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
                      {monthlyData?.presentDays || 20}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Absent Days</span>
                    <span className={`text-sm font-semibold ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>
                      {monthlyData?.absentDays || 2}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Attendance</span>
                    <span className={`text-sm font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                      {monthlyData?.attendancePercentage || 91}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Additional Actions */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button className={`p-3 rounded-lg border transition-all duration-200 hover:scale-105 ${
                  isDarkMode 
                    ? 'bg-slate-700/50 border-slate-600 hover:bg-slate-700 text-white' 
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100 text-gray-700'
                }`}>
                  📊 Reports
                </button>
                <button className={`p-3 rounded-lg border transition-all duration-200 hover:scale-105 ${
                  isDarkMode 
                    ? 'bg-slate-700/50 border-slate-600 hover:bg-slate-700 text-white' 
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100 text-gray-700'
                }`}>
                  📅 Calendar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
