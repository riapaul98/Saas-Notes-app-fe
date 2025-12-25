import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const { user } = useContext(AuthContext);
  if (!user)
    return <Navigate to={"/"} replace />;
  else return <Outlet />;
}
