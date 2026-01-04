const { Socket } = require("socket.io");
const { getIO } = require("../config/Scoket");

const checkapi = (req, res) => {
    try {
        const io = getIO();
        const { info } = req.body;
        console.log(info)
        if (!info) {
            return res.status(404).json({ message: "no data found ." })
        }

        // Emit to all connected clients
        io.emit("notification", info);
        // io.broadcast.emit("notification", info);
        // io.to("room1").emit("notification", info)

        return res.status(200).json({ message: info


         });
    }
    catch (err) {
        console.log(err.message)
    }
};

module.exports = { checkapi };
