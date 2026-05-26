const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const size = 20;
const tileCount = 20;

let snake, direction, food, gameOver, score;

function initGame() {
  snake = [{ x: 10 * size, y: 10 * size }];
  direction = "RIGHT";
  food = randomFood();
  gameOver = false;
  score = 0;
}

function randomFood() {
  return {
    x: Math.floor(Math.random() * tileCount) * size,
    y: Math.floor(Math.random() * tileCount) * size
  };
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";

  // ✅ Restart on Enter key
  if (e.key === "Enter" && gameOver) {
    initGame();
  }
});

function draw() {
  if (gameOver) {
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Game Over", 130, 180);
    ctx.fillText("Score: " + score, 140, 210);
    ctx.fillText("Press ENTER to restart", 80, 240);
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Move snake
  let head = { ...snake[0] };

  if (direction === "UP") head.y -= size;
  if (direction === "DOWN") head.y += size;
  if (direction === "LEFT") head.x -= size;
  if (direction === "RIGHT") head.x += size;

  // ✅ Collision with walls
  if (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height
  ) {
    gameOver = true;
  }

  // ✅ Collision with self
  for (let part of snake) {
    if (head.x === part.x && head.y === part.y) {
      gameOver = true;
    }
  }

  snake.unshift(head);

  // ✅ Eating food
  if (head.x === food.x && head.y === food.y) {
    score++;
    food = randomFood();
  } else {
    snake.pop();
  }

  // Draw snake
  ctx.fillStyle = "lime";
  snake.forEach(part => ctx.fillRect(part.x, part.y, size, size));

  // Draw food
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, size, size);

  // ✅ Draw score
  ctx.fillStyle = "white";
  ctx.font = "16px Arial";
  ctx.fillText("Score: " + score, 10, 20);
}

// Start game
initGame();
setInterval(draw, 120);