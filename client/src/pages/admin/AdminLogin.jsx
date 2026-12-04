import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import useDocumentTitle from "../../hooks/useDocumentTitle";

export default function AdminLogin() {
  useDocumentTitle("Admin login");
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const target = location.state?.from?.pathname || "/admin";
  if (admin) return <Navigate to={target} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      navigate(target, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setBusy(false);
    }
  };

  const field = "w-full border border-gray-300 rounded-md px-3 py-2 bg-white";

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto bg-white border border-gray-200 rounded-lg p-6 space-y-4">
      <h1 className="text-xl font-bold">Admin login</h1>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <input
        type="email"
        required
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={field}
      />
      <input
        type="password"
        required
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className={field}
      />
      <button
        disabled={busy}
        className="w-full bg-orange-600 text-white py-2 rounded-md hover:bg-orange-700 disabled:opacity-50"
      >
        {busy ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}