import { useEffect, useState } from "react";
import { applyLeave, getMyLeaves } from "../api/leavesApi";
import DashboardLayout from "../components/layout/DashboardLayout";
import { useTheme } from "../contexts/ThemeContext";

export default function Leaves() {
  const { isDarkMode } = useTheme();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    leaveType: "SICK",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const loadLeaves = () => {
    setLoading(true);
    getMyLeaves()
      .then((res) => setLeaves(res.data))
      .catch(() => setError("Failed to load leaves"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadLeaves();
  }, []);

  const handleApplyLeave = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await applyLeave(form);
      alert("Leave applied successfully!");
      loadLeaves();
      setForm({ leaveType: "SICK", startDate: "", endDate: "", reason: "" });
    } catch (err) {
      alert("Failed to apply leave");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "APPROVED":
        return "text-green-400 bg-green-500/10 border-green-500/30";
      case "REJECTED":
        return "text-red-400 bg-red-500/10 border-red-500/30";
      case "PENDING":
        return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
      default:
        return "text-slate-400 bg-slate-500/10 border-slate-500/30";
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="My Leaves">
        <div className={`gradient-card p-8 rounded-2xl border ${
          isDarkMode 
            ? 'border-slate-700/50 bg-slate-800/50 text-white' 
            : 'border-gray-200 bg-white shadow-lg text-gray-900'
        }`}>
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className={isDarkMode ? 'text-slate-400' : 'text-gray-600'}>Loading leaves...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="My Leaves">
        <div className={`gradient-card p-8 rounded-2xl border border-red-500/30 bg-red-500/10 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
          <div className="text-center">
            <span className="text-4xl mb-4 block">⚠️</span>
            <h3 className="text-xl font-semibold text-red-400 mb-2">Error Loading Leaves</h3>
            <p className="text-red-300">{error}</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="My Leaves">
      <div className="space-y-8">
        {/* Header */}
        <div className={`gradient-card p-6 rounded-2xl border ${
          isDarkMode 
            ? 'border-slate-700/50 bg-slate-800/50' 
            : 'border-gray-200 bg-white shadow-lg'
        }`}>
          <div className="flex items-center gap-3">
            <span className="text-3xl">📅</span>
            <div>
              <h2 className={`text-2xl font-bold ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>Leave Management</h2>
              <p className={isDarkMode ? 'text-slate-400' : 'text-gray-600'}>Apply for leaves and track your leave history</p>
            </div>
          </div>
        </div>

        {/* Apply Leave Form */}
        <div className={`gradient-card p-6 rounded-2xl border ${
          isDarkMode 
            ? 'border-slate-700/50 bg-slate-800/50' 
            : 'border-gray-200 bg-white shadow-lg'
        }`}>
          <h3 className={`text-xl font-semibold mb-6 flex items-center gap-2 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <span>✍️</span> Apply for Leave
          </h3>
          
          <form onSubmit={handleApplyLeave} className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-slate-300' : 'text-gray-700'
                }`}>
                  Leave Type
                </label>
                <select
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all ${
                    isDarkMode 
                      ? 'bg-slate-700/50 text-white border-slate-600/50' 
                      : 'bg-gray-50 text-gray-900 border-gray-300'
                  }`}
                  value={form.leaveType}
                  onChange={(e) => setForm({ ...form, leaveType: e.target.value })}
                >
                  <option value="SICK">Sick Leave</option>
                  <option value="CASUAL">Casual Leave</option>
                  <option value="PAID">Paid Leave</option>
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-slate-300' : 'text-gray-700'
                }`}>
                  Start Date
                </label>
                <input
                  type="date"
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all ${
                    isDarkMode 
                      ? 'bg-slate-700/50 text-white border-slate-600/50' 
                      : 'bg-gray-50 text-gray-900 border-gray-300'
                  }`}
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDarkMode ? 'text-slate-300' : 'text-gray-700'
                }`}>
                  End Date
                </label>
                <input
                  type="date"
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all ${
                    isDarkMode 
                      ? 'bg-slate-700/50 text-white border-slate-600/50' 
                      : 'bg-gray-50 text-gray-900 border-gray-300'
                  }`}
                  value={form.endDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDarkMode ? 'text-slate-300' : 'text-gray-700'
              }`}>
                Reason
              </label>
              <textarea
                placeholder="Please provide a reason for your leave..."
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all resize-none ${
                  isDarkMode 
                    ? 'bg-slate-700/50 text-white border-slate-600/50' 
                    : 'bg-gray-50 text-gray-900 border-gray-300'
                }`}
                rows="4"
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-medium transition-all duration-200 hover-lift shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Applying..." : "Apply Leave"}
            </button>
          </form>
        </div>

        {/* Leaves History */}
        <div className={`gradient-card rounded-2xl border overflow-hidden ${
          isDarkMode 
            ? 'border-slate-700/50 bg-slate-800/50' 
            : 'border-gray-200 bg-white shadow-lg'
        }`}>
          <div className={`p-6 border-b ${
            isDarkMode ? 'border-slate-700/50' : 'border-gray-200'
          }`}>
            <h3 className={`text-xl font-semibold flex items-center gap-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <span>📋</span> Leave History
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={isDarkMode ? 'bg-slate-800/50' : 'bg-gray-50'}>
                <tr>
                  <th className={`text-left p-4 font-medium ${
                    isDarkMode ? 'text-slate-300' : 'text-gray-700'
                  }`}>Type</th>
                  <th className={`text-left p-4 font-medium ${
                    isDarkMode ? 'text-slate-300' : 'text-gray-700'
                  }`}>Status</th>
                  <th className={`text-left p-4 font-medium ${
                    isDarkMode ? 'text-slate-300' : 'text-gray-700'
                  }`}>From</th>
                  <th className={`text-left p-4 font-medium ${
                    isDarkMode ? 'text-slate-300' : 'text-gray-700'
                  }`}>To</th>
                  <th className={`text-left p-4 font-medium ${
                    isDarkMode ? 'text-slate-300' : 'text-gray-700'
                  }`}>Reason</th>
                </tr>
              </thead>
              <tbody>
                {leaves.length === 0 ? (
                  <tr>
                    <td colSpan="5" className={`text-center p-8 ${
                      isDarkMode ? 'text-slate-400' : 'text-gray-600'
                    }`}>
                      <span className="text-4xl block mb-2">📭</span>
                      No leaves found
                    </td>
                  </tr>
                ) : (
                  leaves.map((leave) => (
                    <tr key={leave.id} className={`border-b transition-colors ${
                      isDarkMode 
                        ? 'border-slate-700/30 hover:bg-slate-800/30' 
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}>
                      <td className="p-4">
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                          {leave.leaveType}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(leave.status)}`}>
                          {leave.status}
                        </span>
                      </td>
                      <td className={`p-4 ${
                        isDarkMode ? 'text-slate-300' : 'text-gray-700'
                      }`}>{leave.startDate}</td>
                      <td className={`p-4 ${
                        isDarkMode ? 'text-slate-300' : 'text-gray-700'
                      }`}>{leave.endDate}</td>
                      <td className={`p-4 max-w-xs truncate ${
                        isDarkMode ? 'text-slate-400' : 'text-gray-600'
                      }`}>{leave.reason}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
