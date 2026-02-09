const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const groundY = 380;
const gravity = 1800;
const moveSpeed = 300;
const jumpVelocity = -650;

const keys = new Set();
const storageKey = "hk-prototype-bindings";
const defaultBindings = {
  left: ["ArrowLeft", "KeyA"],
  right: ["ArrowRight", "KeyD"],
  jump: ["Space"],
};

const normalizeBindings = (bindings) => {
  if (!bindings || typeof bindings !== "object") {
    return null;
  }

  const normalized = {};
  for (const action of Object.keys(defaultBindings)) {
    const value = Array.isArray(bindings[action]) ? bindings[action] : [];
    normalized[action] = value.filter((code) => typeof code === "string");
  }

  return normalized;
};

const loadBindings = () => {
  const stored = localStorage.getItem(storageKey);
  if (!stored) {
    return null;
  }

  try {
    return normalizeBindings(JSON.parse(stored));
  } catch {
    return null;
  }
};

const saveBindings = () => {
  localStorage.setItem(storageKey, JSON.stringify(keyBindings));
};

let keyBindings = loadBindings() ?? defaultBindings;
let listeningAction = null;
const bindButtons = [...document.querySelectorAll(".bind-button")];
const bindLabels = [...document.querySelectorAll("[data-bind]")];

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

const formatKey = (code) => {
  const specialKeys = {
    ArrowLeft: "←",
    ArrowRight: "→",
    ArrowUp: "↑",
    ArrowDown: "↓",
    Space: "Space",
    ShiftLeft: "Shift",
    ShiftRight: "Shift",
    ControlLeft: "Ctrl",
    ControlRight: "Ctrl",
    AltLeft: "Alt",
    AltRight: "Alt",
  };

  if (specialKeys[code]) {
    return specialKeys[code];
  }

  if (code.startsWith("Key")) {
    return code.slice(3);
  }

  if (code.startsWith("Digit")) {
    return code.slice(5);
  }

  return code;
};

const updateBindUI = () => {
  bindLabels.forEach((label) => {
    const action = label.dataset.bind;
    if (!action) {
      return;
    }

    if (action === listeningAction) {
      label.textContent = "Press a key...";
      return;
    }

    const boundKeys = keyBindings[action] ?? [];
    label.textContent = boundKeys.length
      ? boundKeys.map(formatKey).join(" / ")
      : "Unbound";
  });

  bindButtons.forEach((button) => {
    button.classList.toggle(
      "is-listening",
      button.dataset.action === listeningAction
    );
  });
};

const setListeningAction = (action) => {
  listeningAction = action;
  updateBindUI();
};

const isBoundKey = (code) =>
  Object.values(keyBindings).some((list) => list.includes(code));

const removeKeyFromOtherActions = (code, currentAction) => {
  Object.entries(keyBindings).forEach(([action, list]) => {
    if (action !== currentAction) {
      keyBindings[action] = list.filter((item) => item !== code);
    }
  });
};

const handleKeyDown = (event) => {
  if (listeningAction) {
    if (event.code === "Escape") {
      setListeningAction(null);
      return;
    }

    removeKeyFromOtherActions(event.code, listeningAction);
    keyBindings[listeningAction] = [event.code];
    saveBindings();
    setListeningAction(null);
    return;
  }

  keys.add(event.code);

  if (isBoundKey(event.code)) {
    event.preventDefault();
  }

  const isJumpKey = (keyBindings.jump ?? []).includes(event.code);
  if (isJumpKey && player.onGround) {
    player.velocityY = jumpVelocity;
    player.onGround = false;
  }
};

const handleKeyUp = (event) => {
  keys.delete(event.code);
  if (isBoundKey(event.code)) {
    event.preventDefault();
  }
};

document.addEventListener("keydown", handleKeyDown);
document.addEventListener("keyup", handleKeyUp);

let lastTimestamp = performance.now();

bindButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setListeningAction(button.dataset.action ?? null);
  });
});

updateBindUI();

const updatePlayer = (deltaSeconds) => {
  const movingLeft = (keyBindings.left ?? []).some((code) => keys.has(code));
  const movingRight = (keyBindings.right ?? []).some((code) =>
    keys.has(code)
  );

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
