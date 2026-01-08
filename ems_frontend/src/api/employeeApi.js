import api from "./axios";

const getEmployees = () => 
{
    return api.get("/employees");
};

export const getCurrentUser = () => 
{
    return api.get("/users/profile");
};

export default getEmployees;
