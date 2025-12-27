import React from "react";
import { Link } from "react-router-dom";
import "./StudentNavbar.css";

const StudentNavbar = () => {
  return (
    <nav className="student-navbar">
      <div className="nav-logo">
        🎓 <span>Student Portal</span>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/student-dashboard">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/student-profile">
            Profile
          </Link>
        </li>
        <li>
          <Link to="/student-project">
            Project
          </Link>
        </li>
        <li>
          <Link to="/student-logout">
            Logout
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default StudentNavbar;
