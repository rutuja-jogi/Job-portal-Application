// JobCard - Displays a single job listing in a card format
// Shows company icon (first letter), title, meta info, and skill tags

import { useNavigate } from "react-router-dom";
import { FiMapPin, FiDollarSign, FiClock, FiCalendar } from "react-icons/fi";
import { formatDate } from "../utils/helpers";

// Get company color class for the icon
function getCompanyClass(company) {
  const name = company.toLowerCase().replace(/\s/g, "");
  const map = {
    tcs: "company-tcs",
    infosys: "company-infosys",
    capgemini: "company-capgemini",
    wipro: "company-wipro",
    cognizant: "company-cognizant",
    deloitte: "company-deloitte",
    ibm: "company-ibm",
    accenture: "company-accenture"
  };
  return map[name] || "company-tcs";
}

function JobCard({ job }) {
  const navigate = useNavigate();

  return (
    <div className="job-card" onClick={() => navigate(`/jobs/${job.id}`)}>
      <div className="job-card-top">
        {/* Company icon circle with first letter */}
        <div className={`job-card-icon ${getCompanyClass(job.company)}`}>
          {job.company.charAt(0)}
        </div>

        <div style={{ flex: 1 }}>
          <div className="job-card-title">{job.title}</div>
          <div className="job-card-company">{job.company}</div>

          <div className="job-card-meta">
            <span><FiMapPin /> {job.location}</span>
            <span><FiDollarSign /> {job.salary}</span>
            <span><FiClock /> {job.type}</span>
            <span><FiCalendar /> {formatDate(job.postedDate)}</span>
          </div>

          {/* Skill tags */}
          {job.skills && job.skills.length > 0 && (
            <div className="skills-list" style={{ marginTop: "10px" }}>
              {job.skills.slice(0, 4).map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
              {job.skills.length > 4 && (
                <span className="skill-tag" style={{ backgroundColor: "#f3f4f6", color: "#666", borderColor: "#e5e7eb" }}>
                  +{job.skills.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobCard;
