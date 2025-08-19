// script.js
// This script implements a simple Tic Tac Toe game using JavaScript.
// It allows two players to take turns, checks for a winner, and provides a reset functionality.    


const gameboard = {
    board: Array(9).fill(null),
    currentPlayer: 'X',
    winner: null,
}
// Event listener for the reset button
document.getElementById('reset-button').addEventListener('click', resetGame);

// Function to reset the game
function resetGame() {
    gameboard.board = Array(9).fill(null);
    gameboard.currentPlayer = 'X';
    gameboard.winner = null;
    renderGameboard();
}

// Function to render the gameboard
function renderGameboard() {
    const gameboardElement = document.getElementById('gameboard');
    gameboardElement.innerHTML = '';
    gameboard.board.forEach((cell, index) => {
        const cellElement = document.createElement('div');
        cellElement.className = 'cell';
        cellElement.textContent = cell;
        cellElement.addEventListener('click', () => handleCellClick(index));
        gameboardElement.appendChild(cellElement);
    });
    const statusElement = document.getElementById('status');
    if (gameboard.winner) {
        statusElement.textContent = `Player ${gameboard.winner} wins!`;
    } else {
        statusElement.textContent = `Current Player: ${gameboard.currentPlayer}`;
    }
}

// Function to handle cell clicks
function handleCellClick(index) {
    if (gameboard.board[index] || gameboard.winner) return; // Ignore if cell is already filled or game is over
    gameboard.board[index] = gameboard.currentPlayer;
    checkWinner();
    gameboard.currentPlayer = gameboard.currentPlayer === 'X' ? 'O' : 'X';
    renderGameboard();
}
// Function to check for a winner
function checkWinner() {
    const winningCombinations = [  
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],  
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;
        if (gameboard.board[a] && gameboard.board[a] === gameboard.board[b] && gameboard.board[a] === gameboard.board[c]) {
            gameboard.winner = gameboard.board[a];
            return;
        }
    }
    if (!gameboard.board.includes(null)) {
        gameboard.winner = 'Draw'; // If all cells are filled and no winner, it's a draw
    }
}

// Initialize the gameboard on page load
// document.addEventListener('DOMContentLoaded', () => {
//     renderGameboard();
// });
renderGameboard();