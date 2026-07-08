// Navbar - Shows navigation links based on user role
// Shown on every page after login

import { Link, useNavigate, useLocation } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../data/data";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getCurrentUser();

  function handleLogout() {
    logoutUser();
    navigate("/login");
  }

  if (!user) return null;

  function isActive(path) {
    return location.pathname === path ? "active" : "";
  }

  return (
    <nav className="navbar">
      {/* App logo + name */}
      <Link
        to={user.role === "recruiter" ? "/recruiter-dashboard" : "/dashboard"}
        className="navbar-brand"
      >
        <span className="navbar-brand-icon">CB</span>
        CareerBridge
      </Link>

      {/* Navigation links based on role */}
      <ul className="navbar-links">
        {user.role === "seeker" && (
          <>
            <li><Link to="/dashboard" className={isActive("/dashboard")}>Dashboard</Link></li>
            <li><Link to="/find-jobs" className={isActive("/find-jobs")}>Find Jobs</Link></li>
            <li><Link to="/saved-jobs" className={isActive("/saved-jobs")}>Saved</Link></li>
            <li><Link to="/applications" className={isActive("/applications")}>Applications</Link></li>
          </>
        )}

        {user.role === "recruiter" && (
          <>
            <li><Link to="/recruiter-dashboard" className={isActive("/recruiter-dashboard")}>Dashboard</Link></li>
            <li><Link to="/add-job" className={isActive("/add-job")}>Add Job</Link></li>
          </>
        )}

        <li><Link to="/profile" className={isActive("/profile")}>Profile</Link></li>
      </ul>

      {/* User badge and logout */}
      <div className="navbar-right">
        <span className="navbar-user">{user.name.split(" ")[0]}</span>
        <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
