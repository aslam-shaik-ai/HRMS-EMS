import { useEffect, useState } from "react";
import getEmployees from "../../api/employeeApi";
import { useTheme } from "../../contexts/ThemeContext";

export default function EmployeeTable({ onSelectEmployee }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    getEmployees()
      .then((res) => setEmployees(res.data))
      .catch(() => console.error("Failed to load employees"))
      .finally(() => setLoading(false));
  }, []);

  const handleEmployeeSelect = (empId) => {
    setSelectedEmployee(empId);
    if (onSelectEmployee) {
      onSelectEmployee(empId);
    }
  };

  if (loading) {
    return (
      <div className={`rounded-2xl p-8 border transition-all duration-300 ${
        isDarkMode 
          ? "gradient-card border-slate-700/50" 
          : "bg-white border-gray-200 shadow-lg"
      }`}>
        <div className="flex items-center justify-center space-x-3">
          <div className="animate-spin w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full"></div>
          <span className={`font-medium ${isDarkMode ? "text-slate-300" : "text-gray-600"}`}>
            Loading employees...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
      isDarkMode 
        ? "gradient-card border-slate-700/50" 
        : "bg-white border-gray-200 shadow-lg"
    }`}>
      {/* Header */}
      <div className={`px-6 py-4 border-b ${
        isDarkMode 
          ? "bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border-slate-700/50" 
          : "bg-gradient-to-r from-blue-50 to-indigo-50 border-gray-200"
      }`}>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-lg">👥</span>
          </div>
          <div>
            <h2 className={`text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
              Employee Directory
            </h2>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
              Click on an employee to select
            </p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className={isDarkMode ? "bg-slate-800/50" : "bg-gray-50"}>
            <tr>
              <th className={`text-left px-6 py-4 text-sm font-semibold uppercase tracking-wider ${
                isDarkMode ? "text-slate-300" : "text-gray-700"
              }`}>
                Name
              </th>
              <th className={`text-left px-6 py-4 text-sm font-semibold uppercase tracking-wider ${
                isDarkMode ? "text-slate-300" : "text-gray-700"
              }`}>
                Department
              </th>
              <th className={`text-left px-6 py-4 text-sm font-semibold uppercase tracking-wider ${
                isDarkMode ? "text-slate-300" : "text-gray-700"
              }`}>
                Email
              </th>
              <th className={`text-left px-6 py-4 text-sm font-semibold uppercase tracking-wider ${
                isDarkMode ? "text-slate-300" : "text-gray-700"
              }`}>
                Salary
              </th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isDarkMode ? "divide-slate-700/50" : "divide-gray-200"}`}>
            {employees.map((emp) => (
              <tr
                key={emp.id}
                onClick={() => handleEmployeeSelect(emp.id)}
                className={`cursor-pointer transition-all duration-200 hover:scale-[1.01] ${
                  selectedEmployee === emp.id
                    ? isDarkMode
                      ? "bg-gradient-to-r from-blue-500/20 to-indigo-500/20 shadow-md border-l-4 border-blue-500"
                      : "bg-gradient-to-r from-blue-50 to-indigo-50 shadow-md border-l-4 border-blue-500"
                    : isDarkMode
                      ? "hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-indigo-500/10 hover:shadow-lg"
                      : "hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:shadow-lg"
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {emp.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className={`font-semibold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                        {emp.name}
                      </div>
                      <div className={`text-sm ${isDarkMode ? "text-slate-400" : "text-gray-500"}`}>
                        ID: {emp.id}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
                    isDarkMode 
                      ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-500/30"
                      : "bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 border-emerald-200"
                  }`}>
                    {emp.departmentName}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <span className={isDarkMode ? "text-blue-400" : "text-blue-600"}>📧</span>
                    <span className={isDarkMode ? "text-slate-300" : "text-gray-700"}>
                      {emp.email}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <span className={isDarkMode ? "text-green-400" : "text-green-600"}>💰</span>
                    <span className={`font-semibold ${isDarkMode ? "text-green-400" : "text-green-700"}`}>
                      ₹{emp.salary.toLocaleString()}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className={`px-6 py-3 border-t ${
        isDarkMode 
          ? "bg-slate-800/50 border-slate-700/50" 
          : "bg-gray-50 border-gray-200"
      }`}>
        <div className="flex items-center justify-between">
          <span className={`text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
            Total Employees: <span className={`font-semibold ${isDarkMode ? "text-slate-200" : "text-gray-900"}`}>
              {employees.length}
            </span>
          </span>
          {selectedEmployee && (
            <span className={`text-sm font-medium ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>
              Employee #{selectedEmployee} selected
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
