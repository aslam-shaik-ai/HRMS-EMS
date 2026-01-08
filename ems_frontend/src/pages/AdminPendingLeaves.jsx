import { useEffect, useState } from "react";
import { getPendingLeaves, approveLeave, rejectLeave } from "../api/leavesApi";
import getEmployees from "../api/employeeApi";
import DashboardLayout from "../components/layout/DashboardLayout";
import { useTheme } from "../contexts/ThemeContext";

export default function AdminPendingLeaves() {
  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(null);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [leavesRes, employeesRes] = await Promise.all([
        getPendingLeaves(),
        getEmployees()
      ]);
      setLeaves(leavesRes.data);
      setEmployees(employeesRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLeaves = () => {
    getPendingLeaves()
      .then((res) => setLeaves(res.data))
      .catch((error) => console.error("Error fetching leaves:", error));
  };

  const getEmployeeName = (employeeId) => {
    const employee = employees.find(emp => emp.id === employeeId);
    return employee ? employee.name : null;
  };

  const getEmployeeAvatar = (employeeName, employeeId) => {
    // Create a simple hash from the employee ID to ensure consistent avatar
    const hash = employeeId ? employeeId.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0) : 0;
    
    const avatarIndex = Math.abs(hash) % 10;
    
    // Define gender based on actual employee names
    const femaleEmployees = ['anitha123', 'prasu123', 'renuka123'];
    const maleEmployees = ['vivek123', 'lokesh123', 'aslam786'];
    
    let isFemale = false;
    if (employeeName) {
      const lowerName = employeeName.toLowerCase();
      // Special handling for Renuka (case variations)
      if (lowerName === 'renuka' || employeeName === 'Renuka') {
        isFemale = true;
      } else {
        isFemale = femaleEmployees.includes(lowerName);
      }
      console.log(`Avatar gender check - EmployeeName: "${employeeName}", LowerName: "${lowerName}", isFemale: ${isFemale}`);
    }
    
    // Special avatar for Renuka - Force a beautiful female avatar
    if (employeeName && (employeeName.toLowerCase() === 'renuka123' || employeeName === 'Renuka')) {
      return `https://api.dicebear.com/7.x/adventurer/svg?seed=female-participant$%7BavatarIndex%7D&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`;
    }
    
    if (isFemale) {
      // Female Employee avatars - Ghibli-style female characters with black background
      const femaleEmployeeAvatars = [
        `https://api.dicebear.com/7.x/adventurer/svg?seed=female-emp${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02,variant03&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80,d08b5b`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=female-staff${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02&skinColor=f3d2a2,fdbcb4,ecad80`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=female-worker${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=female-team${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=female-member${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=female-person${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=female-user${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=female-individual${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=female-colleague${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=female-participant${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`
      ];
      return femaleEmployeeAvatars[avatarIndex];
    } else {
      // Male Employee avatars - Ghibli-style male characters with black background
      const maleEmployeeAvatars = [
        `https://api.dicebear.com/7.x/adventurer/svg?seed=male-emp${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02,variant03&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80,d08b5b`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=male-staff${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02&skinColor=f3d2a2,fdbcb4,ecad80`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=male-worker${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=male-team${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=male-member${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=male-person${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=male-user${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=male-individual${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=male-colleague${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
        `https://api.dicebear.com/7.x/adventurer/svg?seed=male-participant${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`
      ];
      return maleEmployeeAvatars[avatarIndex];
    }
  };

  const getEmployeeInfo = (employeeId) => {
    const employeeName = getEmployeeName(employeeId);
    const shortId = employeeId?.slice(-8) || 'Unknown';
    
    if (employeeName) {
      return {
        displayName: employeeName,
        subtitle: `ID: ${shortId}`,
        avatar: getEmployeeAvatar(employeeName, employeeId)
      };
    } else {
      return {
        displayName: `Employee #${shortId}`,
        subtitle: `ID: ${shortId}`,
        avatar: getEmployeeAvatar(null, employeeId)
      };
    }
  };

  const handleApprove = async (id) => {
    setProcessing(id);
    try {
      await approveLeave(id);
      fetchLeaves();
    } catch (error) {
      console.error("Error approving leave:", error);
    } finally {
      setProcessing(null);
    }
  };

  const handleReject = async (id) => {
    setProcessing(id);
    try {
      await rejectLeave(id);
      fetchLeaves();
    } catch (error) {
      console.error("Error rejecting leave:", error);
    } finally {
      setProcessing(null);
    }
  };

  const getLeaveTypeColor = (type) => {
    switch (type) {
      case "SICK":
        return isDarkMode 
          ? "bg-gradient-to-r from-red-500/20 to-pink-500/20 text-red-300 border-red-500/30"
          : "bg-gradient-to-r from-red-100 to-pink-100 text-red-800 border-red-200";
      case "CASUAL":
        return isDarkMode 
          ? "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300 border-blue-500/30"
          : "bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 border-blue-200";
      case "PAID":
        return isDarkMode 
          ? "bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border-green-500/30"
          : "bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200";
      default:
        return isDarkMode 
          ? "bg-gradient-to-r from-gray-500/20 to-slate-500/20 text-gray-300 border-gray-500/30"
          : "bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border-gray-200";
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const calculateDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  if (loading) {
    return (
      <DashboardLayout title="Pending Leaves">
        <div className={`p-8 rounded-2xl border transition-all duration-300 ${
          isDarkMode 
            ? "gradient-card border-slate-700/50" 
            : "bg-white border-gray-200 shadow-lg"
        }`}>
          <div className="flex items-center justify-center space-x-3">
            <div className="animate-spin w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full"></div>
            <span className={`font-medium ${isDarkMode ? "text-slate-300" : "text-gray-600"}`}>
              Loading pending leaves and employee data...
            </span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!leaves || leaves.length === 0) {
    return (
      <DashboardLayout title="Pending Leaves">
        <div className={`p-12 rounded-2xl border transition-all duration-300 ${
          isDarkMode 
            ? "gradient-card border-slate-700/50" 
            : "bg-white border-gray-200 shadow-lg"
        }`}>
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl text-white">✅</span>
            </div>
            <h2 className={`text-3xl font-bold mb-3 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
              All Caught Up!
            </h2>
            <p className={`text-lg ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
              No pending leave requests at the moment.
            </p>
            <div className={`mt-6 p-4 rounded-xl border ${
              isDarkMode 
                ? "bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-green-500/30"
                : "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200"
            }`}>
              <p className={`font-medium ${isDarkMode ? "text-green-300" : "text-green-700"}`}>
                Great job staying on top of leave approvals! 🎉
              </p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Pending Leaves">
      <div className="space-y-6">
        {/* Header */}
        <div className={`p-6 rounded-2xl border transition-all duration-300 ${
          isDarkMode 
            ? "gradient-card border-slate-700/50" 
            : "bg-white border-gray-200 shadow-lg"
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">📋</span>
              <div>
                <h2 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  Pending Leave Requests
                </h2>
                <p className={`${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                  Review and approve employee leave applications
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                Pending Requests
              </p>
              <p className={`text-3xl font-bold ${isDarkMode ? "text-yellow-400" : "text-yellow-600"}`}>
                {leaves.length}
              </p>
            </div>
          </div>
        </div>

        {/* Leaves Cards */}
        <div className="transform transition-all duration-300">
          <div className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
            isDarkMode 
              ? "gradient-card border-slate-700/50" 
              : "bg-white border-gray-200 shadow-lg"
          }`}>
            {/* Header */}
            <div className={`px-6 py-4 border-b ${
              isDarkMode 
                ? "bg-gradient-to-r from-orange-500/20 to-amber-500/20 border-slate-700/50"
                : "bg-gradient-to-r from-orange-50 to-amber-50 border-gray-200"
            }`}>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
                  <span className="text-white text-lg">⏳</span>
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                    Leave Applications
                  </h3>
                  <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                    Click approve or reject to process requests
                  </p>
                </div>
              </div>
            </div>

            {/* Leave Cards Grid */}
            <div className="p-6 space-y-4">
              {leaves.map((leave) => {
                const employeeInfo = getEmployeeInfo(leave.employeeId);
                return (
                  <div
                    key={leave.id}
                    className={`group rounded-xl p-6 border transition-all duration-300 hover:shadow-xl hover:scale-[1.02] ${
                      isDarkMode 
                        ? "bg-gradient-to-r from-slate-800/50 to-slate-700/50 border-slate-600/50 hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-indigo-500/10 hover:border-blue-500/30"
                        : "bg-gradient-to-r from-gray-50 to-white border-gray-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:border-blue-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      {/* Employee Info */}
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden shadow-lg border-2 border-purple-500/30">
                          <img 
                            src={employeeInfo.avatar} 
                            alt="Employee Avatar"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // Fallback to gradient circle with initial if image fails to load
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                          <div className="w-full h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{display: 'none'}}>
                            {employeeInfo.displayName ? employeeInfo.displayName.charAt(0).toUpperCase() : 'E'}
                          </div>
                        </div>
                        <div>
                          <h4 className={`font-bold text-lg ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                            {employeeInfo.displayName}
                          </h4>
                          <div className="flex items-center space-x-3 mt-1">
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                              isDarkMode 
                                ? "bg-slate-600/50 text-slate-300 border border-slate-500/50"
                                : "bg-gray-100 text-gray-600 border border-gray-200"
                            }`}>
                              {employeeInfo.subtitle}
                            </span>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getLeaveTypeColor(leave.leaveType)}`}>
                              {leave.leaveType} Leave
                            </span>
                            <span className={`text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                              {calculateDays(leave.startDate, leave.endDate)} day{calculateDays(leave.startDate, leave.endDate) > 1 ? 's' : ''}
                            </span>
                          </div>
                        </div>
                      </div>

                    {/* Leave Details */}
                    <div className="text-center">
                      <div className={`flex items-center space-x-4 text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                        <div className="text-center">
                          <p className={`font-medium ${isDarkMode ? "text-slate-300" : "text-gray-700"}`}>From</p>
                          <p className={`font-semibold ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>
                            {formatDate(leave.startDate)}
                          </p>
                        </div>
                        <div className={`text-2xl ${isDarkMode ? "text-slate-500" : "text-gray-400"}`}>→</div>
                        <div className="text-center">
                          <p className={`font-medium ${isDarkMode ? "text-slate-300" : "text-gray-700"}`}>To</p>
                          <p className={`font-semibold ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>
                            {formatDate(leave.endDate)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Status & Actions */}
                    <div className="flex items-center space-x-3">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
                        isDarkMode 
                          ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-300 border-yellow-500/30"
                          : "bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 border-yellow-200"
                      }`}>
                        ⏳ PENDING
                      </span>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleApprove(leave.id)}
                          disabled={processing === leave.id}
                          className="group/btn px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-green-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                          <div className="flex items-center space-x-2">
                            <span className="group-hover/btn:scale-110 transition-transform">✅</span>
                            <span>{processing === leave.id ? "..." : "Approve"}</span>
                          </div>
                        </button>
                        <button
                          onClick={() => handleReject(leave.id)}
                          disabled={processing === leave.id}
                          className="group/btn px-4 py-2 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white rounded-xl font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-red-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                          <div className="flex items-center space-x-2">
                            <span className="group-hover/btn:scale-110 transition-transform">❌</span>
                            <span>{processing === leave.id ? "..." : "Reject"}</span>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Reason (if available) */}
                  {leave.reason && (
                    <div className={`mt-4 p-3 rounded-lg border ${
                      isDarkMode 
                        ? "bg-slate-700/50 border-slate-600/50"
                        : "bg-gray-50 border-gray-200"
                    }`}>
                      <p className={`text-sm ${isDarkMode ? "text-slate-300" : "text-gray-700"}`}>
                        <span className={`font-medium ${isDarkMode ? "text-slate-200" : "text-gray-900"}`}>
                          Reason:
                        </span> {leave.reason}
                      </p>
                    </div>
                  )}
                </div>
              );
              })}
            </div>

            {/* Footer */}
            <div className={`px-6 py-4 border-t ${
              isDarkMode 
                ? "bg-slate-800/50 border-slate-700/50"
                : "bg-gray-50 border-gray-200"
            }`}>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                  Total Pending: <span className={`font-semibold ${isDarkMode ? "text-slate-200" : "text-gray-900"}`}>
                    {leaves.length}
                  </span>
                </span>
                <div className={`flex items-center space-x-4 text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Approve</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Reject</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
