import { useEffect, useState } from "react";
import { getTodayAttendanceStatus, checkIn, checkOut, getMyAttendanceReport } from "../../api/attendanceApi";
import { useTheme } from "../../contexts/ThemeContext";

export default function MyAttendanceCard({ onCheckInSuccess }) {
  const { isDarkMode } = useTheme();
  const [data, setData] = useState(null);
  const [monthlyStats, setMonthlyStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const loadStatus = async () => {
    try {
      const now = new Date();
      const month = now.getMonth() + 1;
      const year = now.getFullYear();
      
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
  }, []);

  const handleCheckIn = async () => {
    setActionLoading(true);
    try {
      await checkIn();
      await loadStatus();
      onCheckInSuccess?.();
    } catch (error) {
      console.error("Check-in failed:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setActionLoading(true);
    try {
      await checkOut();
      await loadStatus();
      onCheckInSuccess?.();
    } catch (error) {
      console.error("Check-out failed:", error);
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

  if (loading) {
    return (
      <div className={`p-6 rounded-xl animate-pulse ${
        isDarkMode ? 'bg-slate-800' : 'bg-gray-100'
      }`}>
        <div className={`h-6 rounded w-1/3 mb-4 ${
          isDarkMode ? 'bg-slate-700' : 'bg-gray-300'
        }`}></div>
        <div className={`h-20 rounded ${
          isDarkMode ? 'bg-slate-700' : 'bg-gray-300'
        }`}></div>
      </div>
    );
  }

  return (
    <div className={`p-6 rounded-xl border ${
      isDarkMode 
        ? 'bg-slate-800/50 border-slate-700/50' 
        : 'bg-white border-gray-200 shadow-lg'
    }`}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
          <span className="text-xl">👤</span>
        </div>
        <div>
          <h3 className={`text-lg font-semibold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>My Attendance</h3>
          <p className={`text-sm ${
            isDarkMode ? 'text-slate-400' : 'text-gray-600'
          }`}>Personal attendance tracking</p>
        </div>
      </div>

      {/* Today's Status */}
      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-2 gap-4">
          {data?.checkInTime && (
            <div className={`p-3 rounded-lg ${
              isDarkMode ? 'bg-green-500/10 border border-green-500/30' : 'bg-green-50 border border-green-200'
            }`}>
              <p className={`text-sm font-medium ${
                isDarkMode ? 'text-green-400' : 'text-green-700'
              }`}>Check-In</p>
              <p className={`text-lg font-bold ${
                isDarkMode ? 'text-green-300' : 'text-green-800'
              }`}>
                {new Date(data.checkInTime).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}
              </p>
            </div>
          )}

          {data?.checkOutTime && (
            <div className={`p-3 rounded-lg ${
              isDarkMode ? 'bg-blue-500/10 border border-blue-500/30' : 'bg-blue-50 border border-blue-200'
            }`}>
              <p className={`text-sm font-medium ${
                isDarkMode ? 'text-blue-400' : 'text-blue-700'
              }`}>Check-Out</p>
              <p className={`text-lg font-bold ${
                isDarkMode ? 'text-blue-300' : 'text-blue-800'
              }`}>
                {new Date(data.checkOutTime).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}
              </p>
            </div>
          )}
        </div>

        {/* Working Hours */}
        {data?.checkInTime && (
          <div className={`p-3 rounded-lg ${
            isDarkMode ? 'bg-purple-500/10 border border-purple-500/30' : 'bg-purple-50 border border-purple-200'
          }`}>
            <p className={`text-sm font-medium ${
              isDarkMode ? 'text-purple-400' : 'text-purple-700'
            }`}>Working Hours Today</p>
            <p className={`text-lg font-bold ${
              isDarkMode ? 'text-purple-300' : 'text-purple-800'
            }`}>
              {calculateWorkingHours()}
            </p>
          </div>
        )}
      </div>

      {/* Action Button */}
      <div className="space-y-3">
        {data?.status === "NOT_CHECKED_IN" && (
          <button 
            onClick={handleCheckIn} 
            disabled={actionLoading} 
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {actionLoading ? "Checking In..." : "🟢 Check In"}
          </button>
        )}

        {data?.status === "CHECKED_IN" && (
          <button 
            onClick={handleCheckOut} 
            disabled={actionLoading} 
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {actionLoading ? "Checking Out..." : "🔵 Check Out"}
          </button>
        )}

        {data?.status === "CHECKED_OUT" && (
          <button 
            disabled 
            className={`w-full px-4 py-3 rounded-lg font-medium cursor-not-allowed ${
              isDarkMode 
                ? 'bg-gray-600 text-gray-300' 
                : 'bg-gray-200 text-gray-500'
            }`}
          >
            ✅ Checked Out
          </button>
        )}
      </div>

      {/* Monthly Summary */}
      {monthlyStats && (
        <div className={`mt-6 pt-4 border-t ${
          isDarkMode ? 'border-slate-700' : 'border-gray-200'
        }`}>
          <p className={`text-sm font-medium mb-2 ${
            isDarkMode ? 'text-slate-300' : 'text-gray-700'
          }`}>This Month</p>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className={`text-xs ${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              }`}>Present</p>
              <p className={`font-bold ${
                isDarkMode ? 'text-green-400' : 'text-green-600'
              }`}>{monthlyStats.presentDays || 0}</p>
            </div>
            <div>
              <p className={`text-xs ${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              }`}>Absent</p>
              <p className={`font-bold ${
                isDarkMode ? 'text-red-400' : 'text-red-600'
              }`}>{monthlyStats.absentDays || 0}</p>
            </div>
            <div>
              <p className={`text-xs ${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              }`}>Total</p>
              <p className={`font-bold ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              }`}>{monthlyStats.totalDays || 0}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}