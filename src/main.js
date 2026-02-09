const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const groundY = 380;
const gravity = 1800;
const moveSpeed = 300;
const jumpVelocity = -650;

const keys = new Set();

const player = {
  x: 120,
  y: groundY - 40,
  width: 40,
  height: 40,
  velocityX: 0,
  velocityY: 0,
  onGround: false,
};

const world = {
  width: canvas.width,
  height: canvas.height,
};

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const handleKeyDown = (event) => {
  keys.add(event.code);
  if (event.code === "Space" && player.onGround) {
    player.velocityY = jumpVelocity;
    player.onGround = false;
  }
};

const handleKeyUp = (event) => {
  keys.delete(event.code);
};

document.addEventListener("keydown", handleKeyDown);
document.addEventListener("keyup", handleKeyUp);

let lastTimestamp = performance.now();

const updatePlayer = (deltaSeconds) => {
  const movingLeft = keys.has("ArrowLeft") || keys.has("KeyA");
  const movingRight = keys.has("ArrowRight") || keys.has("KeyD");

  if (movingLeft && !movingRight) {
    player.velocityX = -moveSpeed;
  } else if (movingRight && !movingLeft) {
    player.velocityX = moveSpeed;
  } else {
    player.velocityX = 0;
  }

  player.velocityY += gravity * deltaSeconds;

  player.x += player.velocityX * deltaSeconds;
  player.y += player.velocityY * deltaSeconds;

  const floor = groundY - player.height;
  if (player.y >= floor) {
    player.y = floor;
    player.velocityY = 0;
    player.onGround = true;
  } else {
    player.onGround = false;
  }

  player.x = clamp(player.x, 0, world.width - player.width);
};

const drawWorld = () => {
  ctx.clearRect(0, 0, world.width, world.height);

  ctx.fillStyle = "#0b1018";
  ctx.fillRect(0, groundY, world.width, world.height - groundY);

  ctx.fillStyle = "#2c3a52";
  ctx.fillRect(0, groundY - 6, world.width, 6);

  ctx.fillStyle = "#e7ecf4";
  ctx.fillRect(player.x, player.y, player.width, player.height);
};

const gameLoop = (timestamp) => {
  const deltaSeconds = (timestamp - lastTimestamp) / 1000;
  lastTimestamp = timestamp;

  updatePlayer(deltaSeconds);
  drawWorld();
  requestAnimationFrame(gameLoop);
};

requestAnimationFrame(gameLoop);
