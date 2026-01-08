import api from "../api/axios";

export const login = async (data) => 
{
    const res = await api.post("/users/auth/login", data);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);
    localStorage.setItem("employeeId", res.data.employeeId);
    // Store user name if available in response
    if (res.data.name) {
        localStorage.setItem("userName", res.data.name);
    }
    return res.data;
}

export const getRole = () =>
{
    return localStorage.getItem("role");
}

export const getEmployeeId = () =>
{
    return localStorage.getItem("employeeId");
}

export const getUserName = () =>
{
    return localStorage.getItem("userName");
}

export const logout = () => 
{
    localStorage.clear();
}
