import React, { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat() {
  const [username, setUsername] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [statusUpdates, setStatusUpdates] = useState([]);

  useEffect(() => {
    socket.on("message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("onlineUsers", (users) => {
      setOnlineUsers(users);
    });

    socket.on("userStatus", (data) => {
      setStatusUpdates((prev) => [...prev, data]);
    });
  }, []);

  const registerUser = () => {
    if (username.trim()) {
      socket.emit("registerUser", username);
      setIsRegistered(true);
    }
  };

  const sendMessage = () => {
    if (message.trim()) {
      const msgData = {
        username,
        message,
        time: new Date().toLocaleTimeString(),
      };
      socket.emit("message", msgData);
      setMessage("");
    }
  };

  return (
    <div className="chat-container">
      {!isRegistered ? (
        <div>
          <input
            type="text"
            placeholder="Enter your name"
            onChange={(e) => setUsername(e.target.value)}
          />
          <button onClick={registerUser}>Join Chat</button>
        </div>
      ) : (
        <div className="chat-box">
          <div className="online-users">
            <h3>Online Users</h3>
            {onlineUsers.map((user, index) => (
              <div key={index} className="user-item">
                <span className="status-dot"></span>
                {user}
              </div>
            ))}
          </div>

          <div className="messages">
            {messages.map((msg, index) => (
              <p key={index}>
                <b>{msg.username}</b>: {msg.message} <span>({msg.time})</span>
              </p>
            ))}

            {statusUpdates.map((s, index) => (
              <p key={index} style={{ color: s.status === "online" ? "green" : "red" }}>
                {s.username} is {s.status}
              </p>
            ))}
          </div>

          <input
            type="text"
            placeholder="Type..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button onClick={sendMessage}>Send</button>
        </div>
      )}
    </div>
  );
}

export default Chat;
