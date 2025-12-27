import React, { useEffect, useState } from "react";
import axios from "axios";
import "./FacultyDashboard.css";

const FacultyDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [summary, setSummary] = useState({});
  const [feedback, setFeedback] = useState({});

  // ✅ Fetch all projects
  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/projects");
      setProjects(res.data || []);
    } catch (err) {
      console.error("Error fetching projects:", err.message);
    }
  };

  // ✅ Fetch summary data
  const fetchSummary = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/projects/summary/data");
      setSummary(res.data || {});
    } catch (err) {
      console.error("Error fetching summary:", err.message);
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchSummary();
  }, []);

  // ✅ Update status + feedback
  const handleStatusUpdate = async (id, status) => {
    try {
      const feedbackMessage = feedback[id] || "";
      const res = await axios.put(`http://localhost:5001/api/projects/status/${id}`, {
        status,
        feedback: feedbackMessage,
      });

      if (res.status === 200) {
        alert(`Project marked as ${status}!`);
        setFeedback((prev) => ({ ...prev, [id]: "" }));
        fetchProjects();
        fetchSummary();
      }
    } catch (err) {
      console.error("Error updating status:", err.message);
      alert("Failed to update project status.");
    }
  };

  // ✅ Send feedback only
  const handleFeedbackSend = async (id) => {
    try {
      const feedbackMessage = feedback[id] || "";
      const res = await axios.post(`http://localhost:5001/api/projects/feedback/${proj.studentId}/${i}`,
  { feedback: feedbackMessage }
   );

      if (res.status === 200) {
        alert("Feedback sent successfully!");
        setFeedback((prev) => ({ ...prev, [id]: "" }));
        fetchProjects();
      }
    } catch (err) {
      console.error("Error sending feedback:", err.message);
      alert("Failed to send feedback.");
    }
  };

  return (
    <div className="faculty-dashboard">
      <h2>Faculty Dashboard</h2>

      {/* ✅ Summary Section */}
      <div className="summary-cards">
        <div className="card total">Total: {summary.total || 0}</div>
        <div className="card pending">Pending: {summary.pending || 0}</div>
        <div className="card approved">Approved: {summary.approved || 0}</div>
        <div className="card completed">Completed: {summary.completed || 0}</div>
      </div>

      {/* ✅ Projects Table */}
      <table className="faculty-table">
        <thead>
          <tr>
            <th>Project Details</th>
          </tr>
        </thead>

        <tbody>
          {projects.length > 0 ? (
            projects.map((proj) => (
              <tr key={proj._id}>
                <td colSpan="6">
                  <h4>{proj.projectName}</h4>
                  <p>
                    <strong>Team Members:</strong>{" "}
                    {Array.isArray(proj.teamMembers)
                      ? proj.teamMembers.map((m) => m.name || m).join(", ")
                      : "—"}
                  </p>
                  <p><strong>Progress:</strong> {proj.progress || 0}%</p>
                  <p><strong>Status:</strong> {proj.status}</p>

                  {/* ✅ Show all updates for each project */}
                  {proj.updates && proj.updates.length > 0 ? (
                    <div className="update-feedback-section">
                      {proj.updates.map((update, i) => (
                        <div key={i} className="update-feedback-box">
                          <p>
                            <strong>{update.date}</strong> — {update.text}
                          </p>
                          <input
                            type="text"
                            placeholder="Enter feedback..."
                            value={feedback[`${proj._id}-${i}`] || ""}
                            onChange={(e) =>
                              setFeedback({
                                ...feedback,
                                [`${proj._id}-${i}`]: e.target.value,
                              })
                            }
                          />
                          <button
                            onClick={async () => {
                              try {
                                const feedbackMessage = feedback[`${proj._id}-${i}`] || "";
                                const res = await axios.post(`http://localhost:5001/api/projects/feedback/${proj.studentId}/${i}`,
                                 { feedback: feedbackMessage }
                              );


                                if (res.status === 200) {
                                  alert("Feedback sent successfully!");
                                  fetchProjects();
                                }
                              } catch (err) {
                                console.error("Error sending feedback:", err.message);
                                alert("Failed to send feedback.");
                              }
                            }}
                          >
                            Send Feedback
                          </button>

                          <p className="current-feedback">
                            Faculty Feedback:{" "}
                            {update.feedback && update.feedback.trim() !== ""
                              ? update.feedback
                              : "Awaiting feedback..."}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>No updates yet.</p>
                  )}

                  {/* ✅ Action Buttons */}
                  <div className="action-buttons">
                    <button
                      className="approve-btn"
                      onClick={() => handleStatusUpdate(proj._id, "Approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="reject-btn"
                      onClick={() => handleStatusUpdate(proj._id, "Rejected")}
                    >
                      Reject
                    </button>
                    <button
                      className="pending-btn"
                      onClick={() => handleStatusUpdate(proj._id, "Pending")}
                    >
                      Pending
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No projects found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FacultyDashboard;
