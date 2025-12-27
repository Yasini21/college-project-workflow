import React from "react";
import { Link } from "react-router-dom";
import "./FacultyNavbar.css";

const FacultyNavbar = () => {
  return (
    <nav className="faculty-navbar">
      <h2 className="logo">Project Workflow</h2>
      <ul className="nav-links">
        <li><Link to="/faculty-dashboard">Dashboard</Link></li>
        <li><Link to="/faculty-projects">Projects</Link></li>
      <li><Link to="/faculty-reports">Reports</Link></li>
      <li><Link to="/faculty-profile">Profile</Link></li>
        <li><Link to="/faculty-logout">Logout</Link></li>
      </ul>
    </nav>
  );
};

export default FacultyNavbar;
