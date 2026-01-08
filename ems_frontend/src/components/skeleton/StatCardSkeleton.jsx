import { useTheme } from "../../contexts/ThemeContext";

export default function StatCardSkeleton() {
  const { isDarkMode } = useTheme();
  
  return (
    <div className={`p-6 rounded-xl border animate-pulse ${
      isDarkMode 
        ? 'bg-slate-900 border-slate-800' 
        : 'bg-gray-100 border-gray-200'
    }`}>
      <div className={`h-4 rounded w-1/2 mb-3 ${
        isDarkMode ? 'bg-slate-700' : 'bg-gray-300'
      }`}></div>
      <div className={`h-8 rounded w-1/3 ${
        isDarkMode ? 'bg-slate-700' : 'bg-gray-300'
      }`}></div>
    </div>
  );
}
