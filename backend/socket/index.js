const jwt = require("jsonwebtoken");
const User = require("../models/User");
const ActivityLog = require("../models/ActivityLog");

// Map of employeeId -> Set of socket ids (supports multi-device)
const onlineUsers = new Map();

const initSocket = (io) => {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Authentication required"));
      const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
      const user = await User.findById(decoded.id).select("-password");
      if (!user) return next(new Error("User not found"));
      socket.user = user;
      next();
    } catch (err) {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.user._id.toString();

    if (!onlineUsers.has(userId)) onlineUsers.set(userId, new Set());
    onlineUsers.get(userId).add(socket.id);

    io.emit("employee:status", { employeeId: userId, status: "online" });

    socket.on("status:update", async ({ status }) => {
      // status: online | idle | on_break
      io.emit("employee:status", { employeeId: userId, status });
    });

    socket.on("timer:tick", ({ elapsedSeconds }) => {
      // Broadcast live timer to admin monitoring rooms if needed
      socket.to("admin_room").emit("employee:timer", { employeeId: userId, elapsedSeconds });
    });

    socket.on("join:admin_room", () => {
      if (["admin", "hr", "manager", "super_admin"].includes(socket.user.role)) {
        socket.join("admin_room");
      }
    });

    socket.on("disconnect", () => {
      const sockets = onlineUsers.get(userId);
      sockets?.delete(socket.id);
      if (!sockets || sockets.size === 0) {
        onlineUsers.delete(userId);
        io.emit("employee:status", { employeeId: userId, status: "offline" });
      }
    });
  });
};

module.exports = { initSocket, onlineUsers };
