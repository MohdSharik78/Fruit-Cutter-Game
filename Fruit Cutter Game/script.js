const fruit = document.getElementById("fruit");
const scoreText = document.getElementById("score");
const gameArea = document.getElementById("gameArea");

let score = 0;

// Random fruit emojis
const fruits = ["🍎", "🍌", "🍉", "🍓", "🍍", "🥝", "🍒"];

// Move fruit to random position
function moveFruit() {
  const maxX = gameArea.clientWidth - 80;
  const maxY = gameArea.clientHeight - 80;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  fruit.style.left = randomX + "px";
  fruit.style.top = randomY + "px";

  // Change random fruit emoji
  fruit.innerHTML = fruits[Math.floor(Math.random() * fruits.length)];
}

// Click event
fruit.addEventListener("click", () => {
  score++;
  scoreText.innerHTML = score;

  moveFruit();
});

// Initial position
moveFruit();

// Auto move every 1 second
setInterval(moveFruit, 1000);