import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useTheme } from "../../contexts/ThemeContext";

export default function DashboardLayout({ children, title = "", subtitle = "" }) {
  const { isDarkMode } = useTheme();

  return (
    <div className={`flex h-screen overflow-hidden transition-all duration-300 ${
      isDarkMode 
        ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white" 
        : "bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900"
    }`}>
      {/* Sidebar - Fixed */}
      <div className="flex-shrink-0">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar - Fixed */}
        <div className="flex-shrink-0">
          <Topbar title={title} subtitle={subtitle} />
        </div>

        {/* Main Content - Scrollable */}
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
