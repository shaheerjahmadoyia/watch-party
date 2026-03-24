const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Tell the server to show your index.html file
app.use(express.static(__dirname));

let users = {}; 

io.on('connection', (socket) => {
    // Save the username when they join
    socket.on('set-username', (username) => {
        users[socket.id] = username;
    });

    socket.on('chatMessage', (data) => {
        // Ensure the correct name is used
        data.user = users[socket.id] || "Guest";
        io.emit('chatMessage', data);
    });

    socket.on('disconnect', () => {
        delete users[socket.id];
    });
   
    // Broadcast Movie Syncing (Picking a movie)
    socket.on('syncMovie', (data) => {
        io.emit('playForEveryone', data);
    });

    // Syncing Pause/Play actions
    socket.on('video-action', (data) => {
        socket.broadcast.emit('sync-video', data);
    });
    socket.on('stopMovie', () => {
    io.emit('playForEveryone', { movieId: null, stop: true });
});
}); // <--- THIS was the missing bracket!

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`🚀 Server ready at: http://localhost:${PORT}`);
});