const connection = require("../config/database.js");
const Character = require("../models/characters.js");

module.exports = {
    startSocketServer: function (app, server) {
        const io = require('socket.io')(server);

        io.sockets.on('connection', function (socket, error) {
            if (error) {
                console.log("Error connecting to db");
            } else {
                // console.log("new connection: " + socket.id);

                socket.on('moveCharacter', (msg) => {
                    // Message({ "message"  : msg }).save();
                    Character.findOneAndUpdate({id: msg.id}, {$set:{position: msg.to}}, (err,doc) => {
                        io.emit('moveCharacter', msg);
                    });
                });

                socket.on('disconnect', function () {
                    // console.log("device disconnected");
                });
            }
        });
    }
};