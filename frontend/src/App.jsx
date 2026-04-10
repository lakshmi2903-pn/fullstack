// src/App.jsx
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./components/Dashboard";
import SmartForm from "./components/SmartForm";
import ProductSearch from "./components/ProductSearch";
import AIChat from "./components/AIChat";

function App() {
  return (
    <BrowserRouter>
      {/* 4 Project Buttons Navigation */}
      <nav
        style={{
          padding: "10px",
          background: "#333",
          display: "flex",
          gap: "10px",
          justifyContent: "center",
        }}
      >
        <Link to="/login">
          <button style={btnStyle}>Project 1: Login</button>
        </Link>
        <Link to="/smart-form">
          <button style={btnStyle}>Project 2: AI Form</button>
        </Link>
        <Link to="/search">
          <button style={btnStyle}>Project 3: Search</button>
        </Link>
        <Link to="/chat">
          <button style={btnStyle}>Project 4: AI Chat</button>
        </Link>
      </nav>

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        <Route path="/smart-form" element={<SmartForm />} />
        <Route path="/search" element={<ProductSearch />} />

        {/* PROJECT 4: REMOVED THE "COMING SOON" DIV AND KEPT ONLY THIS */}
        <Route path="/chat" element={<AIChat />} />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

const btnStyle = {
  padding: "10px 15px",
  cursor: "pointer",
  background: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "5px",
};

export default App;
