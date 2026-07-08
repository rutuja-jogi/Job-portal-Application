// Dashboard - Job seeker's home page after login
// Shows welcome banner, stats, quick actions, recent applications, and latest jobs

import { Link } from "react-router-dom";
import { getCurrentUser, getApplicationsByUser, getUserSavedJobs, getJobs } from "../data/data";
import { formatDate, getStatusBadgeClass } from "../utils/helpers";
import { FiMapPin, FiDollarSign, FiClock, FiBriefcase, FiBookmark, FiSend, FiCheckCircle, FiSearch, FiHeart, FiUser } from "react-icons/fi";

function Dashboard() {
  const user = getCurrentUser();
  if (!user) return null;

  // Get user's data
  const myApplications = getApplicationsByUser(user.id);
  const savedJobs = getUserSavedJobs(user.id);
  const allJobs = getJobs();

  // Recent applications (last 5, newest first)
  const recentApps = myApplications.slice().sort((a, b) =>
    new Date(b.appliedDate) - new Date(a.appliedDate)
  ).slice(0, 5);

  // Latest jobs (newest 4)
  const latestJobs = [...allJobs]
    .sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate))
    .slice(0, 4);

  // Status counts
  const shortlisted = myApplications.filter((a) => a.status === "Shortlisted").length;
  const selected = myApplications.filter((a) => a.status === "Selected").length;

  return (
    <div className="container">

      {/* ---- Welcome Banner ---- */}
      <div className="welcome-banner">
        <div>
          <h1>Welcome back, {user.name.split(" ")[0]}</h1>
          <p>Find your dream job from {allJobs.length} openings across top companies</p>
        </div>
        <div className="welcome-actions">
          <Link to="/find-jobs" className="btn btn-primary" style={{ backgroundColor: "#fff", color: "#2563eb", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
            <FiSearch /> Browse Jobs
          </Link>
          <Link to="/profile" className="btn btn-outline" style={{ borderColor: "#fff", color: "#fff" }}>
            <FiUser /> My Profile
          </Link>
        </div>
      </div>

      {/* ---- Stats Row ---- */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: "#eff6ff", color: "#2563eb" }}>
            <FiSend size={20} />
          </div>
          <div className="stat-value">{myApplications.length}</div>
          <div className="stat-label">Applications Sent</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: "#fef3c7", color: "#d97706" }}>
            <FiBookmark size={20} />
          </div>
          <div className="stat-value" style={{ color: "#d97706" }}>{savedJobs.length}</div>
          <div className="stat-label">Saved Jobs</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: "#d1fae5", color: "#059669" }}>
            <FiCheckCircle size={20} />
          </div>
          <div className="stat-value" style={{ color: "#059669" }}>{shortlisted + selected}</div>
          <div className="stat-label">Positive Responses</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: "#ede9fe", color: "#7c3aed" }}>
            <FiBriefcase size={20} />
          </div>
          <div className="stat-value" style={{ color: "#7c3aed" }}>{allJobs.length}</div>
          <div className="stat-label">Jobs Available</div>
        </div>
      </div>

      {/* ---- Two Column Layout ---- */}
      <div className="dashboard-grid">

        {/* Left - Recent Applications */}
        <div className="card" style={{ flex: 1.2 }}>
          <div className="card-header">
            <h2>Recent Applications</h2>
            <Link to="/applications" className="btn btn-sm btn-outline">View All</Link>
          </div>

          {recentApps.length === 0 ? (
            <div className="empty-state" style={{ border: "none", padding: "30px" }}>
              <p>No applications yet.</p>
              <Link to="/find-jobs" className="btn btn-primary btn-sm">Start Applying</Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {recentApps.map((app) => {
                const job = allJobs.find((j) => j.id === app.jobId);
                return (
                  <div key={app.id} className="application-row">
                    <div className="application-info">
                      <div className="application-title">{job ? job.title : "Job Removed"}</div>
                      <div className="application-company">{job ? job.company : "-"} &middot; {job ? job.location : ""}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                        {app.status}
                      </span>
                      <div style={{ fontSize: "12px", color: "#999", marginTop: "4px" }}>
                        {formatDate(app.appliedDate)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right - Quick Info */}
        <div style={{ flex: 0.8, display: "flex", flexDirection: "column", gap: "16px" }}>

          {/* Profile Quick Card */}
          <div className="card profile-quick-card">
            <div className="profile-quick-avatar">
              {user.name.charAt(0)}
            </div>
            <h3 style={{ fontSize: "16px", fontWeight: 700, marginTop: "10px" }}>{user.name}</h3>
            <p style={{ fontSize: "13px", color: "#666" }}>{user.education ? user.education.split(",")[0] : "Profile not set"}</p>
            <div className="skills-list" style={{ marginTop: "10px", justifyContent: "center" }}>
              {(user.skills || []).slice(0, 3).map((s, i) => (
                <span key={i} className="skill-tag" style={{ fontSize: "11px", padding: "3px 10px" }}>{s}</span>
              ))}
              {user.skills && user.skills.length > 3 && (
                <span className="skill-tag" style={{ fontSize: "11px", padding: "3px 10px", backgroundColor: "#f3f4f6", color: "#666", borderColor: "#e5e7eb" }}>
                  +{user.skills.length - 3}
                </span>
              )}
            </div>
            <Link to="/profile" className="btn btn-outline btn-sm btn-block" style={{ marginTop: "14px" }}>
              Edit Profile
            </Link>
          </div>

          {/* Quick Links */}
          <div className="card">
            <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "12px" }}>Quick Links</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <Link to="/find-jobs" className="quick-link">
                <FiSearch /> Find Jobs
              </Link>
              <Link to="/saved-jobs" className="quick-link">
                <FiHeart /> Saved Jobs ({savedJobs.length})
              </Link>
              <Link to="/applications" className="quick-link">
                <FiSend /> My Applications ({myApplications.length})
              </Link>
              <Link to="/profile" className="quick-link">
                <FiUser /> My Profile
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ---- Latest Jobs Section ---- */}
      <div className="card">
        <div className="card-header">
          <h2>New Job Openings</h2>
          <Link to="/find-jobs" className="btn btn-sm btn-outline">See All {allJobs.length} Jobs</Link>
        </div>

        <div className="latest-jobs-grid">
          {latestJobs.map((job) => (
            <Link to={`/jobs/${job.id}`} key={job.id} style={{ color: "inherit", textDecoration: "none" }}>
              <div className="latest-job-card">
                <div className="latest-job-icon">
                  {job.company.charAt(0)}
                </div>
                <div className="latest-job-info">
                  <div className="latest-job-title">{job.title}</div>
                  <div className="latest-job-company">{job.company}</div>
                  <div className="latest-job-meta">
                    <span>{job.location}</span>
                    <span>{job.salary}</span>
                    <span className={`badge badge-${job.type === "Full-time" ? "active" : job.type === "Internship" ? "shortlisted" : "applied"}`} style={{ fontSize: "10px", padding: "2px 8px" }}>
                      {job.type}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
