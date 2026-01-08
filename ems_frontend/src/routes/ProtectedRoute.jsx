import { Navigate } from "react-router-dom";
import { getRole } from "../auth/authService";

export default function ProtectedRoute({ children, allowedRoles=[] }) 
{
    const role=getRole()
    const token = localStorage.getItem("token");
    
    if(!token)
    {
        return <Navigate to='/login' replace />
    }

    if(allowedRoles.length>0 && !allowedRoles.includes(role))
    {
        return <Navigate to="/" replace />
    }
    return children
}
