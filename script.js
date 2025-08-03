const board = document.getElementById("board");
const statusText = document.getElementById("status");
const resetButton = document.getElementById("reset");

let currentPlayer = "X";
let gameActive = true;
let cells = Array(9).fill("");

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

function renderBoard() {
  board.innerHTML = "";
  cells.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");
    if (cell) {
      cellDiv.textContent = cell;
      cellDiv.classList.add(cell.toLowerCase());
    }
    cellDiv.addEventListener("click", () => handleMove(index));
    board.appendChild(cellDiv);
  });
}

function handleMove(index) {
  if (!gameActive || cells[index]) return;
  cells[index] = currentPlayer;
  if (checkWinner(currentPlayer)) {
    statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
    gameActive = false;
  } else if (!cells.includes("")) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
  }
  renderBoard();
}

function checkWinner(player) {
  return winningCombinations.some(combination =>
    combination.every(index => cells[index] === player)
  );
}

resetButton.addEventListener("click", () => {
  cells = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's Turn";
  renderBoard();
});

renderBoard();
