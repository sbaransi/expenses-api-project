import { Link, useLocation, useNavigate } from "react-router-dom";
import { isAuthenticated, logout } from "../services/auth";
import { useEmail, useRole } from "@/context/roles.context";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const authed = isAuthenticated();
  const email = useEmail();
  const role = useRole(); // Add this hook to get the user's role

  const onLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="brand">
        <span className="logo-dot" />
        <span className="brand-text">
          Optimize<span className="accent">Security</span>
        </span>
      </div>
      <nav className="nav">
        <Link to="/user">
          {email ? email.split("@")?.[0] : ""}
          {role ? ` (${role})` : ""}
        </Link>
              <Link className={location.pathname === "/data" ? "active" : ""} to="/data">
          Data
        </Link>
        {authed && (
          <Link className={location.pathname === "/expenses" ? "active" : ""} to="/expenses">
            Expenses
          </Link>
        )}

        {authed && (
          <Link className={location.pathname === "/statistics" ? "active" : ""} to="/statistics">
            Statistics
          </Link>
        )}

         {authed && (
          <Link className={location.pathname === "/orders" ? "active" : ""} to="/orders">
            Orders
          </Link>
        )}


        {!authed && (
          <>
            <Link className={location.pathname === "/login" ? "active" : ""} to="/login">
              Login
            </Link>
            <Link className={location.pathname === "/register" ? "active" : ""} to="/register">
              Register
            </Link>
          </>
        )}
      </nav>
      <div className="actions">
        {authed ? (
          <button className="btn btn-ghost" onClick={onLogout}>
            Logout
          </button>
        ) : (
          <span className="hint">Welcome</span>
        )}
      </div>
    </header>
  );
}