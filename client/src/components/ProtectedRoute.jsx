import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { admin, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p className="text-gray-500">Checking login...</p>;
  if (!admin)
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  return <Outlet />;
}
