"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var __1 = require("..");
__1.io.on('connection', function (socket) {
    console.log("New client connected: ".concat(socket.id));
    socket.on('location', function (data) {
        console.log('Location received:', data);
        socket.emit('locationResponse', {
            message: "Received location for ".concat(data.name),
            latitude: data.latitude,
            longitude: data.longitude,
        });
        socket.broadcast.emit('locationUpdate', data);
    });
    socket.on('disconnect', function () {
        console.log("Client disconnected: ".concat(socket.id));
    });
});
