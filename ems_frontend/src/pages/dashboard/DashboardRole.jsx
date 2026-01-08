import { getRole } from "../../auth/authService";
import { Navigate } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import EmployeeDashboard from "./EmployeeDashboard";

export default function Dashboard() {
  const role = getRole();

  if (role === "ADMIN") return <AdminDashboard />;
  if (role === "EMPLOYEE") return <EmployeeDashboard />;

   return <Navigate to="/login" replace />;
}
