const { eventsData } = require('./data');

class GameLogic {
    constructor(roomCode, totalRounds) {
        this.roomCode = roomCode;
        this.totalRounds = totalRounds;
        this.currentRound = 1;

        // Teams: [{ id: 'socketid', name: 'Team 1', score: 0 }]
        this.teams = [];
        this.currentTeamIndex = 0;

        // Game State
        this.timeline = []; // [{ id, year, title... }]
        this.deck = [];
        this.activeCard = null;
        this.isGameOver = false;

        this.init();
    }

    init() {
        // Shuffle deck
        this.deck = [...eventsData].sort(() => Math.random() - 0.5);

        // Initial Anchor
        const anchor = this.deck.pop();
        this.timeline = [anchor];

        // First card
        this.nextTurn();
    }

    addTeam(id, name) {
        this.teams.push({ id, name, score: 0 });
    }

    nextTurn() {
        if (this.deck.length === 0 || this.currentRound > this.totalRounds) {
            this.isGameOver = true;
            this.activeCard = null;
            return;
        }
        this.activeCard = this.deck.pop();
    }

    advanceTeam() {
        this.currentTeamIndex = (this.currentTeamIndex + 1) % this.teams.length;
        if (this.currentTeamIndex === 0) {
            this.currentRound++;
        }
    }

    getCurrentTeam() {
        return this.teams[this.currentTeamIndex];
    }

    calculateScore(index, exactYearGuess = null) {
        const cardYear = this.activeCard.year;
        let isExactYear = false;

        // 1. Exact Year Check
        if (exactYearGuess !== null) {
            if (parseInt(exactYearGuess) === cardYear) {
                isExactYear = true;
            }
        }

        // 2. Position Check
        let isCorrectPosition = true;
        // Check neighbor before
        if (index > 0) {
            const prevCard = this.timeline[index - 1];
            if (prevCard.year > cardYear) isCorrectPosition = false;
        }
        // Check neighbor after
        if (index < this.timeline.length) {
            const nextCard = this.timeline[index];
            if (nextCard.year < cardYear) isCorrectPosition = false;
        }

        let score = 0;
        if (isExactYear) score = 100;
        else if (isCorrectPosition) score = 30;

        return {
            exactYear: isExactYear,
            correctPosition: isCorrectPosition,
            score: score
        };
    }

    resolveTurn(index, exactYearGuess) {
        const result = this.calculateScore(index, exactYearGuess);

        // Update Score
        this.teams[this.currentTeamIndex].score += result.score;

        // Add to timeline
        // If wrong position, we insert it anyway then sort, OR we just find the right spot.
        // The original logic just inserted and sorted.
        this.timeline.splice(index, 0, this.activeCard);
        this.timeline.sort((a, b) => a.year - b.year); // Always keep timeline correct

        const playedCard = this.activeCard;

        // Prepare next
        this.advanceTeam();
        this.nextTurn();

        return {
            result,
            playedCard,
            nextTeamId: !this.isGameOver ? this.teams[this.currentTeamIndex].id : null,
            isGameOver: this.isGameOver
        };
    }
}

module.exports = GameLogic;
