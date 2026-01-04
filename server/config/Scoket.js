const { Server } = require("socket.io");

let io;

const setupSocket = (server) => {
  io = new Server(server, {
    cors: { origin: "*" },
  });


  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Example: listen to "notification" from this socket
    socket.on("notification", (data) => {
      console.log("Notification received from", socket.id, data);
    });

    // ✅ Listen for disconnect
    socket.on("disconnect", (reason) => {
      console.log("User disconnected:", socket.id, "Reason:", reason);
    });
  });


};

const getIO = () => io;

module.exports = { setupSocket, getIO };
