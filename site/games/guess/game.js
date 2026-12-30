const form = document.querySelector("#form");
const input = document.querySelector("#guess");
const message = document.querySelector("#message");

let secret;
let tries;

function newGame() {
  secret = Math.floor(Math.random() * 100) + 1;
  tries = 0;
  message.textContent = "Pick a number from 1 to 100.";
  input.value = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  const guess = Number(input.value);
  tries++;

  if (guess === secret) {
    message.textContent = `Correct! You got it in ${tries} tries.`;
  } else {
    message.textContent = guess < secret ? "Too low!" : "Too high!";
  }
});

document.querySelector("#reset").addEventListener("click", newGame);
newGame();