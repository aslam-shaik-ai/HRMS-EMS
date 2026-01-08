import { useNavigate } from "react-router-dom";
import { logout } from "../../auth/authService";
import { useTheme } from "../../contexts/ThemeContext";

export default function Topbar({ title = "", subtitle = "" }) {
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className={`h-16 flex items-center justify-between px-8 border-b shadow-lg transition-all duration-300 ${
      isDarkMode 
        ? "bg-gradient-to-r from-slate-900 to-slate-800 border-slate-700/50" 
        : "bg-gradient-to-r from-white to-gray-50 border-gray-200"
    }`}>
      {/* Left spacer */}
      <div className="w-1/3"></div>

      {/* Center Title */}
      <div className="w-1/3 text-center">
        {title && (
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              {title}
            </h1>
            {subtitle && (
              <p className={`text-sm mt-1 ${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              }`}>
                {subtitle}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Right side - Theme Toggle & Logout */}
      <div className="w-1/3 flex justify-end items-center space-x-4">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className={`group relative p-3 rounded-xl border transition-all duration-200 hover:scale-105 shadow-lg ${
            isDarkMode
              ? "bg-slate-800/50 hover:bg-slate-700/50 border-slate-600/50 hover:border-slate-500/50"
              : "bg-white/80 hover:bg-gray-100 border-gray-300/50 hover:border-gray-400/50"
          }`}
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          <div className="relative w-6 h-6 flex items-center justify-center">
            {isDarkMode ? (
              // Sun icon for switching to light mode
              <div className="text-yellow-400 group-hover:text-yellow-300 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              </div>
            ) : (
              // Moon icon for switching to dark mode
              <div className="text-slate-600 group-hover:text-slate-700 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              </div>
            )}
          </div>
          
          {/* Tooltip */}
          <div className={`absolute bottom-full right-0 mb-2 px-3 py-1 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg ${
            isDarkMode ? "bg-slate-800" : "bg-gray-700"
          }`}>
            {isDarkMode ? "Switch to Light" : "Switch to Dark"}
          </div>
        </button>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="group relative px-6 py-3 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white rounded-xl font-medium transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 border border-red-400/20 overflow-hidden"
        >
          <div className="relative z-10 flex items-center space-x-2">
            <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Logout</span>
          </div>
          
          {/* Animated background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-rose-500 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
          
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
        </button>
      </div>
    </div>
  );
}
