// ========================================
// CareerBridge - Utility Functions
// ========================================

// Format date to readable format: "01 Jan 2025"
function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  const options = { day: "2-digit", month: "short", year: "numeric" };
  return date.toLocaleDateString("en-IN", options);
}

// Get badge class based on application/job status
function getStatusBadgeClass(status) {
  const map = {
    Applied: "badge-applied",
    Shortlisted: "badge-shortlisted",
    Rejected: "badge-rejected",
    Selected: "badge-selected",
    Active: "badge-active",
    Closed: "badge-closed"
  };
  return map[status] || "badge-applied";
}

export { formatDate, getStatusBadgeClass };
