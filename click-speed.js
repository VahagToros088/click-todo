const clicker = document.querySelector("#clicker");
const startButton = document.querySelector("#start");
const scoreText = document.querySelector("#score");
const liveText = document.querySelector("#live");
const timeText = document.querySelector("#time");
const bestText = document.querySelector("#best");
const result = document.querySelector("#result");
const hint = document.querySelector("#hint");

let count = 0;
let timeLeft = 10;
let timer = null;
let endTime = 0;
let best = Number(localStorage.getItem("bestScore")) || 0;
bestText.textContent = best;

function showScore() {
  scoreText.textContent = count;
  liveText.textContent = count;
  scoreText.style.color = count >= 70 ? "#4ade80" : count >= 40 ? "#fde047" : "#fb7185";
}

function reset() {
  clearInterval(timer);
  count = 0;
  timeLeft = 10;
  timeText.textContent = timeLeft;
  showScore();
  result.hidden = true;
  clicker.disabled = true;
  startButton.disabled = false;
  hint.textContent = "Press Start, then click the big button.";
}

function start() {
  reset();
  clicker.disabled = false;
  startButton.disabled = true;
  hint.textContent = "Go! Click as fast as you can!";
  endTime = Date.now() + 10000;
  // Check the real clock so the game lasts exactly 10 seconds
  timer = setInterval(function () {
    timeLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    timeText.textContent = timeLeft;
    if (timeLeft === 0) finish();
  }, 100);
}

function finish() {
  clearInterval(timer);
  clicker.disabled = true;
  startButton.disabled = false;
  hint.textContent = "Time is up!";
  let message;
  if (count >= 70) {
    message = "🏆 Lightning fast!";
  } else if (count >= 40) {
    message = "🔥 Great speed!";
  } else {
    message = "💪 Good start. Try again!";
  }
  if (count > best) {
    best = count;
    localStorage.setItem("bestScore", best);
    bestText.textContent = best;
    message += " New record!";
  }
  document.querySelector("#message").textContent = message;
  document.querySelector("#final").textContent = count;
  document.querySelector("#final").style.color = scoreText.style.color;
  document.querySelector("#cps").textContent = (count / 10).toFixed(1) + " clicks per second";
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

clicker.addEventListener("click", function () {
  if (Date.now() < endTime) {
    count++;
    showScore();
  }
});
// Holding a key down should not count as many clicks
clicker.addEventListener("keydown", function (event) {
  if (event.repeat) event.preventDefault();
});
startButton.addEventListener("click", start);
document.querySelector("#again").addEventListener("click", start);
document.querySelector("#restart").addEventListener("click", reset);
