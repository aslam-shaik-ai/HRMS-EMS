import { useTheme } from "../../contexts/ThemeContext";

export default function Card({ children, className = "" }) {
  const { isDarkMode } = useTheme();
  
  return (
    <div className={`gradient-card rounded-2xl p-6 border shadow-xl backdrop-blur-sm ${
      isDarkMode 
        ? 'border-slate-700/50 bg-slate-800/50' 
        : 'border-gray-200 bg-white'
    } ${className}`}>
      {children}
    </div>
  );
}
