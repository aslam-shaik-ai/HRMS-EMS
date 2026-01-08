import { useEffect, useState } from "react";
import {getTodayAttendanceStatus, checkIn, checkOut } from "../../api/attendanceApi";
import { useTheme } from "../../contexts/ThemeContext";

export default function AttendanceCard({onCheckInSuccess}) {
  const { isDarkMode } = useTheme();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const loadStatus = async () => {
    try {
      const res = await getTodayAttendanceStatus();
      setData(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const handleCheckIn = async () => {
    setActionLoading(true);
    await checkIn();
    await loadStatus();
    onCheckInSuccess?.();
    setActionLoading(false);
  };

  const handleCheckOut = async () => {
    setActionLoading(true);
    await checkOut();
    await loadStatus();
    onCheckInSuccess?.();
    setActionLoading(false);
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
      <div className={`p-6 rounded-xl animate-pulse h-32 ${
        isDarkMode ? 'bg-slate-800' : 'bg-gray-100'
      }`} />
    );
  }

  return (
    <div className={`p-6 rounded-xl border ${
      isDarkMode ? 'bg-slate-800/50 border-slate-700/50' : 'bg-white border-gray-200 shadow-lg'
    }`}>
      <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${
        isDarkMode ? 'text-white' : 'text-gray-900'
      }`}>
        <span>📅</span> Today's Attendance
      </h3>

      {/* Check-in Status */}
      {data?.checkInTime && (
        <div className={`p-3 rounded-lg mb-4 border ${
          isLateCheckIn()
            ? isDarkMode ? 'bg-yellow-500/10 border-yellow-500/30' : 'bg-yellow-50 border-yellow-200'
            : isDarkMode ? 'bg-green-500/10 border-green-500/30' : 'bg-green-50 border-green-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              isLateCheckIn() ? 'bg-yellow-500/20' : 'bg-green-500/20'
            }`}>
              <span className="text-sm">{isLateCheckIn() ? '⚠️' : '✅'}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className={`text-sm font-medium ${
                  isLateCheckIn()
                    ? isDarkMode ? 'text-yellow-400' : 'text-yellow-700'
                    : isDarkMode ? 'text-green-400' : 'text-green-700'
                }`}>
                  Check-In: {new Date(data.checkInTime).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}
                </p>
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

      {/* Check-out Status */}
      {data?.checkOutTime && (
        <div className={`p-3 rounded-lg mb-4 border ${
          isDarkMode ? 'bg-blue-500/10 border-blue-500/30' : 'bg-blue-50 border-blue-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
              <span className="text-sm">🔵</span>
            </div>
            <div>
              <p className={`text-sm font-medium ${
                isDarkMode ? 'text-blue-400' : 'text-blue-700'
              }`}>
                Check-Out: {new Date(data.checkOutTime).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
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
            ✅ Checked Out for Today
          </button>
        )}
      </div>
    </div>
  );
}
