// ProtectedRoute - Prevents access to pages if user is not logged in
// Redirects to login page if no user found in localStorage

import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../data/data";

function ProtectedRoute({ children, role }) {
  const user = getCurrentUser();

  // If not logged in, go to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If role is specified and doesn't match, redirect to their dashboard
  if (role && user.role !== role) {
    return <Navigate to={user.role === "recruiter" ? "/recruiter-dashboard" : "/dashboard"} replace />;
  }

  // User is logged in, show the page
  return children;
}

export default ProtectedRoute;
