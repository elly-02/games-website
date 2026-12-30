const $ = (id) => document.getElementById(id);
const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Level and exp are saved in the browser
let level = Number(localStorage.getItem("level")) || 1;
let exp = Number(localStorage.getItem("exp")) || 0;

let heroHp, enemyHp, enemyMax, potions, charged, over, waiting;

function newBattle() {
  heroHp = 100;
  enemyMax = 40 + level * 10;
  enemyHp = enemyMax;
  potions = 2;
  charged = false; // true after a block: the next attack is doubled
  over = false;
  waiting = false; // true while the goblin is taking its turn
  draw("A goblin appears! Your turn.");
}

// ---------- Your turn ----------

function attack() {
  let damage = random(8, 16) + level * 2;
  if (charged) damage *= 2;
  charged = false;
  enemyHp = Math.max(0, enemyHp - damage);
  lunge("knight", 40);
  showNumber("goblin", `-${damage}`);

  if (enemyHp === 0) win();
  else goblinTurn(`You hit the goblin for ${damage}!`);
}

function heal() {
  potions--;
  const healed = Math.min(40, 100 - heroHp);
  heroHp += healed;
  showNumber("knight", `+${healed}`);
  goblinTurn(`You heal ${healed} health.`);
}

function block() {
  charged = true;
  goblinTurn("You raise your shield. Your next attack is doubled!", 0.25);
}

// ---------- Goblin's turn ----------

function goblinTurn(text, multiplier = 1) {
  waiting = true;
  draw(text);

  // Wait a moment so you can see who is attacking
  setTimeout(() => {
    const damage = Math.round((random(5, 12) + level * 2) * multiplier);
    heroHp = Math.max(0, heroHp - damage);
    waiting = false;
    over = heroHp === 0;
    lunge("goblin", -40);
    showNumber("knight", `-${damage}`);
    draw(over ? "The goblin defeated you. Try again!" : `The goblin hits you for ${damage}! Your turn.`);
  }, 1100);
}

function win() {
  over = true;
  exp += 50;
  let text = "You beat the goblin! +50 exp";
  if (exp >= level * 100) {
    exp -= level * 100;
    level++;
    text = `Level up! You are now level ${level}.`;
  }
  localStorage.setItem("level", level);
  localStorage.setItem("exp", exp);
  draw(text);
}

// ---------- Animations ----------

// Jump towards the other fighter and back
function lunge(id, distance) {
  $(id).animate({ translate: ["0", `${distance}px`, "0"] }, 400);
}

// Show a number floating up above a fighter
function showNumber(id, text) {
  const label = $(`${id}-damage`);
  label.textContent = text;
  label.animate({ opacity: [1, 1, 0], translate: ["0 10px", "0 0", "0 -15px"] }, 1000);
}

// ---------- Update the page ----------

function draw(text) {
  $("message").textContent = text;
  $("level").textContent = `Level ${level}`;
  $("exp").textContent = `${exp} / ${level * 100} exp`;
  $("hero-hp").textContent = `${heroHp} / 100`;
  $("enemy-hp").textContent = `${enemyHp} / ${enemyMax}`;
  $("potions").textContent = potions;

  $("exp-bar").style.width = `${exp / level}%`;
  $("hero-bar").style.width = `${heroHp}%`;
  $("enemy-bar").style.width = `${(enemyHp / enemyMax) * 100}%`;

  $("knight").classList.toggle("defeated", heroHp === 0);
  $("goblin").classList.toggle("defeated", enemyHp === 0);

  const locked = over || waiting;
  $("sword").disabled = locked;
  $("potion").disabled = locked || potions === 0 || heroHp === 100;
  $("shield").disabled = locked;
  $("next").disabled = !over;
}

$("sword").addEventListener("click", attack);
$("potion").addEventListener("click", heal);
$("shield").addEventListener("click", block);
$("next").addEventListener("click", newBattle);
newBattle();