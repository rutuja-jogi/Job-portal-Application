// Login Page - Allows users to login with email and password
// Shows demo account credentials for quick testing

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, getCurrentUser } from "../data/data";

function Login() {
  const navigate = useNavigate();

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // If user is already logged in, redirect to dashboard
  const currentUser = getCurrentUser();
  if (currentUser) {
    navigate(currentUser.role === "recruiter" ? "/recruiter-dashboard" : "/dashboard");
    return null;
  }

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Simple validation
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    const result = loginUser(email, password);

    if (result.success) {
      // Redirect based on user role
      navigate(result.user.role === "recruiter" ? "/recruiter-dashboard" : "/dashboard");
    } else {
      setError(result.error);
    }
  }

  // Quick fill demo account credentials
  function fillDemo(type) {
    if (type === "seeker") {
      setEmail("seeker@demo.com");
      setPassword("demo123");
    } else {
      setEmail("recruiter@demo.com");
      setPassword("demo123");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Login to your CareerBridge account</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Login
          </button>
        </form>

        {/* Demo account info */}
        <div className="demo-info">
          <p>Demo Accounts:</p>
          <button type="button" onClick={() => fillDemo("seeker")}>
            Job Seeker: seeker@demo.com / demo123
          </button>
          <button type="button" onClick={() => fillDemo("recruiter")}>
            Recruiter: recruiter@demo.com / demo123
          </button>
        </div>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
