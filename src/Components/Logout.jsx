import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./logout.css";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.clear();     // clear all auth data
    navigate("/login", { replace: true });
  }, [navigate]);

  return (
    <div className="logout-container">
      <h2>Logging out...</h2>
    </div>
  );
};

export default Logout;
