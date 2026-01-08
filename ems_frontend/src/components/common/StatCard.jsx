import Card from "./Card";
import { useTheme } from "../../contexts/ThemeContext";

export default function StatCard({ title, value, subtitle, icon }) {
  const { isDarkMode } = useTheme();
  
  return (
    <Card className="hover:border-blue-500/30 transition-all duration-300 hover-lift group">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className={`text-sm font-medium mb-1 ${
            isDarkMode ? 'text-slate-400' : 'text-gray-600'
          }`}>{title}</p>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {value}
          </h2>
          {subtitle && (
            <p className="text-sm text-green-400 mt-2 font-medium">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className="text-3xl opacity-20 group-hover:opacity-40 transition-opacity">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
