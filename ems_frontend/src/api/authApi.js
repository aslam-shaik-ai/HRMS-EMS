import api from "./axios";

export const login = (data) => 
{
    return api.post("/users/auth/login", data);
};
