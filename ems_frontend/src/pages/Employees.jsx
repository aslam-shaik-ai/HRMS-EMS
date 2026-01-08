import EmployeeTable from "../components/table/EmployeeTable";
import DashboardLayout from "../components/layout/DashboardLayout";
import { useTheme } from "../contexts/ThemeContext";

export default function Employees() {
  const { isDarkMode } = useTheme();

  return (
    <DashboardLayout title="Employee Management">
      <div className="space-y-6">
        {/* Header */}
        <div className={`p-6 rounded-2xl border transition-all duration-300 ${
          isDarkMode 
            ? "gradient-card border-slate-700/50" 
            : "bg-white border-gray-200 shadow-lg"
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">👥</span>
              <div>
                <h2 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  Employee Management
                </h2>
                <p className={`${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                  Manage and view all employees in your organization
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-gray-600"}`}>
                  Total Employees
                </p>
                <p className={`text-2xl font-bold ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>
                  Active
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Employee Table */}
        <div className="transform transition-all duration-300 hover:scale-[1.01]">
          <EmployeeTable />
        </div>
      </div>
    </DashboardLayout>
  );
}
