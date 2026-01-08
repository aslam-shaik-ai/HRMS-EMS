import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import DashboardLayout from "./components/layout/DashboardLayout";
import DashboardRole from "./pages/dashboard/DashboardRole";
import ProtectedRoute from "./routes/ProtectedRoute";
import Employees from './pages/Employees'
import Leaves from './pages/Leaves'
import Attendance from "./pages/Attendance";
import MyAttendance from "./pages/MyAttendance";
import AdminPendingLeaves from "./pages/AdminPendingLeaves";
import { ThemeProvider } from "./contexts/ThemeContext";

export default function App() 
{
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>

          {/*Public Route*/}
          <Route path="/login" element={<Login />} />

          {/*Protected Routes*/}
          <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>} />
          <Route index element={<DashboardRole />} />
          <Route path="/my-attendance" element={<ProtectedRoute><MyAttendance /></ProtectedRoute>} />
          <Route path="/employees" element={<ProtectedRoute allowedRoles={["ADMIN"]}><Employees /></ProtectedRoute>} />
          <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
          <Route path="/leaves" element={<ProtectedRoute allowedRoles={["ADMIN", "EMPLOYEE"]}><Leaves /></ProtectedRoute>} />
          <Route path="/admin/leaves" element={<ProtectedRoute allowedRoles={["ADMIN"]} ><AdminPendingLeaves /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
