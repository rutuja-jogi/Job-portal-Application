// Saved Jobs - Shows jobs that the user has bookmarked
// Users can view or remove saved jobs

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, getUserSavedJobs, getJobs, toggleSaveJob } from "../data/data";
import { FiMapPin, FiDollarSign, FiClock } from "react-icons/fi";

function SavedJobs() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  if (!user) return null;

  // Use state to allow re-render after removing a saved job
  const [, setRefresh] = useState(0);

  // Get saved job IDs and match with full job data
  const savedJobIds = getUserSavedJobs(user.id);
  const allJobs = getJobs();
  const savedJobsList = savedJobIds
    .map((s) => allJobs.find((j) => j.id === s.jobId))
    .filter(Boolean); // Remove any null/undefined entries

  // Remove a job from saved list
  function handleRemove(jobId) {
    toggleSaveJob(user.id, jobId);
    setRefresh((prev) => prev + 1); // Force re-render
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Saved Jobs</h1>
        <p>Jobs you have bookmarked for later</p>
      </div>

      {savedJobsList.length === 0 ? (
        <div className="empty-state">
          <p>No saved jobs yet.</p>
          <button className="btn btn-primary" onClick={() => navigate("/find-jobs")}>
            Browse Jobs
          </button>
        </div>
      ) : (
        savedJobsList.map((job) => (
          <div key={job.id} className="job-card" style={{ cursor: "default" }}>
            <div
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/jobs/${job.id}`)}
            >
              <div className="job-card-title">{job.title}</div>
              <div className="job-card-company">{job.company}</div>
              <div className="job-card-meta">
                <span><FiMapPin /> {job.location}</span>
                <span><FiDollarSign /> {job.salary}</span>
                <span><FiClock /> {job.type}</span>
              </div>
            </div>
            <div className="job-card-actions">
              <button
                className="btn btn-sm btn-outline"
                onClick={() => navigate(`/jobs/${job.id}`)}
              >
                View Details
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleRemove(job.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default SavedJobs;
