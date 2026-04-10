import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const AIChat = () => {
  const [message, setMessage] = useState("");
  const [chatLog, setChatLog] = useState([]);
  const chatEndRef = useRef(null);

  // 1. Load History on Start (GET Request)
  useEffect(() => {
    // IMPORTANT: Path must use hyphens '-' and match urls.py exactly
    axios
      .get("https://lakshu.pythonanywhere.com/api/chat/")

      .then((res) => setChatLog(res.data))
      .catch((err) => console.error("Error loading chat history:", err));
  }, []);

  // 2. Auto-scroll to bottom whenever chat updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog]);

  // 3. Send Message (POST Request)
  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      // IMPORTANT: Full URL with /api/chat/
      const res = await axios.post(
        "https://lakshu.pythonanywhere.com/api/chat/",
        {
          message,
        },
      );

      // Update UI with both User and AI response
      setChatLog([...chatLog, { user: message, ai: res.data.response }]);
      setMessage("");
    } catch (err) {
      alert("Backend connection failed! Check if Django is running.");
      console.error("Send error:", err);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "600px",
        margin: "40px auto",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#333" }}>
        Project 4: AI Chat Assistant
      </h2>

      {/* Chat Window */}
      <div
        style={{
          border: "1px solid #ddd",
          height: "400px",
          overflowY: "auto",
          padding: "15px",
          marginBottom: "15px",
          borderRadius: "10px",
          backgroundColor: "#f9f9f9",
        }}
      >
        {chatLog.map((chat, i) => (
          <div key={i} style={{ marginBottom: "20px" }}>
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  background: "#007bff",
                  color: "white",
                  display: "inline-block",
                  padding: "8px 12px",
                  borderRadius: "15px",
                  margin: "2px 0",
                }}
              >
                <strong>You:</strong> {chat.user}
              </p>
            </div>
            <div style={{ textAlign: "left" }}>
              <p
                style={{
                  background: "#e9ecef",
                  color: "#333",
                  display: "inline-block",
                  padding: "8px 12px",
                  borderRadius: "15px",
                  margin: "2px 0",
                }}
              >
                <strong>AI:</strong> {chat.ai}
              </p>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && sendMessage()}
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          style={{
            padding: "10px 20px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default AIChat;
