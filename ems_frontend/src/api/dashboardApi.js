import api from "./axios";

export const getAdminDashboard = () => 
{
    return api.get("/dashboard/admin");
};

export const getDashboardAttendance = (month, year) =>
{
    return api.get("/attendance/admin/summary", {params: { month, year }}
)};

