// ui.js - Handles DOM interactions

export class UI {
    constructor() {
        // Internal State (Pushed by App Controller)
        this.timeline = [];
        this.activeCard = null;
        this.teams = [];

        // DOM Elements
        this.screens = {
            setup: document.getElementById('screen-setup'),
            game: document.getElementById('screen-game'),
            end: document.getElementById('screen-end')
        };

        this.timelineArea = document.getElementById('timeline-area');
        this.mysteryCardContainer = document.getElementById('card-mystery');
        this.activeCardArea = document.querySelector('.active-card-area');

        // Year Input Elements
        this.yearInput = document.getElementById('input-exact-year');
        this.yearModeToggle = document.getElementById('btn-toggle-year');
        this.yearContainer = document.getElementById('year-input-area');

        this.toast = document.getElementById('toast');

        this.dropZones = [];
        this.selectedDropIndex = null;

        this.bindEvents();
    }

    showToast(message, isError = false) {
        this.toast.innerText = message;
        if (isError) this.toast.classList.add('error');
        else this.toast.classList.remove('error');

        this.toast.classList.add('visible');
        setTimeout(() => {
            this.toast.classList.remove('visible');
        }, 3000);
    }

    bindEvents() {
        if (this.yearModeToggle) {
            this.yearModeToggle.addEventListener('click', () => {
                this.yearContainer.classList.toggle('visible');
                if (this.yearContainer.classList.contains('visible')) {
                    this.yearInput.focus();
                }
            });
        }

        const scrollAmount = 200;
        const leftBtn = document.getElementById('scroll-left');
        const rightBtn = document.getElementById('scroll-right');

        if (leftBtn) leftBtn.addEventListener('click', () => {
            this.timelineArea.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        if (rightBtn) rightBtn.addEventListener('click', () => {
            this.timelineArea.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        const restartBtn = document.getElementById('btn-restart');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                window.location.reload();
            });
        }
    }

    showScreen(screenName) {
        Object.values(this.screens).forEach(s => s.classList.add('hidden'));
        if (this.screens[screenName]) this.screens[screenName].classList.remove('hidden');
    }

    updateGameInfo(teams, currentTeamIndex, round, totalRounds) {
        this.teams = teams;

        document.getElementById('current-round').innerText = round;
        document.getElementById('total-rounds').innerText = totalRounds;

        const currentTeamBtn = document.getElementById('current-turn-team');
        if (currentTeamBtn && teams[currentTeamIndex]) {
            currentTeamBtn.innerText = teams[currentTeamIndex].name;
        }

        const scoreContainer = document.getElementById('mini-scoreboard');
        scoreContainer.innerHTML = teams.map((team, index) => {
            const isActive = index === currentTeamIndex ? 'active' : '';
            return `
                <div class="mini-score-item ${isActive}">
                    <span>${team.name}</span>
                    <strong style="color: var(--success);">${team.score}</strong>
                </div>
            `;
        }).join('');
    }

    renderMysteryCard(card, isMyTurn = false) {
        this.activeCard = card;
        this.isMyTurn = isMyTurn; // Store for re-renders

        if (!card) {
            this.activeCardArea.classList.add('hidden');
            return;
        }

        // ALWAYS show the container
        this.activeCardArea.classList.remove('hidden');

        if (this.yearInput) this.yearInput.value = '';
        if (this.yearContainer) this.yearContainer.classList.remove('visible');

        // Observer Info Block
        const observerInfo = !isMyTurn ? `
            <div style="margin-top:15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 8px; border: 1px dashed rgba(255,255,255,0.2);">
                <div style="font-size:0.8rem; text-transform: uppercase; letter-spacing: 1px; color:var(--text-muted); margin-bottom:5px;">Información Oculta</div>
                <div style="font-size:1.4rem; font-weight:900; color:var(--accent); text-shadow: 0 0 10px rgba(0,0,0,0.5);">${card.year}</div>
                <div style="font-size:0.9rem; line-height: 1.3; margin-top:5px; color: #ddd;">${card.description || ''}</div>
                <p style="font-size:0.7rem; color:var(--success); margin-top:8px; font-style: italic;">(Solo visible por espectadores)</p>
            </div>
        ` : '';

        const cardContentHtml = `
            <div class="card-icon">${card.image || '❓'}</div>
            <div class="card-content">
                <h3>${card.title}</h3>
                ${observerInfo}
                ${!isMyTurn ? `<p style="margin-top:10px; font-weight:bold; color:var(--text-muted); animation: pulse 2s infinite;">⏳ Esperando al rival...</p>` : ''}
            </div>
        `;

        // Render card content for EVERYONE (Observer sees it too)
        this.mysteryCardContainer.innerHTML = cardContentHtml;
        this.mysteryCardContainer.style.opacity = '1';

        if (!isMyTurn) {
            // Observer Mode: Disable interactions
            this.mysteryCardContainer.style.pointerEvents = 'none';
            if (this.yearModeToggle) this.yearModeToggle.classList.add('hidden');
            const confirmBtn = document.getElementById('btn-reveal');
            if (confirmBtn) confirmBtn.classList.add('hidden');
            return;
        }

        // Active Player Mode
        this.mysteryCardContainer.style.pointerEvents = 'all'; // Allow drag
        if (this.yearModeToggle) this.yearModeToggle.classList.remove('hidden');
        const confirmBtn = document.getElementById('btn-reveal');
        if (confirmBtn) confirmBtn.classList.remove('hidden');

        if (this.selectedDropIndex !== null) {
            this.mysteryCardContainer.style.opacity = '0.3';
            this.mysteryCardContainer.style.pointerEvents = 'none';
        }
    }

    renderTimeline(timelineData) {
        if (timelineData) this.timeline = timelineData;

        this.timelineArea.innerHTML = '';

        const line = document.createElement('div');
        line.className = 'timeline-line';
        this.timelineArea.appendChild(line);

        this.dropZones = [];

        this.createDropZone(0);

        this.timeline.forEach((event, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = 'timeline-card placed';
            cardEl.innerHTML = `
                <div class="year-badge">${event.year}</div>
                <div class="card-icon">${event.image}</div>
                <div class="card-content"><h3>${event.title}</h3></div>
            `;
            this.timelineArea.appendChild(cardEl);

            this.createDropZone(index + 1);
        });

        const updateLineWidth = () => {
            if (this.timelineArea && line) {
                line.style.width = `${this.timelineArea.scrollWidth}px`;
            }
        };

        setTimeout(updateLineWidth, 0);
        window.removeEventListener('resize', this._lineResizeHandler);
        this._lineResizeHandler = updateLineWidth;
        window.addEventListener('resize', this._lineResizeHandler);

        if (this.selectedDropIndex !== null) {
            const zone = this.dropZones.find(z => parseInt(z.dataset.index) === this.selectedDropIndex);
            if (zone) {
                this.fillDropZoneWithMystery(zone);
                setTimeout(() => zone.scrollIntoView({ behavior: 'smooth', inline: 'center' }), 50);
            }
        }
    }

    createDropZone(index) {
        const zone = document.createElement('div');
        zone.className = `drop-zone`;
        zone.dataset.index = index;

        zone.onclick = () => {
            this.handleZoneClick(index);
        };

        this.timelineArea.appendChild(zone);
        this.dropZones.push(zone);
    }

    handleZoneClick(index) {
        if (!this.isMyTurn) return; // Prevent clicks if not my turn

        if (this.selectedDropIndex === index) {
            this.selectedDropIndex = null;
        } else {
            this.selectedDropIndex = index;
        }
        // Re-render using internal state
        this.renderTimeline();
        this.renderMysteryCard(this.activeCard, this.isMyTurn);
    }

    fillDropZoneWithMystery(zoneElement) {
        if (!this.activeCard) return;
        zoneElement.classList.add('active');
        zoneElement.innerHTML = `
            <div style="font-size: 1.5rem;">${this.activeCard.image}</div>
            <div style="font-size: 0.6rem; margin-top:5px; font-weight:bold;">AQUÍ</div>
        `;
    }

    async showResult(result, correctYear, description, playerName, isMe) {
        const modal = document.getElementById('modal-result');
        const icon = document.getElementById('result-icon');
        const title = document.getElementById('result-title');
        const msg = document.getElementById('result-message');
        const pts = document.getElementById('result-points');
        const btn = document.getElementById('btn-next-turn');

        modal.classList.remove('hidden');

        // Sound Effects (only if I played?) - Maybe nice for everyone to hear result
        let audioFile = null;
        if (result.exactYear) audioFile = '100.mp3';
        else if (result.correctPosition) audioFile = '30.mp3';
        else audioFile = '0.mp3';

        if (audioFile) {
            const audio = new Audio(audioFile);
            audio.volume = 0.5;
            audio.play().catch(e => console.log("Audio play failed:", e));
        }

        const baseMsg = `<div style="margin-top:10px; font-size:1.1rem; color:white;">Año <strong>${correctYear}</strong></div>
                         <div style="margin-top:10px; font-size:0.9rem; color:var(--text-muted); line-height:1.4;">${description || ''}</div>`;

        // Text Suffix: "Has acertado" vs "Jose ha acertado"
        const subject = isMe ? "Has" : `${playerName} ha`;

        // Titles and Text
        if (result.exactYear) {
            icon.innerText = '🤯';
            title.innerText = isMe ? '¡CLAVADO!' : `¡${playerName.toUpperCase()} LA CLAVÓ!`;
            pts.innerText = `+${result.score}`;
            msg.innerHTML = `¡Increíble! ${subject} acertado el año exacto.<br>${baseMsg}`;
        } else if (result.correctPosition) {
            icon.innerText = '🎯';
            title.innerText = '¡BIEN UBICADO!';
            pts.innerText = `+${result.score}`;
            msg.innerHTML = `¡Correcto! La posición es válida.<br>${baseMsg}`;
        } else {
            icon.innerText = '❌';
            title.innerText = '¡OOOPS!';
            pts.innerText = '+0';
            msg.innerHTML = `¡Fallo! Se moverá a su sitio correcto.<br>${baseMsg}`;
        }

        return new Promise(resolve => {
            btn.onclick = () => {
                modal.classList.add('hidden');
                resolve();
            };
        });
    }

    showGameOver(teams) {
        this.teams = teams;
        this.showScreen('end');
        this.renderLeaderboard();
    }

    renderLeaderboard() {
        const container = document.getElementById('leaderboard');
        const sortedTeams = [...this.teams].sort((a, b) => b.score - a.score);
        container.innerHTML = sortedTeams.map((t, i) => `
            <div class="leaderboard-item">
                <span>#${i + 1} ${t.name}</span>
                <span>${t.score} pts</span>
            </div>
        `).join('');
    }

    resetTurnUI() {
        this.selectedDropIndex = null;
    }
}
