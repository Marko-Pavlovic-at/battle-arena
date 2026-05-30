const healthBarPlayer = document.querySelector("#healthBarPlayer");
const healthBarMonster = document.querySelector("#healthBarMonster");
const attackBtn = document.querySelector("#attackBtn");
const winnerText = document.querySelector("#winnerText");
const resetBtn = document.querySelector("#resetBtn");
const playerHealthNumber = document.querySelector("#playerHealthNumber");
const monsterHealthNumber = document.querySelector("#monsterHealthNumber");

let win;
let lose;

resetBtn.addEventListener("click", (e) => {
  reset();
});

attackBtn.addEventListener("click", (e) => {
  if (win || lose) {
    return;
  }
  playerAttack();
  monsterAttack();
  winCond();
  renderHealth();
  console.log("Button clicked");
});

function winCond() {
  if (healthBarPlayer.value != 0 && healthBarMonster.value === 0) {
    healthBarMonster.value = 0;
    win = true;
    winnerText.innerText = "Player Won";
  } else if (healthBarMonster.value != 0 && healthBarPlayer.value === 0) {
    healthBarPlayer.value = 0;
    lose = true;
    winnerText.innerText = "Player lost";
  } else {
    winnerText.innerText = "Battle ongoing...";
  }
}
function reset() {
  healthBarMonster.value = 100;
  healthBarPlayer.value = 100;
  win = undefined;
  lose = undefined;
}

function playerAttack() {
  let damage = Math.floor(Math.random() * 30);
  healthBarMonster.value = healthBarMonster.value - damage;
}
function monsterAttack() {
  let damage = Math.floor(Math.random() * 50);
  healthBarPlayer.value = healthBarPlayer.value - damage;
}

function renderHealth() {
  monsterHealthNumber.innerText = `${healthBarMonster.value}`;
  playerHealthNumber.innerText = `${healthBarPlayer.value}`;
}

winCond();
renderHealth();
