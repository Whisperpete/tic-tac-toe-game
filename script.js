// Game state variables
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };
let winningCells = [];

// Winning combinations
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
];

// DOM elements
const gameBoardElement = document.getElementById('game-board');
const currentPlayerElement = document.getElementById('current-player');
const gameStatusElement = document.getElementById('game-status');
const restartButton = document.getElementById('restart-btn');
const aboutButton = document.getElementById('about-btn');
const aboutModal = document.getElementById('about-modal');
const closeModalButton = document.getElementById('close-modal');

// Score elements
const scoreXElement = document.getElementById('score-x');
const scoreOElement = document.getElementById('score-o');
const scoreDrawElement = document.getElementById('score-draw');

// Initialize the game board
function initializeBoard() {
    gameBoardElement.innerHTML = '';
    
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.setAttribute('data-index', i);
        cell.addEventListener('click', () => handleCellClick(i));
        gameBoardElement.appendChild(cell);
    }
    
    updateGameStatus('Game in progress...', '');
    updatePlayerTurn();
}

// Handle cell click
function handleCellClick(index) {
    // Check if cell is already occupied or game is not active
    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }
    
    // Update game board
    gameBoard[index] = currentPlayer;
    const cellElement = document.querySelector(`.cell[data-index="${index}"]`);
    cellElement.textContent = currentPlayer;
    cellElement.classList.add(currentPlayer.toLowerCase());
    
    // Check for win or draw
    if (checkWin()) {
        gameActive = false;
        scores[currentPlayer]++;
        updateScores();
        highlightWinningCells();
        updateGameStatus(`Player ${currentPlayer} wins!`, 'win');
    } else if (checkDraw()) {
        gameActive = false;
        scores.draw++;
        updateScores();
        updateGameStatus('Game ended in a draw!', 'draw');
    } else {
        // Switch player
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updatePlayerTurn();
        updateGameStatus('Game in progress...', '');
    }
}

// Check for win
function checkWin() {
    for (const pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (
            gameBoard[a] &&
            gameBoard[a] === gameBoard[b] &&
            gameBoard[a] === gameBoard[c]
        ) {
            winningCells = pattern;
            return true;
        }
    }
    return false;
}

// Check for draw
function checkDraw() {
    return !gameBoard.includes('');
}

// Highlight winning cells
function highlightWinningCells() {
    winningCells.forEach(index => {
        const cell = document.querySelector(`.cell[data-index="${index}"]`);
        cell.classList.add('winning-cell');
    });
}

// Update player turn display
function updatePlayerTurn() {
    currentPlayerElement.textContent = currentPlayer;
    currentPlayerElement.className = currentPlayer === 'X' ? 'player-x' : 'player-o';
}

// Update game status display
function updateGameStatus(message, statusClass) {
    gameStatusElement.textContent = message;
    gameStatusElement.className = 'game-status';
    if (statusClass) {
        gameStatusElement.classList.add(statusClass);
    }
}

// Update score display
function updateScores() {
    scoreXElement.textContent = scores.X;
    scoreOElement.textContent = scores.O;
    scoreDrawElement.textContent = scores.draw;
}

// Restart game
function restartGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    winningCells = [];
    
    // Clear cell classes and content
    document.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
    });
    
    updatePlayerTurn();
    updateGameStatus('Game in progress...', '');
}

// Event listeners
restartButton.addEventListener('click', restartGame);

aboutButton.addEventListener('click', () => {
    aboutModal.style.display = 'flex';
});

closeModalButton.addEventListener('click', () => {
    aboutModal.style.display = 'none';
});

// Close modal when clicking outside the modal content
window.addEventListener('click', (event) => {
    if (event.target === aboutModal) {
        aboutModal.style.display = 'none';
    }
});

// Initialize the game when page loads
window.addEventListener('DOMContentLoaded', () => {
    initializeBoard();
});