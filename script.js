const WINS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const ding = new Audio('ding.mp3');
const gameOverSound = new Audio('gameOver.wav');

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const gifEl = document.getElementById('win-gif');

// Game state lives here, not in the DOM
const state = { board: Array(9).fill(''), turn: 'X', over: false };
const scores = { X: 0, O: 0, draws: 0 };

function playSound(audio) {
    audio.currentTime = 0;
    audio.play().catch(() => {}); // autoplay blocked or file missing
}

// Build the 9 cells as real buttons (keyboard and screen-reader friendly)
const cells = Array.from({ length: 9 }, (_, i) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'cell';
    cell.dataset.index = i;
    boardEl.append(cell);
    return cell;
});

function labelFor(i) {
    const row = Math.floor(i / 3) + 1;
    const col = (i % 3) + 1;
    return `Row ${row}, column ${col}, ${state.board[i] || 'empty'}`;
}

function render() {
    cells.forEach((cell, i) => {
        cell.textContent = state.board[i];
        cell.dataset.mark = state.board[i];
        cell.setAttribute('aria-label', labelFor(i));
        cell.setAttribute('aria-disabled', state.over || state.board[i] !== '');
    });
}

function findResult() {
    for (const line of WINS) {
        const [a, b, c] = line;
        if (state.board[a] && state.board[a] === state.board[b] && state.board[a] === state.board[c]) {
            return { winner: state.board[a], line };
        }
    }
    return state.board.every(Boolean) ? { winner: null, line: [] } : null;
}

function updateScores() {
    document.getElementById('score-X').textContent = scores.X;
    document.getElementById('score-O').textContent = scores.O;
    document.getElementById('score-draws').textContent = scores.draws;
}

function move(i) {
    if (state.over || state.board[i]) return;

    state.board[i] = state.turn;
    playSound(ding);

    const result = findResult();
    if (result) {
        state.over = true;
        if (result.winner) {
            scores[result.winner]++;
            statusEl.textContent = `${result.winner} won!`;
            result.line.forEach(idx => cells[idx].classList.add('win'));
            gifEl.hidden = false;
            playSound(gameOverSound);
        } else {
            scores.draws++;
            statusEl.textContent = "It's a draw!";
        }
        updateScores();
    } else {
        state.turn = state.turn === 'X' ? 'O' : 'X';
        statusEl.textContent = `Turn for ${state.turn}`;
    }
    render();
}

function newGame() {
    state.board = Array(9).fill('');
    state.turn = 'X';
    state.over = false;
    statusEl.textContent = 'Turn for X';
    gifEl.hidden = true;
    cells.forEach(cell => cell.classList.remove('win'));
    render();
}

boardEl.addEventListener('click', e => {
    const cell = e.target.closest('.cell');
    if (cell) move(Number(cell.dataset.index));
});
document.getElementById('reset').addEventListener('click', newGame);
document.getElementById('reset-scores').addEventListener('click', () => {
    scores.X = scores.O = scores.draws = 0;
    updateScores();
    newGame();
});

render();