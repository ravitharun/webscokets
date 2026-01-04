require("dotenv").config();
const http = require("http");
const express = require("express");
const cors = require("cors");
const socketRouter = require("./router/ScoketRoute");
const { setupSocket } = require("./config/Scoket");

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());

// middleware
app.use(express.json());

// routes
app.use("/socket", socketRouter);

// create HTTP server
const server = http.createServer(app);

// attach socket
setupSocket(server);
// add cros

// start server
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
