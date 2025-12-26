import { UI } from './ui.js';

/* 
   APP CONTROLLER (Multiplayer Version)
   Connects UI <-> Client Socket
*/

const ui = new UI();

let mySocketId = null;

// Global Access for client.js callbacks
window.app = {
    showError: (msg) => {
        ui.showToast(msg, true);
    },

    onRoomJoined: (data) => {
        ui.showScreen('setup'); // Ensure we are on setup screen

        // 1. Hide the Initial Menu Canvas
        document.getElementById('lobby-menu').classList.add('hidden');

        // 2. Hide any open modals (just in case)
        document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));

        // 3. Show the Waiting Room
        document.getElementById('lobby-waiting').classList.remove('hidden');

        // Update Room Code Display (Large Badge)
        document.querySelector('.room-code-badge').innerText = data.code;

        // Also update Update Header (Small)
        document.getElementById('room-code-display').innerText = data.code;
        document.getElementById('room-display').classList.remove('hidden');

        updateLobbyList(data.teams);

        // Host Logic: If I am the first team, I likely created it (Server preserves order).
        document.getElementById('host-controls').classList.remove('hidden');
    },

    updateLobby: (data) => {
        let teams = data.teams || data;
        let code = data.code;

        if (!mySocketId) mySocketId = socketClient.getSocketId();

        // Ensure we switch to Waiting View if we receive an update and haven't yet (e.g. joiner)
        const lobbyMenu = document.getElementById('lobby-menu');
        const lobbyWaiting = document.getElementById('lobby-waiting');

        if (!lobbyMenu.classList.contains('hidden')) {
            lobbyMenu.classList.add('hidden');
            document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
            lobbyWaiting.classList.remove('hidden');
        }

        // Update Code if present
        if (code) {
            document.querySelector('.room-code-badge').innerText = code;
            document.getElementById('room-code-display').innerText = code;
        }

        updateLobbyList(teams);

        // Host logic is tricky here. Observers/Joiners shouldn't see "Start Game".
        // Current simple logic: Show to everyone for now, OR show only if I am index 0.
        // Let's refine:
        const amIHost = (teams.length > 0 && teams[0].id === mySocketId);
        if (amIHost) {
            document.getElementById('host-controls').classList.remove('hidden');
            document.getElementById('guest-controls').classList.add('hidden');
        } else {
            document.getElementById('host-controls').classList.add('hidden');
            document.getElementById('guest-controls').classList.remove('hidden');
        }
    },



    syncState: (state) => {
        if (!mySocketId) mySocketId = socketClient.getSocketId();

        // Switch to Game Screen if not already
        if (ui.currentScreen !== 'game') {
            ui.showScreen('game');
        }

        // Update Info
        ui.updateGameInfo(state.teams, state.currentTeamIndex, state.currentRound, state.totalRounds);

        // Render Timeline
        ui.renderTimeline(state.timeline);

        // Turn Logic
        const myTeamIndex = state.teams.findIndex(t => t.id === mySocketId);
        const isMyTurn = (myTeamIndex === state.currentTeamIndex);

        // Render Active Card (Mystery)
        ui.renderMysteryCard(state.activeCard, isMyTurn);
    },

    showTurnResult: async (data) => {
        // Now data contains playerName and playerId
        const isMe = (data.playerId === mySocketId);
        // Show result modal
        await ui.showResult(data.result, data.correctYear, data.description, data.playerName, isMe);
    },

    showGameOver: (data) => {
        ui.showGameOver(data.teams);
    }
};

function updateLobbyList(teams) {
    const container = document.getElementById('lobby-player-list');
    container.innerHTML = teams.map(t => `<span class="mini-score-item">${t.name}</span>`).join('');
}

// BINDINGS
document.addEventListener('DOMContentLoaded', () => {

    // Lobby Buttons
    const nameInput = document.getElementById('player-name-input');

    // Open Modals
    document.getElementById('btn-open-create').onclick = () => {
        if (!nameInput.value.trim()) { ui.showToast("¿Cómo te llamas?", true); return; }
        document.getElementById('modal-create-room').classList.remove('hidden');
    };

    document.getElementById('btn-open-join').onclick = () => {
        if (!nameInput.value.trim()) { ui.showToast("¿Cómo te llamas?", true); return; }
        document.getElementById('modal-join-room').classList.remove('hidden');
    };

    // Close Modals
    document.querySelectorAll('.btn-close-modal').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
        };
    });

    // Confirm Actions
    document.getElementById('btn-create-confirm').onclick = () => {
        const name = nameInput.value.trim();
        const rounds = parseInt(document.getElementById('rounds-input').value) || 10;

        socketClient.createRoom(name, rounds);
        document.getElementById('modal-create-room').classList.add('hidden');
    };

    document.getElementById('btn-join-confirm').onclick = () => {
        const name = nameInput.value.trim();
        const code = document.getElementById('room-code-input').value.trim();

        if (!code) { ui.showToast("Falta el código", true); return; }

        socketClient.joinRoom(code, name);
        document.getElementById('modal-join-room').classList.add('hidden');
    };

    const startBtn = document.getElementById('btn-start-game');
    if (startBtn) {
        startBtn.onclick = () => {
            socketClient.startGame();
        };
    }

    // GAMEPLAY ACTIONS (Delegated via UI)
    // We override the UI handlers to send socket events

    // 1. Reveal/Confirm Button
    document.getElementById('btn-reveal').onclick = handleConfirmMove;
});

function handleConfirmMove() {
    // Check if Exact Year Mode
    const exactYearInput = ui.yearInput.value;

    if (exactYearInput) {
        // Send Exact Year Guess
        socketClient.guessYear(exactYearInput);
        ui.resetTurnUI(); // Clear UI pending server update
        return;
    }

    // Check Drop Zone
    if (ui.selectedDropIndex !== null) {
        socketClient.placeCard(ui.selectedDropIndex);
        ui.resetTurnUI();
        return;
    }

    ui.showToast("¡Selecciona hueco o año!", true);
}
