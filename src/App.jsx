import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./Components/Login";
import Register from "./Components/Register";
import Logout from "./Components/Logout";
import Profile from "./Components/Profile";

import StudentNavbar from "./Components/StudentNavbar";
import StudentDashboard from "./Components/StudentDashboard";
import Project from "./Components/Project";

import FacultyNavbar from "./Components/FacultyNavbar";
import FacultyDashboard from "./Components/FacultyDashboard";
import FacultyReport from "./Components/FacultyReport";
import FacultyProject from "./Components/FacultyProject";

// 🔐 Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRole }) => {
  const role = localStorage.getItem("role");

  if (!role) return <Navigate to="/login" replace />;
  if (role !== allowedRole) return <Navigate to="/login" replace />;

  return children;
};

const App = () => {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}
      <Route path="/" element={<Navigate to="/register" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/logout" element={<Logout />} />

      {/* STUDENT ROUTES */}
      <Route
        path="/student-dashboard"
        element={
          <ProtectedRoute allowedRole="student">
            <StudentNavbar />
            <StudentDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student-project"
        element={
          <ProtectedRoute allowedRole="student">
            <StudentNavbar />
            <Project />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student-profile"
        element={
          <ProtectedRoute allowedRole="student">
            <StudentNavbar />
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* FACULTY ROUTES */}
      <Route
        path="/faculty-dashboard"
        element={
          <ProtectedRoute allowedRole="faculty">
            <FacultyNavbar />
            <FacultyDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/faculty-projects"
        element={
          <ProtectedRoute allowedRole="faculty">
            <FacultyNavbar />
            <FacultyProject />
          </ProtectedRoute>
        }
      />

      <Route
        path="/faculty-reports"
        element={
          <ProtectedRoute allowedRole="faculty">
            <FacultyNavbar />
            <FacultyReport />
          </ProtectedRoute>
        }
      />

      <Route
        path="/faculty-profile"
        element={
          <ProtectedRoute allowedRole="faculty">
            <FacultyNavbar />
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>
  );
};

export default App;
