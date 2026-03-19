const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Tell the server to show your index.html file
app.use(express.static(__dirname));

io.on('connection', (socket) => { 
    console.log('A friend joined! ID:', socket.id);
// Inside your io.on('connection', (socket) => { ... })
socket.on('stopMovie', () => {
    io.emit('playForEveryone', { stop: true }); 
});
    // Broadcast Chat Messages
    socket.on('chatMessage', (data) => {
        io.emit('chatMessage', data); 
    });

    // Broadcast Movie Syncing
    socket.on('syncMovie', (data) => {
        io.emit('playForEveryone', data);
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`🚀 Server ready at: http://localhost:${PORT}`);
});