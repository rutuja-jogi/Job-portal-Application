// Recruiter Dashboard - Shows jobs posted by the logged-in recruiter
// Features: view posted jobs, see applicant details, edit/delete jobs

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  getJobsByRecruiter,
  deleteJob,
  getApplicationsByJob,
  getUsers
} from "../data/data";
import { formatDate, getStatusBadgeClass } from "../utils/helpers";
import { FiUsers, FiChevronDown, FiChevronUp } from "react-icons/fi";

function RecruiterDashboard() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  if (!user) return null;

  // State to force re-render after actions
  const [, setRefresh] = useState(0);
  // Track which job's applicants are expanded
  const [expandedJob, setExpandedJob] = useState(null);

  // Get only jobs posted by this recruiter
  const myJobs = getJobsByRecruiter(user.id);
  const allUsers = getUsers();

  // Total applicants across all recruiter's jobs
  const totalApplicants = myJobs.reduce((sum, job) => {
    return sum + getApplicationsByJob(job.id).length;
  }, 0);

  // Handle delete job
  function handleDelete(jobId) {
    if (window.confirm("Are you sure you want to delete this job?")) {
      deleteJob(jobId);
      setRefresh((prev) => prev + 1);
    }
  }

  // Toggle job status (Active/Closed)
  function handleToggleStatus(job) {
    const newStatus = job.status === "Active" ? "Closed" : "Active";
    const jobs = JSON.parse(localStorage.getItem("jobs"));
    const index = jobs.findIndex((j) => j.id === job.id);
    if (index !== -1) {
      jobs[index].status = newStatus;
      localStorage.setItem("jobs", JSON.stringify(jobs));
      setRefresh((prev) => prev + 1);
    }
  }

  // Toggle expand applicants for a job
  function toggleExpand(jobId) {
    setExpandedJob(expandedJob === jobId ? null : jobId);
  }

  return (
    <div className="container">
      <div className="page-header flex-between">
        <div>
          <h1>Recruiter Dashboard</h1>
          <p>Manage your posted jobs and view applicants</p>
        </div>
        <Link to="/add-job" className="btn btn-primary">
          + Post New Job
        </Link>
      </div>

      {/* Stats for recruiter */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{myJobs.length}</div>
          <div className="stat-label">Jobs Posted</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{myJobs.filter((j) => j.status === "Active").length}</div>
          <div className="stat-label">Active Jobs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalApplicants}</div>
          <div className="stat-label">Total Applicants</div>
        </div>
      </div>

      {/* Jobs list */}
      {myJobs.length === 0 ? (
        <div className="empty-state">
          <p>You have not posted any jobs yet.</p>
          <Link to="/add-job" className="btn btn-primary">
            Post Your First Job
          </Link>
        </div>
      ) : (
        myJobs.map((job) => {
          const applicants = getApplicationsByJob(job.id);
          const isExpanded = expandedJob === job.id;

          return (
            <div key={job.id} className="card" style={{ padding: "18px 22px" }}>
              {/* Job row */}
              <div className="flex-between" style={{ flexWrap: "wrap", gap: "12px" }}>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 600, color: "#1a1a2e" }}>
                    {job.title}
                  </div>
                  <div style={{ fontSize: "13px", color: "#666", marginTop: "2px" }}>
                    {job.location} &middot; {job.type} &middot; Posted {formatDate(job.postedDate)}
                  </div>
                </div>
                <div className="flex gap-8" style={{ alignItems: "center" }}>
                  <span
                    className={`badge ${getStatusBadgeClass(job.status)}`}
                    style={{ cursor: "pointer" }}
                    onClick={() => handleToggleStatus(job)}
                    title="Click to toggle status"
                  >
                    {job.status}
                  </span>
                  <button
                    className="btn btn-sm btn-outline"
                    onClick={() => navigate(`/edit-job/${job.id}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(job.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              {/* Applicants section */}
              <div
                style={{
                  marginTop: "14px",
                  paddingTop: "14px",
                  borderTop: "1px solid #f0f0f0",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between"
                }}
                onClick={() => toggleExpand(job.id)}
              >
                <span style={{ fontSize: "13px", color: "#2563eb", fontWeight: 500, display: "flex", alignItems: "center", gap: "6px" }}>
                  <FiUsers /> {applicants.length} Applicant{applicants.length !== 1 ? "s" : ""}
                </span>
                {applicants.length > 0 && (
                  isExpanded ? <FiChevronUp size={16} color="#2563eb" /> : <FiChevronDown size={16} color="#2563eb" />
                )}
              </div>

              {/* Expanded applicants list */}
              {isExpanded && applicants.length > 0 && (
                <div style={{ marginTop: "12px" }}>
                  <div className="table-wrapper" style={{ border: "none", boxShadow: "none" }}>
                    <table>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Applied On</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applicants.map((app) => {
                          const applicant = allUsers.find((u) => u.id === app.userId);
                          return (
                            <tr key={app.id}>
                              <td style={{ fontWeight: 600 }}>{applicant ? applicant.name : "Unknown"}</td>
                              <td>{applicant ? applicant.email : "-"}</td>
                              <td>{formatDate(app.appliedDate)}</td>
                              <td>
                                <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                                  {app.status}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {isExpanded && applicants.length === 0 && (
                <p style={{ marginTop: "12px", fontSize: "13px", color: "#999" }}>
                  No applicants yet for this job.
                </p>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default RecruiterDashboard;
