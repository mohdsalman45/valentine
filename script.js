const bgMusic = document.getElementById("bgMusic");
const main = document.getElementById("main");
const shyScreen = document.getElementById("shyScreen");
const celebration = document.getElementById("celebration");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const yesAgain = document.getElementById("yesAgain");
const waitBtn = document.getElementById("waitBtn");

// First YES
yesBtn.addEventListener("click", () => {
  bgMusic.play(); // 🎶 start romantic music
  main.classList.add("hidden");
  shyScreen.classList.remove("hidden");
});
bgMusic.volume = 0.4;

// Second YES (FINAL)
yesAgain.addEventListener("click", () => {
  shyScreen.classList.add("hidden");
  celebration.classList.remove("hidden");
  startCelebration();
});

// Make NO button escape
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Wait button teasing
waitBtn.addEventListener("click", () => {
  waitBtn.innerText = "NOPE 😏";
});

// Celebration effects
function startCelebration() {
  setInterval(createHeart, 200);
  setInterval(createBalloon, 600);
}
setTimeout(() => {
  document.getElementById("finalNote").classList.remove("hidden");
}, 3000);

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 4000);
}

function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.innerHTML = "🎈";
  balloon.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(balloon);

  setTimeout(() => balloon.remove(), 6000);
}
