// EditJob - Form for editing an existing job post
// Pre-filled with current job data so recruiter can modify fields

import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getJobById, updateJob } from "../data/data";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the job being edited
  const job = getJobById(id);

  // Form state - pre-filled with existing job data
  const [title, setTitle] = useState(job ? job.title : "");
  const [company, setCompany] = useState(job ? job.company : "");
  const [location, setLocation] = useState(job ? job.location : "");
  const [jobType, setJobType] = useState(job ? job.type : "");
  const [salary, setSalary] = useState(job ? job.salary : "");
  const [description, setDescription] = useState(job ? job.description : "");
  const [skills, setSkills] = useState(job ? job.skills.join(", ") : "");
  const [error, setError] = useState("");

  // If job not found, show message
  if (!job) {
    return (
      <div className="container">
        <div className="empty-state">
          <p>Job not found.</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/recruiter-dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Handle form submission - update existing job
  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!title || !company || !location || !jobType || !salary || !description) {
      setError("Please fill in all fields");
      return;
    }

    // Update job data
    const updatedData = {
      title,
      company,
      location,
      type: jobType,
      salary,
      description,
      skills: skills
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s !== "")
    };

    // Save changes and go back to dashboard
    updateJob(id, updatedData);
    navigate("/recruiter-dashboard");
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Edit Job</h1>
        <p>Update the job details below</p>
      </div>

      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Job Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Software Engineer"
            />
          </div>

          <div className="form-group">
            <label>Company</label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. TCS, Infosys"
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Pune, Bangalore"
            />
          </div>

          <div className="form-group">
            <label>Job Type</label>
            <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
              <option value="">Select Type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div className="form-group">
            <label>Salary</label>
            <input
              type="text"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              placeholder="e.g. 3.5 - 5 LPA"
            />
          </div>

          <div className="form-group">
            <label>Required Skills (comma separated)</label>
            <input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="e.g. Java, Spring Boot, SQL"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a brief job description..."
              rows={4}
            />
          </div>

          <div className="flex gap-8">
            <button type="submit" className="btn btn-primary">
              Update Job
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/recruiter-dashboard")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditJob;
