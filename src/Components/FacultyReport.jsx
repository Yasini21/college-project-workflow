import React, { useEffect, useState } from "react";
import axios from "axios";
import "./FacultyReport.css";

const FacultyReport = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all project reports from backend
  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/projects");
      setProjects(res.data || []);
    } catch (err) {
      console.error("Error fetching project reports:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  if (loading) return <p>Loading report data...</p>;

  return (
    <div className="faculty-report-container">
      <h2>Faculty Project Report</h2>

      <table className="report-table">
        <thead>
          <tr>
            <th>Project Title</th>
            <th>Team Members</th>
            <th>Status</th>
            <th>Progress</th>
            <th>Feedback</th>
          </tr>
        </thead>
        <tbody>
          {projects.length > 0 ? (
            projects.map((proj) => (
              <tr key={proj._id}>
                <td>{proj.projectName}</td>
                <td>
  {Array.isArray(proj.teamMembers)
    ? proj.teamMembers.map((m) => m.name).join(", ")
    : "—"}
</td>
                <td>
                  <span
                    className={`status-badge ${
                      proj.status ? proj.status.toLowerCase() : "pending"
                    }`}
                  >
                    {proj.status || "Pending"}
                  </span>
                </td>
                <td>{proj.progress || 0}%</td>
               <td>
  {proj.feedback && proj.feedback.trim() !== ""
    ? proj.feedback
    : proj.updates && proj.updates.length > 0
    ? proj.updates[0].feedback || "No feedback yet"
    : "No feedback yet"}
</td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No projects found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FacultyReport;
