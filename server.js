const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const RoomManager = require('./server/roomManager');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

const roomManager = new RoomManager(io);

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Delegate events to RoomManager
    socket.on('create_room', (data) => roomManager.createRoom(socket, data));
    socket.on('join_room', (data) => roomManager.joinRoom(socket, data));
    socket.on('start_game', () => roomManager.startGame(socket));
    socket.on('place_card', (data) => roomManager.handlePlaceCard(socket, data));
    socket.on('guess_year', (data) => roomManager.handleGuessYear(socket, data));
    socket.on('next_turn', () => roomManager.handleNextTurn(socket));

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        roomManager.handleDisconnect(socket);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
