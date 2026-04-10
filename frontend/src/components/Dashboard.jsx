import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Remove the token from local storage
    localStorage.removeItem("access_token");

    // 2. Redirect back to login
    navigate("/login");
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Welcome to the Secure Dashboard!</h1>
      <p>Authentication Successful. You are viewing protected content.</p>

      <div
        style={{
          marginTop: "2rem",
          padding: "1rem",
          border: "1px solid #ddd",
          borderRadius: "8px",
        }}
      >
        <h3>User Statistics</h3>
        <p>Status: 🟢 Active</p>
        <p>Session: Secure JWT Session</p>
      </div>

      <button
        onClick={handleLogout}
        style={{
          marginTop: "2rem",
          padding: "10px 20px",
          backgroundColor: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Logout Securely
      </button>
    </div>
  );
};

export default Dashboard;
