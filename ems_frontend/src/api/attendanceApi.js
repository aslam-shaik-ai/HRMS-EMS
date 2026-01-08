import axios from "./axios";

// ADMIN AND EMPLOYEE (COMMON APIS)

export const checkIn = () =>
  axios.post("/attendance/check-in");

export const checkOut = () =>
  axios.post("/attendance/check-out");

export const getTodayAttendanceStatus = () =>
  axios.get("/attendance/today-status");

export const getMyAttendanceReport=(month, year)=>
  axios.get("/attendance/my-report", {
    params: {month, year}
  })

// Get monthly attendance data (alias for getMyAttendanceReport)
export const getMonthlyAttendance = (month, year) =>
  axios.get("/attendance/my-report", {
    params: { month, year }
  });

// Get organization-wide today's attendance stats (for admin)
// Backend should implement late check-in logic: 
// - Check-ins after 10:00 AM should be counted as lateCheckIns
// - API should return: { present, absent, onLeave, lateCheckIns }
export const getOrganizationTodayStats = () =>
  axios.get("/attendance/today-status");

// ADMIN ONLY

export const getAdminEmployeeAttendanceReport = (employeeId, month, year) =>
  axios.get(`/attendance/admin/employee-report`, {
    params: { employeeId, month, year },
  });

export const getAdminAttendanceSummary = (month, year) =>
  axios.get("/attendance/admin/summary", {
    params: { month, year },
  });

// EMPLOYEE ONLY

export const getEmployeeAttendanceSummary = (month, year) =>
  axios.get("/attendance/my-report", {
    params: {month, year}
  });
