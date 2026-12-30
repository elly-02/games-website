const board = document.querySelector("#board");
const message = document.querySelector("#message");

// Squares are numbered 0-8, left to right, top to bottom
const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

let cells;
let player;
let gameOver;

function newGame() {
  cells = Array(9).fill("");
  player = "X";
  gameOver = false;
  message.textContent = "X's turn";
  draw();
}

function draw() {
  board.innerHTML = "";
  cells.forEach((value, index) => {
    const button = document.createElement("button");
    button.textContent = value;
    button.setAttribute("aria-label", `Square ${index + 1}: ${value || "empty"}`);
    button.addEventListener("click", () => play(index));
    board.append(button);
  });
}

function play(index) {
  if (cells[index] || gameOver) return;
  cells[index] = player;

  const won = lines.some((line) => line.every((i) => cells[i] === player));

  if (won) {
    message.textContent = `${player} wins!`;
    gameOver = true;
  } else if (cells.every(Boolean)) {
    message.textContent = "It's a draw!";
    gameOver = true;
  } else {
    player = player === "X" ? "O" : "X";
    message.textContent = `${player}'s turn`;
  }
  draw();
}

document.querySelector("#reset").addEventListener("click", newGame);
newGame();