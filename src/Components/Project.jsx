import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Project.css";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        console.log("Fetching all projects...");
        const res = await axios.get("http://localhost:5001/api/projects");
        console.log("✅ Backend response:", res.data);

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

    fetchProjects();
    const interval = setInterval(fetchProjects, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <p className="loading-text">Loading projects...</p>;

  return (
    <div className="projects-container">
      <h2>All Student Projects</h2>
      <p className="subtitle">Track project progress across teams</p>

      {projects.length === 0 ? (
        <p className="no-projects">No projects found.</p>
      ) : (
        <div className="project-grid">
          {projects.map((p) => (
            <div className="project-card" key={p._id}>
              <h3>{p.projectName}</h3>

              <p className="team">
                👥 Team Size: {p.teamSize || p.teamMembers?.length || 1}
              </p>

              <div className="members">
               <strong>Team Members:</strong>
               <div className="member-list">
               {p.teamMembers && p.teamMembers.length > 0 ? (
                p.teamMembers.map((m, idx) => (
               <div key={idx} className="member-item">
               {m.name}
               </div>
               ))
    ) : (
      <span className="no-members">No members added</span>
    )}
  </div>
</div>


              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${p.progress || 0}%` }}
                ></div>
              </div>

              <p className="percent">{p.progress || 0}% Completed</p>
              <p className="status">
                <strong>Status:</strong> {p.status || "Pending"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
