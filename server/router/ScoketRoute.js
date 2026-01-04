const express = require("express");
const { checkapi } = require("../controller/Scoket");
const scoketrouter = express.Router();
scoketrouter.post("/checkapi", checkapi);
module.exports = scoketrouter;