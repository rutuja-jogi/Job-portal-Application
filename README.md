# CareerBridge - Job Portal Application

A simple and clean job portal built with React for placement interview preparation.

## Tech Stack

- React 18
- React Router v6
- React Icons
- Plain CSS
- LocalStorage for data persistence

## How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Job Seeker | seeker@demo.com | demo123 |
| Recruiter | recruiter@demo.com | demo123 |

## Project Structure

```
src/
  components/
    Navbar.jsx         - Top navigation bar (role-based links)
    ProtectedRoute.jsx - Route guard for authentication
    JobCard.jsx        - Reusable job listing card
  pages/
    Login.jsx              - Login page
    Register.jsx           - Registration page
    Dashboard.jsx          - Job seeker dashboard (stats, recent applications)
    FindJobs.jsx           - Search and filter jobs
    JobDetails.jsx         - View job details, apply, save
    SavedJobs.jsx          - View bookmarked jobs
    Applications.jsx       - Track application status
    RecruiterDashboard.jsx - Manage posted jobs (CRUD)
    AddJob.jsx             - Post a new job
    EditJob.jsx            - Edit existing job
    Profile.jsx            - View and edit profile
  data/
    data.js            - Mock data and localStorage helper functions
  utils/
    helpers.js         - Utility functions (formatDate, getStatusBadgeClass)
  App.jsx              - Route definitions
  App.css              - All styles
  main.jsx             - Entry point
```

## Features

- Role-based authentication (Job Seeker / Recruiter)
- CRUD operations on jobs (Recruiter)
- Apply to jobs with cover letter (Seeker)
- Save/bookmark jobs (Seeker)
- Search and filter jobs
- Profile management
- Data persists in localStorage

## Companies Used

TCS, Infosys, Capgemini, Wipro, Cognizant, Deloitte, IBM, Accenture

## Cities Used

Pune, Bangalore, Hyderabad, Chennai, Mumbai, Noida
