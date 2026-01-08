import { useEffect, useState } from "react";
import { getOrganizationTodayStats } from "../../api/attendanceApi";
import { useTheme } from "../../contexts/ThemeContext";

export default function OrganizationAttendanceCard() {
  const { isDarkMode } = useTheme();
  const [todayStats, setTodayStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadTodayStats = async () => {
    try {
      // Try the new endpoint first, fallback to existing one if not available
      let res;
      try {
        res = await getOrganizationTodayStats();
      } catch (error) {
        // Fallback to existing endpoint if new one doesn't exist
        const { getTodayAttendanceStatus } = await import("../../api/attendanceApi");
        res = await getTodayAttendanceStatus();
      }
      
      setTodayStats({
        present: res.data.present ?? 0,
        absent: res.data.absent ?? 0,
        onLeave: res.data.onLeave ?? 0,
        lateCheckIns: res.data.lateCheckIns ?? 0,
      });
    } catch (error) {
      console.error("Failed to load today's stats:", error);
      // Set default values if API fails
      setTodayStats({
        present: 0,
        absent: 0,
        onLeave: 0,
        lateCheckIns: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodayStats();
    
    // Refresh every 30 seconds
    const interval = setInterval(loadTodayStats, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className={`p-6 rounded-xl animate-pulse ${
        isDarkMode ? 'bg-slate-800' : 'bg-gray-100'
      }`}>
        <div className={`h-6 rounded w-1/2 mb-4 ${
          isDarkMode ? 'bg-slate-700' : 'bg-gray-300'
        }`}></div>
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={`h-16 rounded ${
              isDarkMode ? 'bg-slate-700' : 'bg-gray-300'
            }`}></div>
          ))}
        </div>
      </div>
    );
  }

  const totalEmployees = (todayStats?.present || 0) + (todayStats?.absent || 0) + (todayStats?.onLeave || 0);
  const attendanceRate = totalEmployees > 0 ? Math.round(((todayStats?.present || 0) / totalEmployees) * 100) : 0;

  return (
    <div className={`p-6 rounded-xl border ${
      isDarkMode 
        ? 'bg-slate-800/50 border-slate-700/50' 
        : 'bg-white border-gray-200 shadow-lg'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center">
            <span className="text-xl">🏢</span>
          </div>
          <div>
            <h3 className={`text-lg font-semibold ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>Organization Attendance Overview</h3>
            <p className={`text-sm ${
              isDarkMode ? 'text-slate-400' : 'text-gray-600'
            }`}>Real-time attendance monitoring</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${
          attendanceRate >= 80 
            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
            : attendanceRate >= 60
            ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
            : 'bg-red-500/20 text-red-400 border border-red-500/30'
        }`}>
          {attendanceRate}% Present
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Present Today */}
        <div className={`p-4 rounded-lg border ${
          isDarkMode 
            ? 'bg-green-500/10 border-green-500/30' 
            : 'bg-green-50 border-green-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
              <span className="text-sm">✅</span>
            </div>
            <div>
              <p className={`text-xs font-medium ${
                isDarkMode ? 'text-green-400' : 'text-green-700'
              }`}>Present Today</p>
              <p className={`text-xl font-bold ${
                isDarkMode ? 'text-green-300' : 'text-green-800'
              }`}>{todayStats?.present || 0}</p>
            </div>
          </div>
        </div>

        {/* Absent Today */}
        <div className={`p-4 rounded-lg border ${
          isDarkMode 
            ? 'bg-red-500/10 border-red-500/30' 
            : 'bg-red-50 border-red-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
              <span className="text-sm">❌</span>
            </div>
            <div>
              <p className={`text-xs font-medium ${
                isDarkMode ? 'text-red-400' : 'text-red-700'
              }`}>Absent Today</p>
              <p className={`text-xl font-bold ${
                isDarkMode ? 'text-red-300' : 'text-red-800'
              }`}>{todayStats?.absent || 0}</p>
            </div>
          </div>
        </div>

        {/* On Leave */}
        <div className={`p-4 rounded-lg border ${
          isDarkMode 
            ? 'bg-blue-500/10 border-blue-500/30' 
            : 'bg-blue-50 border-blue-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
              <span className="text-sm">🏖️</span>
            </div>
            <div>
              <p className={`text-xs font-medium ${
                isDarkMode ? 'text-blue-400' : 'text-blue-700'
              }`}>On Leave</p>
              <p className={`text-xl font-bold ${
                isDarkMode ? 'text-blue-300' : 'text-blue-800'
              }`}>{todayStats?.onLeave || 0}</p>
            </div>
          </div>
        </div>

        {/* Late Check-ins */}
        <div className={`p-4 rounded-lg border ${
          isDarkMode 
            ? 'bg-yellow-500/10 border-yellow-500/30' 
            : 'bg-yellow-50 border-yellow-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
              <span className="text-sm">⏰</span>
            </div>
            <div>
              <p className={`text-xs font-medium ${
                isDarkMode ? 'text-yellow-400' : 'text-yellow-700'
              }`}>Late Check-ins</p>
              <p className={`text-xl font-bold ${
                isDarkMode ? 'text-yellow-300' : 'text-yellow-800'
              }`}>{todayStats?.lateCheckIns || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Insights */}
      <div className={`mt-4 p-3 rounded-lg ${
        isDarkMode ? 'bg-slate-700/30' : 'bg-gray-50'
      }`}>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className={isDarkMode ? 'text-slate-300' : 'text-gray-700'}>
              Total Workforce: {totalEmployees}
            </span>
            {todayStats?.lateCheckIns > 0 && (
              <span className={`flex items-center gap-1 ${
                isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
              }`}>
                <span className="text-xs">⚠️</span>
                <span className="text-xs font-medium">
                  {todayStats.lateCheckIns} late (after 10:00 AM)
                </span>
              </span>
            )}
          </div>
          <span className={`font-medium ${
            attendanceRate >= 80 
              ? isDarkMode ? 'text-green-400' : 'text-green-600'
              : attendanceRate >= 60
              ? isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
              : isDarkMode ? 'text-red-400' : 'text-red-600'
          }`}>
            {attendanceRate >= 80 ? 'Excellent' : attendanceRate >= 60 ? 'Good' : 'Needs Attention'}
          </span>
        </div>
      </div>
    </div>
  );
}