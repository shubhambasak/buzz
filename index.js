require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { createServer } = require("http");
const { Server } = require("socket.io");

const authRoutes = require("./routes/auth");
const messageRoutes = require("./routes/message");

const app = express();
const server = createServer(app);

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL || "mongodb://localhost:27017/buzz")
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("Database error:", err.message));

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);

const io = new Server(server, {
  cors: { origin: "http://localhost:3000", credentials: true },
});

global.onlineUsers = new Map();

io.on("connection", (socket) => {
  socket.on("add-user", (userId) => {
    global.onlineUsers.set(userId, socket.id);
  });

  socket.on("send-msg", (data) => {
    const sendUserSocket = global.onlineUsers.get(data.to);
    if (sendUserSocket) {
      socket.to(sendUserSocket).emit("msg-receive", data.msg);
    }
  });

  socket.on("disconnect", () => {
    for (const [userId, id] of global.onlineUsers) {
      if (id === socket.id) {
        global.onlineUsers.delete(userId);
        break;
      }
    }
  });
});

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
