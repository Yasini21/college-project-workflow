import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:5001/api/register", {
        name,
        email,
        password,
        role
      });

      alert("Registration successful");
      navigate("/login");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#e8f5e9",
        width: "350px",
        padding: "25px",
        margin: "100px auto",
        borderRadius: "12px",
        textAlign: "center",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
      }}
    >
      <h2 style={{ color: "#141313ff", marginBottom: "15px" }}>Welcome!😀</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          width: "90%",
          padding: "10px",
          margin: "10px 0",
          border: "1px solid #4caf50",
          borderRadius: "6px"
        }}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          width: "90%",
          padding: "10px",
          margin: "10px 0",
          border: "1px solid #4caf50",
          borderRadius: "6px"
        }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          width: "90%",
          padding: "10px",
          margin: "10px 0",
          border: "1px solid #4caf50",
          borderRadius: "6px"
        }}
      />

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={{
          width: "90%",
          padding: "10px",
          margin: "10px 0",
          border: "1px solid #4caf50",
          borderRadius: "6px"
        }}
      >
        <option value="student">Student</option>
        <option value="faculty">Faculty</option>
      </select>

      <button
        onClick={handleRegister}
        style={{
          width: "95%",
          backgroundColor: "#388e3c",
          color: "white",
          padding: "10px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "10px"
        }}
      >
        Register
      </button>

      <div style={{ marginTop: "15px", fontSize: "14px", color: "#065f46" }}>
        Already have an account?{" "}
        <span
          style={{ color: "#163ca3ff", fontWeight: "600", cursor: "pointer" }}
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </div>
    </div>
  );
};

export default Register;
