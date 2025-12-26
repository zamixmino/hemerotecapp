const socket = io();

const socketClient = {
    createRoom(playerName, rounds) {
        socket.emit('create_room', { playerName, rounds });
    },

    joinRoom(code, playerName) {
        socket.emit('join_room', { code, playerName });
    },

    startGame() {
        socket.emit('start_game');
    },

    placeCard(index) {
        socket.emit('place_card', { index });
    },

    guessYear(year) {
        socket.emit('guess_year', { year });
    },

    getSocketId() {
        return socket.id;
    }
};

window.socketClient = socketClient;

// Events - mapped to UI functions in app.js
socket.on('room_created', (data) => {
    console.log("Room created", data);
    app.onRoomJoined(data);
});

socket.on('player_joined', (data) => {
    console.log("Player joined", data);
    app.updateLobby(data); // Pass full object {teams, code}
});

socket.on('state_update', (gameState) => {
    app.syncState(gameState);
});

socket.on('turn_result', (data) => {
    app.showTurnResult(data);
});

socket.on('game_over', (data) => {
    app.showGameOver(data);
});

socket.on('error', (msg) => {
    if (window.app && window.app.showError) {
        window.app.showError(msg);
    } else {
        console.error("Socket Error:", msg);
        alert(msg); // Fallback
    }
});
