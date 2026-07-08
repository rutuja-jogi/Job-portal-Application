// Find Jobs - Search and filter available job listings
// Users can search by title/company/location and filter by job type

import { useState } from "react";
import { getJobs } from "../data/data";
import JobCard from "../components/JobCard";

function FindJobs() {
  const allJobs = getJobs();

  // Search and filter state
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  // Get unique locations from jobs for dropdown
  const locations = [...new Set(allJobs.map((j) => j.location))].sort();

  // Filter jobs based on search text, type, and location
  const filteredJobs = allJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));

    const matchesType = typeFilter ? job.type === typeFilter : true;
    const matchesLocation = locationFilter ? job.location === locationFilter : true;

    return job.status === "Active" && matchesSearch && matchesType && matchesLocation;
  });

  return (
    <div className="container">
      <div className="page-header">
        <h1>Find Jobs</h1>
        <p>Search and apply for jobs that match your skills</p>
      </div>

      {/* Search bar and filters */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by title, company, skill, or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>
        <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
          <option value="">All Locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      {/* Results count */}
      <p className="results-info">
        Showing {filteredJobs.length} of {allJobs.filter((j) => j.status === "Active").length} jobs
      </p>

      {/* Job listings */}
      {filteredJobs.length === 0 ? (
        <div className="empty-state">
          <p>No jobs found matching your search.</p>
          <p>Try changing your keywords or filters.</p>
        </div>
      ) : (
        filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
      )}
    </div>
  );
}

export default FindJobs;
