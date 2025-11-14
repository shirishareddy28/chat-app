const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// Store online users
let onlineUsers = {};

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // User sends username after connecting
  socket.on("registerUser", (username) => {
    onlineUsers[socket.id] = username;
    console.log(`${username} joined`);

    // Notify everyone
    io.emit("onlineUsers", Object.values(onlineUsers));
    io.emit("userStatus", { username, status: "online" });
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    const username = onlineUsers[socket.id];
    if (username) {
      console.log(`${username} left`);
      delete onlineUsers[socket.id];

      io.emit("onlineUsers", Object.values(onlineUsers));
      io.emit("userStatus", { username, status: "offline" });
    }
  });
});

server.listen(5000, () => console.log("Server running on 5000"));
