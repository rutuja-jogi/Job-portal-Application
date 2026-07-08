// Job Details - Shows full job information
// Users can apply to a job or save it for later

import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getJobById, getCurrentUser, hasApplied, addApplication,
  isJobSaved, toggleSaveJob
} from "../data/data";
import { formatDate } from "../utils/helpers";
import { FiMapPin, FiDollarSign, FiClock, FiBookmark, FiCheck } from "react-icons/fi";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const job = getJobById(id);

  // State for apply modal
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [message, setMessage] = useState("");

  if (!user) return null;
  if (!job) {
    return (
      <div className="container">
        <div className="empty-state">
          <p>Job not found.</p>
          <button className="btn btn-primary" onClick={() => navigate("/find-jobs")}>
            Back to Jobs
          </button>
        </div>
      </div>
    );
  }

  // Check if user already applied or saved this job
  const alreadyApplied = hasApplied(user.id, job.id);
  const saved = isJobSaved(user.id, job.id);

  // Handle apply button click
  function handleApply() {
    if (!coverLetter.trim()) {
      setMessage("Please write a cover letter before applying.");
      return;
    }

    addApplication(user.id, job.id, coverLetter);
    setShowApplyModal(false);
    setMessage("Application submitted successfully!");
    setCoverLetter("");
  }

  // Handle save/unsave toggle
  function handleSave() {
    const isNowSaved = toggleSaveJob(user.id, job.id);
    setMessage(isNowSaved ? "Job saved successfully!" : "Job removed from saved.");
  }

  return (
    <div className="container">
      {/* Back button */}
      <button
        className="btn btn-secondary btn-sm"
        onClick={() => navigate(-1)}
        style={{ marginBottom: "16px" }}
      >
        Back
      </button>

      {/* Success/info message */}
      {message && (
        <div className="alert alert-success">{message}</div>
      )}

      {/* Job detail card */}
      <div className="card">
        <div className="job-detail-header">
          <div>
            <div className="job-detail-title">{job.title}</div>
            <div className="job-detail-company">{job.company}</div>
          </div>
          <div className="flex gap-8">
            {alreadyApplied ? (
              <button className="btn btn-secondary" disabled>
                <FiCheck /> Already Applied
              </button>
            ) : (
              <button className="btn btn-primary" onClick={() => setShowApplyModal(true)}>
                Apply Now
              </button>
            )}
            <button
              className={`btn ${saved ? "btn-primary" : "btn-outline"}`}
              onClick={handleSave}
            >
              <FiBookmark /> {saved ? "Saved" : "Save Job"}
            </button>
          </div>
        </div>

        {/* Job meta info */}
        <div className="job-detail-meta">
          <span><FiMapPin /> {job.location}</span>
          <span><FiDollarSign /> {job.salary}</span>
          <span><FiClock /> {job.type}</span>
          <span>Posted: {formatDate(job.postedDate)}</span>
        </div>

        {/* Description */}
        <div className="job-detail-section">
          <h3>Job Description</h3>
          <p>{job.description}</p>
        </div>

        {/* Skills required */}
        <div className="job-detail-section">
          <h3>Required Skills</h3>
          <div className="skills-list">
            {job.skills.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Apply Modal - Popup form for cover letter */}
      {showApplyModal && (
        <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Apply for {job.title}</h2>
            <p style={{ fontSize: "14px", color: "#666", marginBottom: "12px" }}>
              at {job.company}, {job.location}
            </p>

            <div className="form-group">
              <label>Cover Letter</label>
              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Write a brief cover letter explaining why you are a good fit for this role..."
                rows={5}
              />
            </div>

            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setShowApplyModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleApply}>
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobDetails;
