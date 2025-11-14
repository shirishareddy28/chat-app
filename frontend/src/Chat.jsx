import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });
  }, []);

  const sendMessage = () => {
    if (!username.trim()) {
      alert("Please enter your name before chatting");
      return;
    }
    if (!message.trim()) return;

    const data = {
      user: username,
      text: message,
      time: new Date().toLocaleTimeString(),
    };

    socket.emit("sendMessage", data);
    setMessage("");
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "20px auto",
        fontFamily: "Arial",
      }}
    >
      <h2>Real-time Chat App 🚀</h2>

      {/* Username Input */}
      <input
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter your name"
      />

      {/* Messages Container */}
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          height: "300px",
          overflowY: "scroll",
          marginBottom: "10px",
          borderRadius: "5px",
          background: "#f9f9f9",
        }}
      >
        {messages.map((msg, i) => (
          <p key={i} style={{ margin: "5px 0" }}>
            <strong>{msg.user}</strong>: {msg.text}
            <span style={{ color: "gray", fontSize: "12px" }}>
              {" "}
              ({msg.time})
            </span>
          </p>
        ))}
      </div>

      {/* Message Input */}
      <input
        style={{
          width: "75%",
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
      />

      <button
        onClick={sendMessage}
        style={{
          padding: "10px",
          marginLeft: "5px",
          borderRadius: "5px",
          background: "#4CAF50",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Send
      </button>
    </div>
  );
}

export default Chat;

