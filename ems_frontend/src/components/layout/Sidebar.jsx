import { NavLink } from "react-router-dom";
import { getRole, getEmployeeId } from "../../auth/authService";
import getEmployees from "../../api/employeeApi";
import { useEffect, useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";

export default function Sidebar() {
  const role = getRole();
  const employeeId = getEmployeeId();
  const [userName, setUserName] = useState("Loading...");
  const [isLoading, setIsLoading] = useState(true);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    const fetchUserName = async () => {
      setIsLoading(true);
      try {
        console.log("Role:", role, "Employee ID:", employeeId);
        
        const token = localStorage.getItem("token");
        if (token) {
          try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            console.log("Token payload:", payload);
            
            if (payload.sub) {
              console.log("Setting user name from token sub:", payload.sub);
              setUserName(payload.sub);
              setIsLoading(false);
              return;
            }
          } catch (e) {
            console.log("Could not decode token:", e);
          }
        }
        
        if (role === "EMPLOYEE" && employeeId && employeeId !== "null") {
          const response = await getEmployees();
          const employees = response.data;
          console.log("Employees data:", employees);
          
          const currentEmployee = employees.find(emp => emp.id === parseInt(employeeId));
          console.log("Current employee found:", currentEmployee);
          
          if (currentEmployee && currentEmployee.name) {
            setUserName(currentEmployee.name);
          } else {
            setUserName("Employee #" + employeeId);
          }
        } else if (role === "ADMIN") {
          setUserName("Administrator");
        } else {
          setUserName(role === "ADMIN" ? "Administrator" : "Employee");
        }
      } catch (error) {
        console.error("Error fetching user name:", error);
        setUserName(role === "ADMIN" ? "Administrator" : "Employee");
      } finally {
        setIsLoading(false);
      }
    };

    localStorage.removeItem("userName");
    fetchUserName();
  }, [role, employeeId]);

  const navItems = [
    { to: "/", label: "Dashboard", icon: "🏠", roles: ["ADMIN", "EMPLOYEE"] },
    { to: "/my-attendance", label: "My Attendance", icon: "👤", roles: ["ADMIN"] }, // Only for admin now
    { to: "/employees", label: "Employees", icon: "👥", roles: ["ADMIN"] },
    { to: "/attendance", label: "Attendance", icon: "⏰", roles: ["ADMIN", "EMPLOYEE"] },
    { to: "/leaves", label: "My Leaves", icon: "📅", roles: ["EMPLOYEE"] },
    { to: "/admin/leaves", label: "Pending Leaves", icon: "📋", roles: ["ADMIN"] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(role));

  // Generate gender-specific Studio Ghibli-style anime avatars with black backgrounds
  const getAvatarImage = (name, role) => {
    // Create a simple hash from the name to ensure consistent avatar for same user
    const hash = name ? name.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0) : 0;
    
    const avatarIndex = Math.abs(hash) % 10;
    
    // Define gender based on actual employee names
    const femaleEmployees = ['anitha123', 'prasu123', 'renuka123'];
    const maleEmployees = ['vivek123', 'lokesh123', 'aslam786'];
    
    let isFemale = false;
    if (name) {
      const lowerName = name.toLowerCase();
      // Special handling for Renuka (case variations)
      if (lowerName === 'renuka' || name === 'Renuka') {
        isFemale = true;
      } else {
        isFemale = femaleEmployees.includes(lowerName);
      }
      console.log(`Avatar gender check - Name: "${name}", LowerName: "${lowerName}", isFemale: ${isFemale}`);
    }
    
    // Special avatar for Renuka - Force a beautiful female avatar
    if (name && (name.toLowerCase() === 'renuka123' || name === 'Renuka')) {
      return `https://api.dicebear.com/7.x/adventurer/svg?seed=female-participant$%7BavatarIndex%7D&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`;
    }
    
    if (role === "ADMIN") {
      if (isFemale) {
        // Female Admin avatars - professional female Ghibli-style characters with black background
        const femaleAdminAvatars = [
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-admin${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23,e4c441,f59e0b&eyes=variant01,variant02,variant03&mouth=variant01,variant02,variant03&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-boss${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02&skinColor=f3d2a2,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-leader${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-chief${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-manager${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-director${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-executive${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-supervisor${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-head${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-principal${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`
        ];
        return femaleAdminAvatars[avatarIndex];
      } else {
        // Male Admin avatars - professional male Ghibli-style characters with black background
        const maleAdminAvatars = [
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-admin${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23,e4c441,f59e0b&eyes=variant01,variant02,variant03&mouth=variant01,variant02,variant03&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-boss${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02&skinColor=f3d2a2,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-leader${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-chief${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-manager${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-director${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-executive${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-supervisor${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-head${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-principal${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`
        ];
        return maleAdminAvatars[avatarIndex];
      }
    } else {
      if (isFemale) {
        // Female Employee avatars - friendly female Ghibli-style characters with black background
        const femaleEmployeeAvatars = [
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-employee${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02,variant03&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-worker${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02&skinColor=f3d2a2,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-staff${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-member${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-team${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-colleague${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-person${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-individual${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-user${avatarIndex}&backgroundColor=000000&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=female-participant${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=long01,long02,long03,long04,long05,long06&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`
        ];
        return femaleEmployeeAvatars[avatarIndex];
      } else {
        // Male Employee avatars - friendly male Ghibli-style characters with black background
        const maleEmployeeAvatars = [
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-employee${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02,variant03&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-worker${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02&skinColor=f3d2a2,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-staff${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-member${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-team${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-colleague${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-person${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-individual${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-user${avatarIndex}&backgroundColor=000000&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728,cb9e23,e4c441&eyes=variant01,variant02,variant03&mouth=variant01,variant02&skinColor=f3d2a2,f8d25c,fdbcb4,ecad80`,
          `https://api.dicebear.com/7.x/adventurer/svg?seed=male-participant${avatarIndex}&backgroundColor=1a1a1a&radius=0&hair=short01,short02,short03,short04,short05&hairColor=2c1b18,724133,a55728&eyes=variant01,variant02&mouth=variant01,variant02,variant03&skinColor=f3d2a2,fdbcb4,ecad80,d08b5b`
        ];
        return maleEmployeeAvatars[avatarIndex];
      }
    }
  };

  return (
    <div className={`w-72 h-full shadow-2xl flex flex-col transition-all duration-300 ${
      isDarkMode 
        ? "bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white" 
        : "bg-gradient-to-b from-white via-gray-50 to-gray-100 text-gray-900"
    }`}>
      {/* Logo Section */}
      <div className={`p-6 border-b flex-shrink-0 ${
        isDarkMode ? "border-slate-700/50" : "border-gray-200"
      }`}>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-xl">📊</span>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              EMS Pro
            </h1>
            <p className={`text-xs ${isDarkMode ? "text-slate-400" : "text-gray-500"}`}>
              Employee Management
            </p>
          </div>
        </div>
      </div>

      {/* Navigation - Scrollable if needed */}
      <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
        {filteredNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group hover-lift ${
                isActive
                  ? isDarkMode
                    ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-300 shadow-lg"
                    : "bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-300 text-blue-700 shadow-lg"
                  : isDarkMode
                    ? "text-slate-300 hover:bg-slate-700/50 hover:text-white"
                    : "text-gray-600 hover:bg-gray-200/50 hover:text-gray-900"
              }`
            }
          >
            <span className="text-lg transition-transform group-hover:scale-110">
              {item.icon}
            </span>
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User Info - Fixed at bottom */}
      <div className="p-4 flex-shrink-0">
        <div className={`rounded-xl p-4 border glass-effect ${
          isDarkMode 
            ? "bg-slate-800/50 border-slate-700/50" 
            : "bg-white/80 border-gray-200"
        }`}>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full overflow-hidden shadow-lg border-2 border-white/20">
              <img 
                src={getAvatarImage(userName, role)} 
                alt="User Avatar"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to a simple colored circle with initial if image fails to load
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="w-full h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm" style={{display: 'none'}}>
                {!isLoading && userName ? userName.charAt(0).toUpperCase() : (role === "ADMIN" ? "A" : "E")}
              </div>
            </div>
            <div>
              <p className={`text-sm font-medium truncate max-w-[140px] ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`} title={userName}>
                {isLoading ? "Loading..." : userName}
              </p>
              <p className={`text-xs ${isDarkMode ? "text-slate-400" : "text-gray-500"}`}>
                {role === "ADMIN" ? "Administrator" : "Employee"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}