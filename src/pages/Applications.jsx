// Applications - Shows all jobs the user has applied to
// Displays status and allows withdrawing applications

import { useState } from "react";
import { getCurrentUser, getApplicationsByUser, getJobs, withdrawApplication } from "../data/data";
import { formatDate, getStatusBadgeClass } from "../utils/helpers";

function Applications() {
  const user = getCurrentUser();
  if (!user) return null;

  // Use state to allow re-render after withdrawing an application
  const [, setRefresh] = useState(0);

  const myApplications = getApplicationsByUser(user.id);
  const allJobs = getJobs();

  // Withdraw an application
  function handleWithdraw(appId) {
    if (window.confirm("Are you sure you want to withdraw this application?")) {
      withdrawApplication(appId);
      setRefresh((prev) => prev + 1); // Force re-render
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>My Applications</h1>
        <p>Track the status of your job applications</p>
      </div>

      {myApplications.length === 0 ? (
        <div className="empty-state">
          <p>You have not applied to any jobs yet.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Applied On</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {myApplications.map((app) => {
                const job = allJobs.find((j) => j.id === app.jobId);
                return (
                  <tr key={app.id}>
                    <td>{job ? job.title : "Job removed"}</td>
                    <td>{job ? job.company : "-"}</td>
                    <td>{formatDate(app.appliedDate)}</td>
                    <td>
                      <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleWithdraw(app.id)}
                      >
                        Withdraw
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Applications;
