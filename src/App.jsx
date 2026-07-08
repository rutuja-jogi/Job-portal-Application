// App.jsx - Main routing configuration for CareerBridge
// Defines all routes and wraps protected pages with authentication check

import { Routes, Route, Navigate } from "react-router-dom";
import { initData } from "./data/data";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Page imports
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import FindJobs from "./pages/FindJobs";
import JobDetails from "./pages/JobDetails";
import SavedJobs from "./pages/SavedJobs";
import Applications from "./pages/Applications";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import AddJob from "./pages/AddJob";
import EditJob from "./pages/EditJob";
import Profile from "./pages/Profile";

// Initialize localStorage data on first load
initData();

function App() {
  return (
    <>
      {/* Navbar shown on all pages (hidden when not logged in) */}
      <Navbar />

      <Routes>
        {/* Public routes - anyone can access */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Job Seeker routes - only logged-in seekers can access */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="seeker">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/find-jobs"
          element={
            <ProtectedRoute role="seeker">
              <FindJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs/:id"
          element={
            <ProtectedRoute role="seeker">
              <JobDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/saved-jobs"
          element={
            <ProtectedRoute role="seeker">
              <SavedJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/applications"
          element={
            <ProtectedRoute role="seeker">
              <Applications />
            </ProtectedRoute>
          }
        />

        {/* Recruiter routes - only logged-in recruiters can access */}
        <Route
          path="/recruiter-dashboard"
          element={
            <ProtectedRoute role="recruiter">
              <RecruiterDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-job"
          element={
            <ProtectedRoute role="recruiter">
              <AddJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-job/:id"
          element={
            <ProtectedRoute role="recruiter">
              <EditJob />
            </ProtectedRoute>
          }
        />

        {/* Shared route - both roles can access profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Default redirect - go to login if no route matches */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
