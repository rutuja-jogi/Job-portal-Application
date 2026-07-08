// ========================================
// CareerBridge - Data Layer
// All mock data and localStorage helper functions
// ========================================

// ---- Default Users ----
// These are the demo accounts for login
const defaultUsers = [
  {
    id: 1,
    name: "Rutuja Jogi",
    email: "seeker@demo.com",
    password: "demo123",
    role: "seeker",
    phone: "9876543210",
    location: "Pune",
    skills: ["Java", "SQL", "HTML", "CSS", "React"],
    education: "B.E. Computer Engineering, P.R. Pote Patil College of Engineering and Management, Amravati (2026)",
    experience: "Fresher",
    bio: "Enthusiastic fresher looking for software development roles. Currently pursuing B.E. in Computer Engineering with strong fundamentals in Java, SQL, and web development."
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "recruiter@demo.com",
    password: "demo123",
    role: "recruiter",
    phone: "9876543211",
    location: "Mumbai",
    company: "TCS"
  }
];

// ---- Default Jobs ----
// Realistic job listings from Indian IT companies
const defaultJobs = [
  {
    id: 1, title: "Software Engineer", company: "TCS", location: "Pune",
    type: "Full-time", salary: "3.5 - 5 LPA",
    description: "We are looking for a software engineer to join our development team. You will work on building enterprise applications for banking and finance clients. Responsibilities include writing clean code, participating in code reviews, and collaborating with cross-functional teams.",
    skills: ["Java", "Spring Boot", "SQL", "REST APIs"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-01"
  },
  {
    id: 2, title: "React Developer", company: "Infosys", location: "Bangalore",
    type: "Full-time", salary: "4 - 6 LPA",
    description: "Looking for a frontend developer with experience in React.js to build modern web applications for our banking clients. You will be responsible for developing reusable components and integrating with backend APIs.",
    skills: ["React", "JavaScript", "HTML", "CSS", "REST APIs"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-05"
  },
  {
    id: 3, title: "Data Analyst", company: "Capgemini", location: "Mumbai",
    type: "Full-time", salary: "4 - 5.5 LPA",
    description: "Join our analytics team to work on data-driven insights for Fortune 500 clients. You will create dashboards, write complex SQL queries, and present findings to stakeholders.",
    skills: ["SQL", "Python", "Excel", "Power BI"],
    recruiterId: 2, status: "Active", postedDate: "2025-11-20"
  },
  {
    id: 4, title: "Python Developer", company: "Wipro", location: "Hyderabad",
    type: "Full-time", salary: "3.5 - 5 LPA",
    description: "We need a Python developer to work on automation scripts and backend services for our cloud platform team. Experience with Django or Flask is a plus.",
    skills: ["Python", "Django", "PostgreSQL", "Linux"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-10"
  },
  {
    id: 5, title: "Full Stack Developer", company: "Cognizant", location: "Chennai",
    type: "Full-time", salary: "5 - 8 LPA",
    description: "Looking for a full stack developer to work on our digital transformation projects. You will handle both frontend (React) and backend (Node.js) development.",
    skills: ["React", "Node.js", "MongoDB", "Express.js"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-08"
  },
  {
    id: 6, title: "DevOps Engineer", company: "Deloitte", location: "Bangalore",
    type: "Full-time", salary: "5 - 7 LPA",
    description: "Join our infrastructure team to manage CI/CD pipelines, cloud deployments, and container orchestration for enterprise projects.",
    skills: ["Docker", "Kubernetes", "AWS", "Jenkins", "Linux"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-12"
  },
  {
    id: 7, title: "Java Developer", company: "IBM", location: "Pune",
    type: "Full-time", salary: "4.5 - 6.5 LPA",
    description: "Build and maintain microservices for our enterprise cloud platform. You will work with Spring Boot, RESTful APIs, and MySQL in an agile environment.",
    skills: ["Java", "Spring Boot", "Microservices", "MySQL"],
    recruiterId: 2, status: "Active", postedDate: "2025-11-25"
  },
  {
    id: 8, title: "QA Engineer", company: "Accenture", location: "Noida",
    type: "Full-time", salary: "3 - 4.5 LPA",
    description: "Write test cases, perform manual and automated testing for web applications. You will work closely with developers to ensure quality across all releases.",
    skills: ["Manual Testing", "Selenium", "Java", "JIRA"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-15"
  },
  {
    id: 9, title: "Web Development Intern", company: "TCS", location: "Mumbai",
    type: "Internship", salary: "15,000 - 20,000 per month",
    description: "3-month internship in web development. Learn React, Node.js and work on real client projects under senior developers. Certificate and PPO on good performance.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-18"
  },
  {
    id: 10, title: "SQL Developer", company: "Infosys", location: "Pune",
    type: "Full-time", salary: "3.5 - 5 LPA",
    description: "Design schemas, write optimized queries and maintain databases for our banking projects. Good understanding of normalization and indexing required.",
    skills: ["SQL", "PL/SQL", "Oracle", "Data Modeling"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-02"
  },
  {
    id: 11, title: "Cloud Engineer", company: "Cognizant", location: "Hyderabad",
    type: "Full-time", salary: "5 - 7.5 LPA",
    description: "Design and manage cloud infrastructure on AWS and Azure for enterprise clients. You will work on infrastructure as code and monitoring solutions.",
    skills: ["AWS", "Azure", "Terraform", "Linux"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-20"
  },
  {
    id: 12, title: "Business Analyst Intern", company: "Deloitte", location: "Mumbai",
    type: "Internship", salary: "25,000 - 30,000 per month",
    description: "Gather requirements, create documentation and coordinate between clients and development teams. 6-month internship with conversion opportunity.",
    skills: ["Requirement Gathering", "Documentation", "SQL", "Communication"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-14"
  },
  {
    id: 13, title: "Frontend Developer", company: "Wipro", location: "Pune",
    type: "Full-time", salary: "4 - 6 LPA",
    description: "Build responsive and accessible web interfaces using modern JavaScript frameworks. You will convert Figma designs into pixel-perfect code.",
    skills: ["React", "JavaScript", "CSS", "Figma"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-22"
  },
  {
    id: 14, title: "Backend Developer", company: "Accenture", location: "Bangalore",
    type: "Full-time", salary: "4.5 - 7 LPA",
    description: "Develop scalable REST APIs and microservices using Node.js. You will work on database design, API security, and performance optimization.",
    skills: ["Node.js", "Express.js", "MongoDB", "Redis"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-19"
  },
  {
    id: 15, title: "Data Science Intern", company: "Capgemini", location: "Bangalore",
    type: "Internship", salary: "20,000 - 25,000 per month",
    description: "Work with our data science team on machine learning models and data pipelines. Learn Python, Pandas, and Scikit-learn on real datasets.",
    skills: ["Python", "Pandas", "Machine Learning", "SQL"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-21"
  },
  {
    id: 16, title: "Android Developer", company: "IBM", location: "Hyderabad",
    type: "Full-time", salary: "4 - 6.5 LPA",
    description: "Develop and maintain Android applications using Kotlin and Java. You will work on our enterprise mobile solutions used by 50+ clients.",
    skills: ["Kotlin", "Java", "Android SDK", "Firebase"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-11"
  },
  {
    id: 17, title: "Technical Support Engineer", company: "TCS", location: "Chennai",
    type: "Full-time", salary: "3 - 4 LPA",
    description: "Provide L2/L3 technical support for enterprise applications. Troubleshoot issues, manage tickets, and coordinate with development teams for fixes.",
    skills: ["Linux", "SQL", "Networking", "Troubleshooting"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-16"
  },
  {
    id: 18, title: "Angular Developer", company: "Infosys", location: "Noida",
    type: "Full-time", salary: "4 - 5.5 LPA",
    description: "Build enterprise web applications using Angular framework. You will develop reusable components and integrate with .NET backend services.",
    skills: ["Angular", "TypeScript", "HTML", "CSS"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-23"
  },
  {
    id: 19, title: "Cyber Security Analyst", company: "Deloitte", location: "Mumbai",
    type: "Full-time", salary: "5 - 8 LPA",
    description: "Monitor security threats, perform vulnerability assessments, and implement security measures for client infrastructure. SOC experience preferred.",
    skills: ["Network Security", "SIEM", "Penetration Testing", "Linux"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-17"
  },
  {
    id: 20, title: "React Native Developer", company: "Wipro", location: "Pune",
    type: "Part-time", salary: "30,000 - 40,000 per month",
    description: "Develop cross-platform mobile apps using React Native. Part-time role, 4 hours daily. Work from office in Pune.",
    skills: ["React Native", "JavaScript", "Redux", "Mobile UI"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-24"
  },
  {
    id: 21, title: "UI/UX Design Intern", company: "Cognizant", location: "Bangalore",
    type: "Internship", salary: "18,000 - 22,000 per month",
    description: "Design user interfaces and user experiences for web and mobile applications. Create wireframes, prototypes, and user flows using Figma.",
    skills: ["Figma", "Wireframing", "Prototyping", "User Research"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-25"
  },
  {
    id: 22, title: "System Administrator", company: "IBM", location: "Noida",
    type: "Full-time", salary: "4 - 5.5 LPA",
    description: "Manage Linux and Windows servers, handle user accounts, monitor system performance, and ensure 99.9% uptime for production environments.",
    skills: ["Linux", "Windows Server", "Networking", "Shell Scripting"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-13"
  },
  {
    id: 23, title: "SAP ABAP Consultant", company: "Capgemini", location: "Pune",
    type: "Full-time", salary: "5 - 8 LPA",
    description: "Develop and customize SAP modules using ABAP programming. Work on reports, forms, and interfaces for SAP ECC and S/4HANA projects.",
    skills: ["SAP ABAP", "SAP ECC", "S/4HANA", "ABAP OOPS"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-09"
  },
  {
    id: 24, title: "Content Writer (Tech)", company: "Accenture", location: "Hyderabad",
    type: "Part-time", salary: "20,000 - 30,000 per month",
    description: "Write technical documentation, API guides, and blog posts for our developer portal. Remote-friendly, flexible hours.",
    skills: ["Technical Writing", "Documentation", "Markdown", "API Documentation"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-26"
  },
  {
    id: 25, title: "Machine Learning Engineer", company: "TCS", location: "Bangalore",
    type: "Full-time", salary: "6 - 10 LPA",
    description: "Build and deploy ML models for production systems. Work with NLP, computer vision, and recommendation systems using TensorFlow and PyTorch.",
    skills: ["Python", "TensorFlow", "NLP", "Deep Learning"],
    recruiterId: 2, status: "Active", postedDate: "2025-12-27"
  }
];

// ---- Default Applications ----
const defaultApplications = [
  {
    id: 1, jobId: 1, userId: 1,
    coverLetter: "I am very interested in this role and believe my skills in Java and SQL make me a good fit for TCS.",
    appliedDate: "2025-12-03", status: "Shortlisted"
  },
  {
    id: 2, jobId: 2, userId: 1,
    coverLetter: "I have good knowledge of React and would love to contribute to your banking projects at Infosys.",
    appliedDate: "2025-12-07", status: "Applied"
  },
  {
    id: 3, jobId: 7, userId: 1,
    coverLetter: "I have worked on Java projects during my college and am eager to learn microservices at IBM.",
    appliedDate: "2025-12-06", status: "Selected"
  },
  {
    id: 4, jobId: 13, userId: 1,
    coverLetter: "I have experience building responsive UIs with React and would be a great fit for Wipro's frontend team.",
    appliedDate: "2025-12-23", status: "Applied"
  },
  {
    id: 5, jobId: 21, userId: 1,
    coverLetter: "I am passionate about UI/UX design and have experience with Figma. Would love to intern at Cognizant.",
    appliedDate: "2025-12-26", status: "Rejected"
  }
];

// ---- Default Saved Jobs ----
const defaultSavedJobs = [
  { userId: 1, jobId: 5 },
  { userId: 1, jobId: 6 },
  { userId: 1, jobId: 11 },
  { userId: 1, jobId: 14 },
  { userId: 1, jobId: 25 }
];


// ========================================
// localStorage Helper Functions
// ========================================

// Version number - increase this when you update default data
// This ensures old cached data gets replaced with fresh data
const DATA_VERSION = "5";

// Initialize data - ALWAYS resets to fresh defaults
// This ensures users always see the latest mock data
function initData() {
  // Always reset jobs, applications, and saved jobs to defaults
  localStorage.setItem("users", JSON.stringify(defaultUsers));
  localStorage.setItem("jobs", JSON.stringify(defaultJobs));
  localStorage.setItem("applications", JSON.stringify(defaultApplications));
  localStorage.setItem("savedJobs", JSON.stringify(defaultSavedJobs));
  localStorage.setItem("dataVersion", DATA_VERSION);
}

// ---- User Functions ----

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function getCurrentUser() {
  const user = localStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null;
}

function loginUser(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    // Store logged-in user (without password)
    const { password: _, ...userWithoutPassword } = user;
    localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword));
    return { success: true, user: userWithoutPassword };
  }
  return { success: false, error: "Invalid email or password" };
}

function logoutUser() {
  localStorage.removeItem("currentUser");
}

function registerUser(name, email, password, role) {
  const users = getUsers();

  // Check if email already exists
  if (users.find(u => u.email === email)) {
    return { success: false, error: "Email already registered" };
  }

  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    name,
    email,
    password,
    role,
    phone: "",
    location: "",
    skills: [],
    education: "",
    experience: "",
    bio: "",
    company: role === "recruiter" ? "" : undefined
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  // Auto login after register
  const { password: _, ...userWithoutPassword } = newUser;
  localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword));
  return { success: true, user: userWithoutPassword };
}

function updateUser(updatedUser) {
  const users = getUsers();
  const index = users.findIndex(u => u.id === updatedUser.id);
  if (index !== -1) {
    users[index] = { ...users[index], ...updatedUser };
    localStorage.setItem("users", JSON.stringify(users));

    // Update current user in localStorage too
    const { password: _, ...userWithoutPassword } = users[index];
    localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword));
    return true;
  }
  return false;
}

// ---- Job Functions ----

function getJobs() {
  return JSON.parse(localStorage.getItem("jobs")) || [];
}

function getJobById(id) {
  const jobs = getJobs();
  return jobs.find(j => j.id === Number(id));
}

function addJob(job) {
  const jobs = getJobs();
  const currentUser = getCurrentUser();

  const newJob = {
    ...job,
    id: jobs.length > 0 ? Math.max(...jobs.map(j => j.id)) + 1 : 1,
    recruiterId: currentUser.id,
    status: "Active",
    postedDate: new Date().toISOString().split("T")[0]
  };

  jobs.push(newJob);
  localStorage.setItem("jobs", JSON.stringify(jobs));
  return newJob;
}

function updateJob(id, updatedData) {
  const jobs = getJobs();
  const index = jobs.findIndex(j => j.id === Number(id));
  if (index !== -1) {
    jobs[index] = { ...jobs[index], ...updatedData };
    localStorage.setItem("jobs", JSON.stringify(jobs));
    return jobs[index];
  }
  return null;
}

function deleteJob(id) {
  const jobs = getJobs();
  const filtered = jobs.filter(j => j.id !== Number(id));
  localStorage.setItem("jobs", JSON.stringify(filtered));

  // Also remove applications for this job
  const apps = getApplications().filter(a => a.jobId !== Number(id));
  localStorage.setItem("applications", JSON.stringify(apps));
}

function getJobsByRecruiter(recruiterId) {
  return getJobs().filter(j => j.recruiterId === recruiterId);
}

// ---- Application Functions ----

function getApplications() {
  return JSON.parse(localStorage.getItem("applications")) || [];
}

function getApplicationsByUser(userId) {
  return getApplications().filter(a => a.userId === userId);
}

function getApplicationsByJob(jobId) {
  return getApplications().filter(a => a.jobId === Number(jobId));
}

function hasApplied(userId, jobId) {
  const apps = getApplications();
  return apps.some(a => a.userId === userId && a.jobId === Number(jobId));
}

function addApplication(userId, jobId, coverLetter) {
  const applications = getApplications();

  const newApp = {
    id: applications.length > 0 ? Math.max(...applications.map(a => a.id)) + 1 : 1,
    jobId: Number(jobId),
    userId,
    coverLetter,
    appliedDate: new Date().toISOString().split("T")[0],
    status: "Applied"
  };

  applications.push(newApp);
  localStorage.setItem("applications", JSON.stringify(applications));
  return newApp;
}

function withdrawApplication(appId) {
  const apps = getApplications().filter(a => a.id !== appId);
  localStorage.setItem("applications", JSON.stringify(apps));
}

// ---- Saved Jobs Functions ----

function getSavedJobs() {
  return JSON.parse(localStorage.getItem("savedJobs")) || [];
}

function getUserSavedJobs(userId) {
  return getSavedJobs().filter(s => s.userId === userId);
}

function isJobSaved(userId, jobId) {
  const saved = getSavedJobs();
  return saved.some(s => s.userId === userId && s.jobId === Number(jobId));
}

function toggleSaveJob(userId, jobId) {
  const saved = getSavedJobs();
  const index = saved.findIndex(s => s.userId === userId && s.jobId === Number(jobId));

  if (index !== -1) {
    // Remove from saved
    saved.splice(index, 1);
  } else {
    // Add to saved
    saved.push({ userId, jobId: Number(jobId) });
  }

  localStorage.setItem("savedJobs", JSON.stringify(saved));
  return index === -1; // returns true if saved, false if removed
}


// ---- Export everything ----
export {
  initData,
  getUsers,
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  updateUser,
  getJobs,
  getJobById,
  addJob,
  updateJob,
  deleteJob,
  getJobsByRecruiter,
  getApplications,
  getApplicationsByUser,
  getApplicationsByJob,
  hasApplied,
  addApplication,
  withdrawApplication,
  getSavedJobs,
  getUserSavedJobs,
  isJobSaved,
  toggleSaveJob
};
