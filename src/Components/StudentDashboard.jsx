import React, { useState, useEffect } from "react";
import axios from "axios";
import "./StudentDashboard.css";

const Dashboard = () => {
  // 🧩 Basic project data state
  const [projectData, setProjectData] = useState({
    projectName: "",
    teamSize: 0,
    teamMembers: [],
    progress: 0,
    updates: [],
  });

  const [submitted, setSubmitted] = useState(false);
  const [newUpdate, setNewUpdate] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ Get studentId from localStorage (set after login)
  const studentId = localStorage.getItem("studentId");

  // 🧩 Fetch existing project from backend
  useEffect(() => {
    const fetchProject = async () => {
      if (!studentId) {
        console.log("No student ID found in localStorage.");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`http://localhost:5001/api/projects/${studentId}`);
        if (res.data) {
          setProjectData(res.data);
          setSubmitted(true);
        }
      } catch (err) {
        console.log("No existing project found. Showing form...");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [studentId]);

  // 🧩 Handle change in team size
  const handleTeamSizeChange = (e) => {
    const size = parseInt(e.target.value);
    setProjectData({
      ...projectData,
      teamSize: size,
      teamMembers: Array.from({ length: size }, () => ({
        name: "",
        rollNo: "",
        department: "",
      })),
    });
  };

  // 🧩 Handle team member input
  const handleMemberChange = (index, field, value) => {
    const updatedMembers = [...projectData.teamMembers];
    updatedMembers[index][field] = value;
    setProjectData({ ...projectData, teamMembers: updatedMembers });
  };

  // 🧩 Save new project to backend
  const handleSubmitTeam = async () => {
    const { projectName, teamMembers, teamSize } = projectData;

    if (!projectName.trim() || teamSize === 0) {
      alert("Please enter project name and team size.");
      return;
    }

    if (teamMembers.some((m) => !m.name || !m.rollNo || !m.department)) {
      alert("Please fill all member details.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5001/api/projects", {
        ...projectData,
        studentId, // ✅ attach the logged-in student’s ID
      });

      setProjectData(res.data);
      setSubmitted(true);
      alert("Project saved successfully!");
    } catch (err) {
      console.error("Error submitting project:", err);
      alert("Failed to save project.");
    }
  };

  // 🧩 Add weekly progress update
  const handleAddUpdate = async () => {
    if (newUpdate.trim() === "") return;

    const date = new Date().toLocaleDateString();
    const updatedProject = {
      ...projectData,
      updates: [{ date, text: newUpdate, feedback: "" }, ...projectData.updates],
      progress: projectData.progress < 100 ? projectData.progress + 10 : 100,
    };

    try {
      const res = await axios.put(
        `http://localhost:5001/api/projects/${studentId}`,
        updatedProject
      );

      setProjectData(res.data);
      setNewUpdate("");
    } catch (err) {
      console.error("Error updating project:", err);
      alert("Failed to update project.");
    }
  };

  // 🧩 While loading data
  if (loading) return <p>Loading dashboard...</p>;

  // 🧩 Main UI
  return (
    <div className="dashboard">
      <h2>Team Workflow Management</h2>

      {!submitted ? (
        <div className="team-section">
          <h3>Step 1: Enter Project & Team Details</h3>

          <label>Project Name:</label>
          <input
            type="text"
            placeholder="Enter your project name"
            value={projectData.projectName}
            onChange={(e) =>
              setProjectData({ ...projectData, projectName: e.target.value })
            }
          />

          <label>Select Team Size:</label>
          <select
            onChange={handleTeamSizeChange}
            value={projectData.teamSize || ""}
          >
            <option value="">Select</option>
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>

          {/* Team Members Section */}
          {projectData.teamSize > 0 && (
            <div className="team-form">
              {projectData.teamMembers.map((member, i) => (
                <div className="member-box" key={i}>
                  <h4>Member {i + 1}</h4>
                  <input
                    type="text"
                    placeholder="Name"
                    value={member.name}
                    onChange={(e) =>
                      handleMemberChange(i, "name", e.target.value)
                    }
                  />
                  <input
                    type="text"
                    placeholder="Roll No"
                    value={member.rollNo}
                    onChange={(e) =>
                      handleMemberChange(i, "rollNo", e.target.value)
                    }
                  />
                  <input
                    type="text"
                    placeholder="Department"
                    value={member.department}
                    onChange={(e) =>
                      handleMemberChange(i, "department", e.target.value)
                    }
                  />
                </div>
              ))}
              <button className="btn" onClick={handleSubmitTeam}>
                Save Project & Team
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="update-section">
          <h3>
            Step 2: Weekly Updates —{" "}
            <span className="proj">{projectData.projectName}</span>
          </h3>

          <div className="update-input">
            <input
              type="text"
              placeholder="Enter this week's update..."
              value={newUpdate}
              onChange={(e) => setNewUpdate(e.target.value)}
            />
            <button className="btn" onClick={handleAddUpdate}>
              Add Update
            </button>
          </div>

          {/* Show previous updates */}
          <div className="update-list">
            {projectData.updates.length === 0 ? (
              <p>No updates yet.</p>
            ) : (
              projectData.updates.map((u, i) => (
                <div key={i} className="update-box">
                  <span>{u.date}</span>
                  <p>{u.text}</p>
                  
                  {/* ✅ Faculty Feedback Display */}
                  <p className="feedback-line">
                    <strong>Faculty Feedback:</strong>{" "}
                    {u.feedback && u.feedback.trim() !== ""
                      ? u.feedback
                      : "Awaiting feedback..."}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Progress bar */}
          <p className="progress-text">
            Progress: <strong>{projectData.progress}%</strong>
          </p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${projectData.progress}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
