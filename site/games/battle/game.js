const $ = (id) => document.getElementById(id);
const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Level and exp are saved in the browser
let level = Number(localStorage.getItem("level")) || 1;
let exp = Number(localStorage.getItem("exp")) || 0;

let heroHp, enemyHp, enemyMax, potions, charged, over;

function newBattle() {
  heroHp = 100;
  enemyMax = 40 + level * 10;
  enemyHp = enemyMax;
  potions = 2;
  charged = false; // true after a block: the next attack is doubled
  over = false;
  draw("A goblin appears!");
}

function attack() {
  let damage = random(8, 16) + level * 2;
  if (charged) damage *= 2;
  charged = false;
  enemyHp = Math.max(0, enemyHp - damage);

  if (enemyHp === 0) win();
  else enemyTurn(`You hit for ${damage}.`);
}

function heal() {
  potions--;
  heroHp = Math.min(100, heroHp + 40);
  enemyTurn("You drink a potion.");
}

function block() {
  charged = true;
  enemyTurn("You block. Next attack is doubled!", 0.25);
}

function enemyTurn(text, multiplier = 1) {
  const damage = Math.round((random(5, 12) + level * 2) * multiplier);
  heroHp = Math.max(0, heroHp - damage);
  over = heroHp === 0;
  draw(over ? "You were defeated. Try again!" : `${text} Goblin hits for ${damage}.`);
}

function win() {
  over = true;
  exp += 50;
  let text = "You win! +50 exp";
  if (exp >= level * 100) {
    exp -= level * 100;
    level++;
    text = `Level up! You are now level ${level}.`;
  }
  localStorage.setItem("level", level);
  localStorage.setItem("exp", exp);
  draw(text);
}

function draw(text) {
  $("message").textContent = text;
  $("level").textContent = `Level ${level}`;
  $("exp").textContent = `${exp} / ${level * 100} exp`;
  $("hero-hp").textContent = `${heroHp} / 100`;
  $("enemy-hp").textContent = `${enemyHp} / ${enemyMax}`;

  $("exp-bar").style.width = `${exp / level}%`;
  $("hero-bar").style.width = `${heroHp}%`;
  $("enemy-bar").style.width = `${(enemyHp / enemyMax) * 100}%`;

  $("sword").disabled = over;
  $("potion").disabled = over || potions === 0;
  $("shield").disabled = over;
  $("next").disabled = !over;
}

$("sword").addEventListener("click", attack);
$("potion").addEventListener("click", heal);
$("shield").addEventListener("click", block);
$("next").addEventListener("click", newBattle);
newBattle();