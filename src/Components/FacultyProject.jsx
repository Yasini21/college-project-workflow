import React, { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import "./FacultyProject.css";

const socket = io("http://localhost:5001");

const FacultyProject = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all student projects
  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/projects");
      if (Array.isArray(res.data)) {
        setProjects(res.data);
      } else if (res.data && typeof res.data === "object") {
        setProjects([res.data]);
      } else {
        console.warn("⚠️ Unexpected response format:", res.data);
        setProjects([]);
      }
    } catch (error) {
      console.error("❌ Error fetching projects:", error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();

    // ✅ Listen for live updates via socket
    socket.on("project-updated", (updatedProject) => {
      console.log("📡 Project updated:", updatedProject);
      setProjects((prev) => {
        const exists = prev.find((p) => p._id === updatedProject._id);
        return exists
          ? prev.map((p) =>
              p._id === updatedProject._id ? updatedProject : p
            )
          : [...prev, updatedProject];
      });
    });

    return () => {
      socket.off("project-updated");
    };
  }, []);

  if (loading) return <p>Loading projects...</p>;

  return (
    <div className="projects-container">
      <h2>All Student Projects</h2>
      <p className="subtitle">Track project progress and team details</p>

      {projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <div className="project-grid">
          {projects.map((p) => (
            <div className="project-card" key={p._id}>
              <h3>{p.projectName || p.projectTitle}</h3>

              <p className="team">
                <strong>Team Size:</strong>{" "}
                {p.teamSize || p.teamMembers?.length || 1}
              </p>

              <p className="members">
                <strong>Members:</strong>{" "}
                {Array.isArray(p.teamMembers)
                  ? p.teamMembers
                      .map((m) =>
                        typeof m === "object"
                          ? m.name || m.email || "Unknown"
                          : m
                      )
                      .join(", ")
                  : "—"}
              </p>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${p.progress || 0}%` }}
                ></div>
              </div>

              <p className="percent">
                {p.progress || 0}% Completed
                {p.status && (
                  <span
                    className={`status-tag ${p.status.toLowerCase()}`}
                    style={{ marginLeft: "10px" }}
                  >
                    {p.status}
                  </span>
                )}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FacultyProject;
