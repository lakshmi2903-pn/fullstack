import React, { useState } from "react";
import axios from "axios";

const SmartForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [hint, setHint] = useState("");
  const [error, setError] = useState("");

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setFormData({ ...formData, email: val });
    // Task: AI API / Logic Suggestion
    if (val.includes("@") && !val.includes(".")) {
      setHint("💡 AI Hint: Did you mean @gmail.com?");
    } else {
      setHint("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Task: Validate inputs using JavaScript
    if (formData.name.length < 3) {
      setError("❌ Name is too short (Min 3 chars)");
      return;
    }

    try {
      // Task: Send input to backend
      console.log("Submitting:", formData);
      // Replace with your actual Django API URL later
      // await axios.post('http://127.0.0', formData);

      alert("✅ Form Submitted Successfully!");
      setError("");
    } catch (err) {
      setError("❌ Backend Error: Could not save data.");
    }
  };

  return (
    <div style={{ padding: "50px", maxWidth: "500px", margin: "auto" }}>
      <div
        style={{
          border: "1px solid #ddd",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>AI Form Assistant</h2>
        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <label>Full Name:</label>
            <input
              type="text"
              required
              placeholder="Enter name"
              style={{ width: "100%", padding: "10px" }}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <div style={{ marginBottom: "20px" }}>
            <label>Email Address:</label>
            <input
              type="email"
              required
              placeholder="Enter email"
              style={{ width: "100%", padding: "10px" }}
              onChange={handleEmailChange}
            />
            {hint && <p style={{ color: "blue", fontSize: "12px" }}>{hint}</p>}
          </div>
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              background: "#28a745",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Submit to Backend
          </button>
        </form>
      </div>
    </div>
  );
};

export default SmartForm;
