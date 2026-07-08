// AddJob - Form for posting a new job
// Used by recruiters to create job listings

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addJob } from "../data/data";

function AddJob() {
  const navigate = useNavigate();

  // Form fields
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("");
  const [error, setError] = useState("");

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Simple validation - all fields required
    if (!title || !company || !location || !jobType || !salary || !description) {
      setError("Please fill in all fields");
      return;
    }

    // Create job object
    const newJob = {
      title,
      company,
      location,
      type: jobType,
      salary,
      description,
      // Split comma-separated skills into array
      skills: skills
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s !== "")
    };

    // Save to localStorage and go back to dashboard
    addJob(newJob);
    navigate("/recruiter-dashboard");
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Post New Job</h1>
        <p>Fill in the details to create a new job listing</p>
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
              Post Job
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

export default AddJob;
