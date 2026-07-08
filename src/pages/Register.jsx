// Register Page - Allows new users to create an account
// Users can register as Job Seeker or Recruiter

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../data/data";

function Register() {
  const navigate = useNavigate();

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("seeker"); // default role
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Simple validation
    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    const result = registerUser(name, email, password, role);

    if (result.success) {
      setSuccess("Registration successful! Redirecting...");
      // Redirect after a short delay
      setTimeout(() => {
        navigate(result.user.role === "recruiter" ? "/recruiter-dashboard" : "/dashboard");
      }, 1000);
    } else {
      setError(result.error);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="auth-subtitle">Register on CareerBridge</p>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
            />
          </div>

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
              placeholder="Enter password (min 6 characters)"
            />
          </div>

          {/* Role selector - choose between seeker and recruiter */}
          <div className="form-group">
            <label>I am a</label>
            <div className="role-selector">
              <div
                className={`role-option ${role === "seeker" ? "selected" : ""}`}
                onClick={() => setRole("seeker")}
              >
                Job Seeker
              </div>
              <div
                className={`role-option ${role === "recruiter" ? "selected" : ""}`}
                onClick={() => setRole("recruiter")}
              >
                Recruiter
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Register
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
