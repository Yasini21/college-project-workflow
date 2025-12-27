import React, { useEffect, useState } from "react";
import axios from "axios";
import "./FacultyDashboard.css";

const FacultyDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [summary, setSummary] = useState({});
  const [feedback, setFeedback] = useState({}); // for project-level feedback
  const [updateFeedback, setUpdateFeedback] = useState({}); // for update-level feedback

  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/projects");
      setProjects(res.data || []);
    } catch (err) {
      console.error("Error fetching projects:", err.message);
    }
  };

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

  const handleStatusUpdate = async (id, status) => {
    try {
      const feedbackMessage = feedback[id] || "";
      const res = await axios.put(`http://localhost:5001/api/projects/status/${id}/feedback`, {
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

  // ✅ Send project-level feedback
  const handleFeedbackSend = async (id) => {
    try {
      const feedbackMessage = feedback[id] || "";
      const res = await axios.put(`http://localhost:5001/api/projects/feedback/${id}`, {
        feedback: feedbackMessage,
      });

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

  // ✅ Send update-specific feedback
  const handleUpdateFeedbackSend = async (studentId, updateIndex) => {
    try {
      const feedbackMessage = updateFeedback[`${studentId}-${updateIndex}`] || "";

      const res = await axios.post(
        `http://localhost:5001/api/projects/feedback/${studentId}/${updateIndex}`,
        { feedback: feedbackMessage }
      );

      if (res.status === 200) {
        alert("Update feedback sent successfully!");
        setUpdateFeedback((prev) => ({ ...prev, [`${studentId}-${updateIndex}`]: "" }));
        fetchProjects();
      }
    } catch (err) {
      console.error("Error sending update feedback:", err.message);
      alert("Failed to send update feedback.");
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

      {/* ✅ Table */}
      <table className="faculty-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Team Members</th>
            <th>Progress</th>
            <th>Status</th>
            <th>Updates</th>
            <th>Feedback</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {projects.length > 0 ? (
            projects.map((proj) => (
              <tr key={proj._id}>
                <td>{proj.projectName}</td>
                <td>
                  {Array.isArray(proj.teamMembers)
                    ? proj.teamMembers.map((m) => m.name || m).join(", ")
                    : "—"}
                </td>
                <td>{proj.progress || 0}%</td>
                <td>{proj.status || "Pending"}</td>

                {/* ✅ Show all updates with individual feedback inputs */}
                <td>
                  {proj.updates && proj.updates.length > 0 ? (
                    <ul className="update-list">
                      {proj.updates.map((update, i) => (
                        <li key={i} className="update-item">
                          <strong>{update.date}:</strong> {update.text}
                          <br />
                          <small>
                            Faculty Feedback:{" "}
                            {update.feedback || "Awaiting feedback..."}
                          </small>
                          <div className="feedback-section">
                            <input
                              type="text"
                              className="feedback-input"
                              placeholder="Write feedback for this update"
                              value={
                                updateFeedback[`${proj.studentId}-${i}`] || ""
                              }
                              onChange={(e) =>
                                setUpdateFeedback({
                                  ...updateFeedback,
                                  [`${proj.studentId}-${i}`]: e.target.value,
                                })
                              }
                            />
                            <button
                              className="send-feedback-btn"
                              onClick={() =>
                                handleUpdateFeedbackSend(proj.studentId, i)
                              }
                            >
                              Send
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No updates yet.</p>
                  )}
                </td>

                {/* ✅ Project-level feedback (general) */}
                <td>
                  <div className="feedback-section">
                    <input
                      type="text"
                      className="feedback-input"
                      value={feedback[proj._id] || ""}
                      onChange={(e) =>
                        setFeedback({ ...feedback, [proj._id]: e.target.value })
                      }
                      placeholder="Enter overall feedback"
                    />
                    <button
                      className="send-feedback-btn"
                      onClick={() => handleFeedbackSend(proj._id)}
                    >
                      Send
                    </button>
                  </div>
                </td>

                {/* ✅ Approve/Reject/Pending buttons */}
                <td>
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
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No projects found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FacultyDashboard;
