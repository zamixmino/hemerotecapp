const GameLogic = require('./gameLogic');

class RoomManager {
    constructor(io) {
        this.io = io;
        this.rooms = new Map(); // code -> GameLogic instance
        this.userRoomMap = new Map(); // socketId -> code
    }

    createRoom(socket, { playerName, rounds }) {
        const roomCode = Math.random().toString(36).substring(2, 6).toUpperCase();

        const game = new GameLogic(roomCode, rounds || 10);
        game.addTeam(socket.id, playerName);

        this.rooms.set(roomCode, game);
        this.userRoomMap.set(socket.id, roomCode);

        socket.join(roomCode);
        socket.emit('room_created', {
            code: roomCode,
            teams: game.teams,
            rounds: rounds
        });

        console.log(`Room ${roomCode} created by ${playerName}`);
    }

    joinRoom(socket, { code, playerName }) {
        const roomCode = code.toUpperCase();
        const game = this.rooms.get(roomCode);

        if (!game) {
            socket.emit('error', 'Sala no encontrada');
            return;
        }

        if (game.teams.length >= 6) {
            socket.emit('error', 'Sala llena');
            return;
        }

        // Add player
        game.addTeam(socket.id, playerName);
        this.userRoomMap.set(socket.id, roomCode);
        socket.join(roomCode);

        // Notify everyone (including joiner)
        this.io.to(roomCode).emit('player_joined', {
            teams: game.teams,
            code: roomCode // Send code so joiners know where they are
        });
    }

    startGame(socket) {
        const roomCode = this.userRoomMap.get(socket.id);
        if (!roomCode) return;

        const game = this.rooms.get(roomCode);
        if (game.teams[0].id !== socket.id) return; // Only host starts

        // Broadcast initial state
        this.broadcastState(roomCode, game);
    }

    handlePlaceCard(socket, { index }) {
        this.processMove(socket, index, null);
    }

    handleGuessYear(socket, { year }) {
        this.processMove(socket, 0, year); // index doesnt matter for exact year usually, but we need to insert it
    }

    processMove(socket, index, exactYear) {
        const roomCode = this.userRoomMap.get(socket.id);
        if (!roomCode) return;

        const game = this.rooms.get(roomCode);
        const currentTeam = game.getCurrentTeam();

        if (currentTeam.id !== socket.id) {
            socket.emit('error', 'No es tu turno');
            return;
        }

        // Resolve logic
        const turnResult = game.resolveTurn(index, exactYear);

        // Send Result Event to show modal/animations
        this.io.to(roomCode).emit('turn_result', {
            result: turnResult.result,
            playedCard: turnResult.playedCard,
            correctYear: turnResult.playedCard.year,
            description: turnResult.playedCard.description,
            playerName: currentTeam.name, // Who played?
            playerId: currentTeam.id
        });

        // Delay slighty to let animation play, then update clean state
        setTimeout(() => {
            if (game.isGameOver) {
                this.io.to(roomCode).emit('game_over', {
                    teams: game.teams.sort((a, b) => b.score - a.score)
                });
            } else {
                this.broadcastState(roomCode, game);
            }
        }, 3000); // 3 seconds to read the result modal
    }

    broadcastState(roomCode, game) {
        this.io.to(roomCode).emit('state_update', {
            timeline: game.timeline,
            activeCard: game.activeCard,
            teams: game.teams,
            currentTeamIndex: game.currentTeamIndex,
            currentRound: game.currentRound,
            totalRounds: game.totalRounds
        });
    }

    handleDisconnect(socket) {
        const roomCode = this.userRoomMap.get(socket.id);
        if (roomCode) {
            // Simplify: If host leaves or player leaves, game might break.
            // For now just notify or delete room if empty.
            // this.rooms.delete(roomCode);
        }
    }
}

module.exports = RoomManager;
