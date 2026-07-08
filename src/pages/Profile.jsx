// Profile - View and edit user profile
// Works for both Job Seeker and Recruiter roles

import { useState } from "react";
import { getCurrentUser, updateUser } from "../data/data";

function Profile() {
  const user = getCurrentUser();
  if (!user) return null;

  // Toggle between view and edit mode
  const [editing, setEditing] = useState(false);
  const [success, setSuccess] = useState("");

  // Form fields for editing
  const [name, setName] = useState(user.name || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [location, setLocation] = useState(user.location || "");
  const [skills, setSkills] = useState(
    Array.isArray(user.skills) ? user.skills.join(", ") : ""
  );
  const [education, setEducation] = useState(user.education || "");
  const [experience, setExperience] = useState(user.experience || "");
  const [bio, setBio] = useState(user.bio || "");

  // Handle saving profile changes
  function handleSave(e) {
    e.preventDefault();

    const updatedData = {
      ...user,
      name,
      phone,
      location,
      skills: skills
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s !== ""),
      education,
      experience,
      bio
    };

    // Update in localStorage
    const result = updateUser(updatedData);
    if (result) {
      setSuccess("Profile updated successfully!");
      setEditing(false);
      // Clear message after 3 seconds
      setTimeout(() => setSuccess(""), 3000);
    }
  }

  return (
    <div className="container">
      <div className="page-header flex-between">
        <div>
          <h1>My Profile</h1>
          <p>View and update your personal information</p>
        </div>
        {!editing && (
          <button className="btn btn-primary btn-sm" onClick={() => setEditing(true)}>
            Edit Profile
          </button>
        )}
      </div>

      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        {!editing ? (
          /* ---- View Mode ---- */
          <div className="profile-info">
            <div className="profile-field">
              <label>Full Name</label>
              <p>{user.name || "Not set"}</p>
            </div>

            <div className="profile-field">
              <label>Email</label>
              <p>{user.email}</p>
            </div>

            <div className="profile-field">
              <label>Phone</label>
              <p>{user.phone || "Not set"}</p>
            </div>

            <div className="profile-field">
              <label>Location</label>
              <p>{user.location || "Not set"}</p>
            </div>

            <div className="profile-field full-width">
              <label>Skills</label>
              <div className="skills-list">
                {user.skills && user.skills.length > 0
                  ? user.skills.map((skill, i) => (
                      <span key={i} className="skill-tag">{skill}</span>
                    ))
                  : <p style={{ color: "#999" }}>No skills added</p>
                }
              </div>
            </div>

            <div className="profile-field">
              <label>Education</label>
              <p>{user.education || "Not set"}</p>
            </div>

            <div className="profile-field">
              <label>Experience</label>
              <p>{user.experience || "Not set"}</p>
            </div>

            <div className="profile-field full-width">
              <label>About</label>
              <p>{user.bio || "Not set"}</p>
            </div>
          </div>
        ) : (
          /* ---- Edit Mode ---- */
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Skills (comma separated)</label>
              <input type="text" value={skills} onChange={(e) => setSkills(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Education</label>
              <input type="text" value={education} onChange={(e) => setEducation(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Experience</label>
              <input type="text" value={experience} onChange={(e) => setExperience(e.target.value)} />
            </div>

            <div className="form-group">
              <label>About</label>
              <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} />
            </div>

            <div className="flex gap-8">
              <button type="submit" className="btn btn-primary">Save Changes</button>
              <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Profile;
