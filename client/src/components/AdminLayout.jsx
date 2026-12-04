import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const link = ({ isActive }) =>
  `px-3 py-1 rounded-md text-sm ${
    isActive
      ? "bg-orange-600 text-white"
      : "bg-white border border-gray-300 hover:border-orange-400"
  }`;

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-gray-200">
        <div className="flex gap-2">
          <NavLink to="/admin" end className={link}>
            Places
          </NavLink>
          <NavLink to="/admin/locations" className={link}>
            States & Cities
          </NavLink>
        </div>
        <div className="text-sm text-gray-600 flex items-center gap-3">
          <span>{admin?.email}</span>
          <button
            onClick={() => {
              logout();
              navigate("/admin/login");
            }}
            className="text-orange-600 underline"
          >
            Log out
          </button>
        </div>
      </div>
      <Outlet />
    </div>
  );
}
