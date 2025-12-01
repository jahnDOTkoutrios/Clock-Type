// Character definitions using a 6x4 grid
// Each character is defined by its tiles and their hand configurations
// Hand types: 'v' (vertical), 'h' (horizontal), 'tl', 'tr', 'bl', 'br' (corners)

// Convert hand types to rotation angles
// Each hand type defines one or two hands with specific angles
const HAND_ANGLES = {
  v: [
    { angle: 90, length: 0.6 },
    { angle: 270, length: 0.6 },
  ], // vertical - both hands form one line
  h: [
    { angle: 0, length: 0.6 },
    { angle: 180, length: 0.6 },
  ], // horizontal - both hands form one line
  tl: [
    { angle: 90, length: 0.5 },
    { angle: 0, length: 0.5 },
  ], // top-left corner
  tr: [
    { angle: 90, length: 0.5 },
    { angle: 180, length: 0.5 },
  ], // top-right corner
  bl: [
    { angle: 270, length: 0.5 },
    { angle: 0, length: 0.5 },
  ], // bottom-left corner
  br: [
    { angle: 270, length: 0.5 },
    { angle: 180, length: 0.5 },
  ], // bottom-right corner
  df: [
    { angle: 135, length: 0.5 },
    { angle: 135, length: 0.5 },
  ], // diagonal forward (/) - two overlapping handles at 135 deg
  db: [
    { angle: 225, length: 0.5 },
    { angle: 225, length: 0.5 },
  ], // diagonal backward (\) - two overlapping handles at 225 deg
  "": [
    { angle: 135, length: 0.6 },
    { angle: 315, length: 0.6 },
  ], // empty - diagonal to the left (same as db)
};

// CHARSET will be loaded from all.txt
let CHARSET = {
  A: [
    ["tl", "h", "h", "tr", "", ""],
    ["v", "tl", "tr", "v", "", ""],
    ["v", "bl", "br", "v", "", ""],
    ["v", "tl", "tr", "v", "", ""],
    ["v", "v", "v", "v", "", ""],
    ["bl", "br", "bl", "br", "", ""],
  ],
  B: [
    ["", "tl", "h", "tr", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "h", "tr", ""],
    ["", "v", "v", "v", "v", ""],
    ["", "v", "v", "v", "v", ""],
    ["", "bl", "h", "h", "br", ""],
  ],
  C: [
    ["", "tl", "h", "h", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "bl", "h", "h", "", ""],
  ],
  D: [
    ["", "tl", "h", "tr", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "bl", "h", "br", "", ""],
  ],
  E: [
    ["", "tl", "h", "h", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "h", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "bl", "h", "h", "", ""],
  ],
  F: [
    ["", "tl", "h", "h", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "h", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "bl", "", "", "", ""],
  ],
  G: [
    ["", "tl", "h", "h", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "h", "tl", ""],
    ["", "v", "v", "", "v", ""],
    ["", "v", "v", "", "v", ""],
    ["", "bl", "h", "h", "br", ""],
  ],
  H: [
    ["", "tl", "", "tl", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "bl", "", "bl", "", ""],
  ],
  I: [
    ["", "tl", "tr", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "bl", "br", "", "", ""],
  ],
  J: [
    ["", "h", "h", "tr", "", ""],
    ["", "", "", "v", "v", ""],
    ["", "", "", "v", "v", ""],
    ["", "", "", "v", "v", ""],
    ["", "tl", "", "v", "v", ""],
    ["", "bl", "h", "br", "", ""],
  ],
  K: [
    ["", "tl", "", "tl", "", ""],
    ["", "v", "v", "bl", "", ""],
    ["", "v", "v", "h", "", ""],
    ["", "v", "v", "tl", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "bl", "", "bl", "", ""],
  ],
  L: [
    ["", "tl", "", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "bl", "h", "h", "", ""],
  ],
  M: [
    ["", "tl", "", "", "tl", ""],
    ["", "v", "tl", "tr", "v", ""],
    ["", "v", "v", "v", "v", ""],
    ["", "v", "v", "v", "v", ""],
    ["", "v", "v", "v", "v", ""],
    ["", "bl", "bl", "bl", "bl", ""],
  ],
  N: [
    ["", "tl", "", "tl", "", ""],
    ["", "v", "tl", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "", "v", "", ""],
    ["", "bl", "", "bl", "", ""],
  ],
  O: [
    ["", "tl", "h", "tr", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "bl", "h", "br", "", ""],
  ],
  P: [
    ["", "tl", "h", "tr", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "h", "br", ""],
    ["", "v", "v", "", "", ""],
    ["", "bl", "", "", "", ""],
  ],
  Q: [
    ["", "tl", "h", "tr", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "tl", ""],
    ["", "bl", "h", "br", "bl", ""],
  ],
  R: [
    ["", "tl", "h", "tr", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "h", "br", ""],
    ["", "v", "v", "tl", "", ""],
    ["", "bl", "", "bl", "", ""],
  ],
  S: [
    ["", "tl", "h", "h", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "bl", "h", "h", "", ""],
    ["", "", "", "v", "v", ""],
    ["", "", "", "v", "v", ""],
    ["", "h", "h", "br", "", ""],
  ],
  T: [
    ["", "h", "h", "h", "", ""],
    ["", "", "tl", "", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "bl", "", "", ""],
  ],
  U: [
    ["", "tl", "", "tl", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "bl", "h", "br", "", ""],
  ],
  V: [
    ["tl", "", "", "", "tl", ""],
    ["v", "v", "", "v", "v", ""],
    ["v", "v", "", "v", "v", ""],
    ["v", "v", "", "v", "v", ""],
    ["bl", "br", "tl", "bl", "", ""],
    ["", "", "bl", "", "", ""],
  ],
  W: [
    ["tl", "", "", "", "tl"],
    ["v", "v", "", "v", "v"],
    ["v", "v", "v", "v", "v"],
    ["v", "v", "v", "v", "v"],
    ["v", "v", "v", "v", "v"],
    ["bl", "bl", "bl", "bl", "bl"],
  ],
  X: [
    ["tl", "", "", "", "tl", ""],
    ["v", "v", "", "v", "v", ""],
    ["bl", "br", "tl", "bl", "br", ""],
    ["tl", "tr", "bl", "br", "tr", ""],
    ["v", "v", "", "v", "v", ""],
    ["bl", "", "", "", "bl", ""],
  ],
  Y: [
    ["tl", "", "", "", "tl", ""],
    ["v", "v", "", "v", "v", ""],
    ["bl", "br", "tl", "bl", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "bl", "", "", ""],
  ],
  Z: [
    ["", "h", "h", "h", "h", ""],
    ["", "", "", "bl", "br", ""],
    ["", "", "tl", "br", "", ""],
    ["", "tl", "br", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "bl", "h", "h", "h", ""],
  ],
  " ": [
    ["", "", "", "", "", ""],
    ["", "", "", "", "", ""],
    ["", "", "", "", "", ""],
    ["", "", "", "", "", ""],
    ["", "", "", "", "", ""],
    ["", "", "", "", "", ""],
  ],
  0: [
    ["", "", "h", "", "", ""],
    ["", "tl", "", "tr", "", ""],
    ["", "v", "", "v", "", ""],
    ["", "v", "", "v", "", ""],
    ["", "v", "", "br", "", ""],
    ["", "bl", "h", "", "", ""],
  ],
  1: [
    ["", "", "tl", "", "", ""],
    ["", "tl", "v", "", "", ""],
    ["", "", "v", "", "", ""],
    ["", "", "v", "", "", ""],
    ["", "", "v", "", "", ""],
    ["", "h", "bl", "h", "", ""],
  ],
  2: [
    ["", "", "h", "h", "", ""],
    ["", "", "", "v", "", ""],
    ["", "", "h", "br", "", ""],
    ["", "tl", "", "", "", ""],
    ["", "v", "", "", "", ""],
    ["", "bl", "h", "h", "", ""],
  ],
  3: [
    ["", "h", "h", "h", "", ""],
    ["", "", "", "v", "", ""],
    ["", "", "h", "v", "", ""],
    ["", "", "", "v", "", ""],
    ["", "", "", "br", "", ""],
    ["", "h", "h", "", "", ""],
  ],
  4: [
    ["", "tl", "", "tl", "", ""],
    ["", "v", "", "v", "", ""],
    ["", "v", "h", "v", "", ""],
    ["", "bl", "", "v", "", ""],
    ["", "", "", "v", "", ""],
    ["", "", "", "bl", "", ""],
  ],
  5: [
    ["", "h", "h", "h", "", ""],
    ["", "v", "", "", "", ""],
    ["", "v", "h", "h", "", ""],
    ["", "", "", "v", "", ""],
    ["", "", "", "br", "", ""],
    ["", "h", "h", "", "", ""],
  ],
  6: [
    ["", "", "h", "h", "", ""],
    ["", "tl", "", "", "", ""],
    ["", "v", "h", "h", "", ""],
    ["", "v", "", "tr", "", ""],
    ["", "v", "", "br", "", ""],
    ["", "bl", "h", "", "", ""],
  ],
  7: [
    ["", "h", "h", "h", "", ""],
    ["", "", "", "v", "", ""],
    ["", "", "", "v", "", ""],
    ["", "", "h", "bl", "", ""],
    ["", "", "v", "", "", ""],
    ["", "", "bl", "", "", ""],
  ],
  8: [
    ["", "", "h", "", "", ""],
    ["", "tl", "", "tr", "", ""],
    ["", "v", "h", "v", "", ""],
    ["", "v", "", "v", "", ""],
    ["", "v", "", "br", "", ""],
    ["", "bl", "h", "", "", ""],
  ],
  9: [
    ["", "", "h", "", "", ""],
    ["", "tl", "", "tr", "", ""],
    ["", "v", "h", "v", "", ""],
    ["", "bl", "", "v", "", ""],
    ["", "", "", "br", "", ""],
    ["", "h", "h", "", "", ""],
  ],
  "!": [
    ["", "tl", "", "", "", ""],
    ["", "v", "", "", "", ""],
    ["", "v", "", "", "", ""],
    ["", "bl", "", "", "", ""],
    ["", "", "", "", "", ""],
    ["", "h", "", "", "", ""],
  ],
  "?": [
    ["", "", "h", "", "", ""],
    ["", "", "", "tr", "", ""],
    ["", "", "h", "br", "", ""],
    ["", "", "bl", "", "", ""],
    ["", "", "", "", "", ""],
    ["", "", "h", "", "", ""],
  ],
  // Lowercase letters
  a: [
    ["", "", "", "", "", ""],
    ["", "", "h", "h", "", ""],
    ["", "", "", "v", "v", ""],
    ["", "", "h", "v", "v", ""],
    ["", "", "v", "v", "v", ""],
    ["", "", "bl", "h", "br", ""],
  ],
  b: [
    ["", "tl", "", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "h", "tr", ""],
    ["", "v", "v", "v", "v", ""],
    ["", "v", "v", "v", "v", ""],
    ["", "bl", "h", "h", "br", ""],
  ],
  c: [
    ["", "", "", "", "", ""],
    ["", "", "h", "h", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "bl", "h", "", ""],
  ],
  d: [
    ["", "", "", "tl", "", ""],
    ["", "", "", "v", "v", ""],
    ["", "", "h", "v", "v", ""],
    ["", "", "v", "v", "v", ""],
    ["", "", "v", "v", "v", ""],
    ["", "", "bl", "h", "br", ""],
  ],
  e: [
    ["", "", "", "", "", ""],
    ["", "", "tl", "tr", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "h", "h", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "bl", "h", "", ""],
  ],
  f: [
    ["", "", "tl", "tr", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "h", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "bl", "", "", ""],
  ],
  g: [
    ["", "", "", "", "", ""],
    ["", "", "tl", "h", "tr", ""],
    ["", "", "v", "v", "v", ""],
    ["", "", "v", "v", "v", ""],
    ["", "", "bl", "h", "v", ""],
    ["", "h", "h", "h", "br", ""],
  ],
  h: [
    ["", "tl", "", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "h", "tr", ""],
    ["", "v", "v", "v", "v", ""],
    ["", "v", "v", "v", "v", ""],
    ["", "bl", "", "", "bl", ""],
  ],
  i: [
    ["", "", "h", "", "", ""],
    ["", "", "", "", "", ""],
    ["", "", "tl", "", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "bl", "", "", ""],
  ],
  j: [
    ["", "", "", "h", "", ""],
    ["", "", "", "", "", ""],
    ["", "", "", "tl", "", ""],
    ["", "", "", "v", "v", ""],
    ["", "", "", "v", "v", ""],
    ["", "tl", "h", "br", "", ""],
  ],
  k: [
    ["", "tl", "", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "tl", "", ""],
    ["", "v", "v", "h", "", ""],
    ["", "v", "v", "tl", "", ""],
    ["", "bl", "", "bl", "", ""],
  ],
  l: [
    ["", "tl", "", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "v", "v", "", "", ""],
    ["", "bl", "", "", "", ""],
  ],
  m: [
    ["", "", "", "", "", ""],
    ["tl", "h", "tl", "h", "tl"],
    ["v", "v", "v", "v", "v"],
    ["v", "v", "v", "v", "v"],
    ["v", "v", "v", "v", "v"],
    ["bl", "", "bl", "", "bl"],
  ],
  n: [
    ["", "", "", "", "", ""],
    ["", "tl", "h", "tr", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "bl", "", "bl", "", ""],
  ],
  o: [
    ["", "", "", "", "", ""],
    ["", "", "tl", "tr", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "bl", "br", "", ""],
  ],
  p: [
    ["", "", "", "", "", ""],
    ["", "tl", "h", "tr", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "h", "br", ""],
    ["", "bl", "", "", "", ""],
  ],
  q: [
    ["", "", "", "", "", ""],
    ["", "tl", "h", "tr", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "bl", "h", "v", "", ""],
    ["", "", "", "bl", "", ""],
  ],
  r: [
    ["", "", "", "", "", ""],
    ["", "", "tl", "h", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "bl", "", "", ""],
  ],
  s: [
    ["", "", "", "", "", ""],
    ["", "", "tl", "h", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "bl", "h", "", ""],
    ["", "", "", "v", "", ""],
    ["", "h", "h", "br", "", ""],
  ],
  t: [
    ["", "", "tl", "", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "h", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "v", "v", "", ""],
    ["", "", "bl", "h", "", ""],
  ],
  u: [
    ["", "", "", "", "", ""],
    ["", "tl", "", "tl", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "v", "v", "v", "", ""],
    ["", "bl", "h", "br", "", ""],
  ],
  v: [
    ["", "", "", "", "", ""],
    ["", "tl", "", "tl", "", ""],
    ["", "v", "", "v", "", ""],
    ["", "v", "", "v", "", ""],
    ["", "bl", "br", "bl", "", ""],
    ["", "", "bl", "", "", ""],
  ],
  w: [
    ["", "", "", "", "", ""],
    ["tl", "", "", "", "tl"],
    ["v", "", "v", "", "v"],
    ["v", "", "v", "", "v"],
    ["v", "v", "v", "v", "v"],
    ["bl", "bl", "bl", "bl", "bl"],
  ],
  x: [
    ["", "", "", "", "", ""],
    ["", "tl", "", "tl", "", ""],
    ["", "bl", "br", "bl", "", ""],
    ["", "tl", "tr", "tr", "", ""],
    ["", "v", "", "v", "", ""],
    ["", "bl", "", "bl", "", ""],
  ],
  y: [
    ["", "", "", "", "", ""],
    ["", "tl", "", "tl", "", ""],
    ["", "v", "", "v", "", ""],
    ["", "v", "", "v", "", ""],
    ["", "bl", "h", "v", "", ""],
    ["", "h", "h", "br", "", ""],
  ],
  z: [
    ["", "", "", "", "", ""],
    ["", "", "h", "h", "", ""],
    ["", "", "", "bl", "", ""],
    ["", "", "tl", "br", "", ""],
    ["", "", "v", "", "", ""],
    ["", "", "bl", "h", "", ""],
  ],
};

// Global state
let displayTiles = [];
let isAnimating = false;
let isLooping = false;
let loopInterval = null;
let loopDirection = true; // true = text1 to text2, false = text2 to text1
let currentLoopFunction = null; // Store the loop function to resume
let hasStartedLoop = false; // Track if loop has been started before
let isRandomMode = false; // Track if random mode is active
let randomModeAnimationFrame = null; // Store animation frame for random mode
let randomModeInterval = null; // Store interval for random mode morphing
let isExplosionMode = false; // Track if explosion mode is active
let explosionModeAnimationFrame = null; // Store animation frame for explosion mode

// Color palette - 10 saturated colors
const COLORS = [
  "#9900ff", // purple (0)
  "#ff0066", // pink-red (1)
  "#ff6600", // orange (2)
  "#ffcc00", // yellow (3)
  "#00ff66", // green (4)
  "#00ffcc", // cyan (5)
  "#0066ff", // blue (6)
  "#6600ff", // indigo (7)
  "#ff0099", // magenta (8)
  "#ff3300", // red (9)
];

// Function to set active color
function setActiveColor(colorIndex) {
  const color = COLORS[colorIndex];
  document.body.style.setProperty("--active-color", color);
}

// Function to create a tile element with animatable hands
function createTile(handType, row, col) {
  const tile = document.createElement("div");
  tile.className = "tile";
  tile.dataset.row = row;
  tile.dataset.col = col;

  const hands = HAND_ANGLES[handType] || [];

  hands.forEach((handData, index) => {
    const hand = document.createElement("div");
    // Set active class if not empty cell
    const handClass =
      handType === "" ? "hand animatable" : "hand animatable active";
    hand.className = handClass;
    hand.style.transform = `rotate(${handData.angle}deg)`;
    hand.style.width = `${handData.length * 100}%`;
    hand.dataset.handIndex = index;
    tile.appendChild(hand);
  });

  return tile;
}

// Function to create a character display
function createCharacter(char, charIndex) {
  // Try the exact character first (preserves case)
  let charData = CHARSET[char];

  // If not found, try uppercase
  if (!charData) {
    charData = CHARSET[char.toUpperCase()];
  }

  // If still not found, use space
  if (!charData) {
    return createCharacter(" ", charIndex);
  }

  const charElement = document.createElement("div");
  charElement.className = "character";
  charElement.dataset.charIndex = charIndex;

  // Create 6x4 grid
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      const handType = charData[row][col];
      const tile = createTile(handType, row, col);
      tile.dataset.currentType = handType;
      charElement.appendChild(tile);
    }
  }

  return charElement;
}

// Function to render text
function renderText(text) {
  const displayArea = document.getElementById("display");
  displayArea.innerHTML = "";

  if (!text) return;

  // Pad text to 5 characters
  const paddedText = text.padEnd(5, " ");

  for (let i = 0; i < paddedText.length; i++) {
    const char = paddedText[i];
    const charElement = createCharacter(char, i);
    displayArea.appendChild(charElement);
  }
}

// Function to get shortest rotation angle
function getShortestRotation(from, to) {
  let diff = to - from;
  while (diff > 180) diff -= 360;
  while (diff < -180) diff += 360;
  return diff;
}

// Animation function to morph from one word to another
function animateMorph(fromText, toText) {
  if (isAnimating) return;
  isAnimating = true;

  const displayArea = document.getElementById("display");
  const characters = displayArea.querySelectorAll(".character");

  const paddedFrom = fromText.padEnd(5, " ");
  const paddedTo = toText.padEnd(5, " ");

  const duration = 2000; // 2 seconds
  const startTime = Date.now();

  function animate() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = easeInOutCubic(progress);

    characters.forEach((charElement, charIndex) => {
      const fromChar = paddedFrom[charIndex];
      const toChar = paddedTo[charIndex];

      const fromData =
        CHARSET[fromChar] || CHARSET[fromChar.toUpperCase()] || CHARSET[" "];
      const toData =
        CHARSET[toChar] || CHARSET[toChar.toUpperCase()] || CHARSET[" "];

      const tiles = charElement.querySelectorAll(".tile");

      tiles.forEach((tile, tileIndex) => {
        const row = Math.floor(tileIndex / 4);
        const col = tileIndex % 4;

        const fromType = fromData[row][col];
        const toType = toData[row][col];

        const fromHands = HAND_ANGLES[fromType] || [];
        const toHands = HAND_ANGLES[toType] || [];

        // Clear existing hands and create new ones if needed
        if (progress === 0) {
          tile.innerHTML = "";
          const maxHands = Math.max(fromHands.length, toHands.length, 2);
          for (let i = 0; i < maxHands; i++) {
            const hand = document.createElement("div");
            // Start with the color from the original state (yellow if part of letter)
            const handClass =
              fromType === "" ? "hand animatable" : "hand animatable active";
            hand.className = handClass;
            tile.appendChild(hand);
          }
        }

        const hands = tile.querySelectorAll(".hand");

        hands.forEach((hand, handIndex) => {
          const fromHand = fromHands[handIndex];
          const toHand = toHands[handIndex];

          // If either fromHand or toHand doesn't exist, hide the hand or use the first hand's angle
          if (!fromHand && !toHand) {
            hand.style.opacity = "0";
            return;
          }

          const fromAngle = fromHand
            ? fromHand.angle
            : toHand
            ? toHand.angle
            : 0;
          const toAngle = toHand ? toHand.angle : fromHand ? fromHand.angle : 0;

          const rotationDiff = getShortestRotation(fromAngle, toAngle);
          const currentAngle = fromAngle + rotationDiff * easeProgress;

          // Calculate opacity based on whether the hand exists in from/to states
          let opacity = 1;
          if (!fromHand && toHand) {
            // Fading in
            opacity = easeProgress;
          } else if (fromHand && !toHand) {
            // Fading out
            opacity = 1 - easeProgress;
          }

          hand.style.transform = `rotate(${currentAngle}deg)`;
          hand.style.width = `60%`;
          hand.style.opacity = opacity;

          // Update color at the end of animation
          if (progress === 1) {
            if (toType === "") {
              hand.classList.remove("active");
            } else {
              hand.classList.add("active");
            }
          }
        });
      });
    });

    if (progress < 1 && isLooping) {
      requestAnimationFrame(animate);
    } else {
      isAnimating = false;
    }
  }

  animate();
}

// Easing function
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Extremely snappy easing: starts slow and gets VERY fast at the end
function easeInExpo(t) {
  return t === 0 ? 0 : Math.pow(2, 10 * t - 10);
}

// Ultra extreme snappy easing: even faster at the end
function easeInCirc(t) {
  return 1 - Math.sqrt(1 - Math.pow(t, 2));
}

// Snappy easing: starts slow and accelerates rapidly
function easeInQuart(t) {
  return t * t * t * t;
}

// Random mode: clock hands move continuously like a real clock
function startRandomMode() {
  if (isRandomMode) return;

  // Stop any existing loop
  if (isLooping) {
    isLooping = false;
    isAnimating = false;
    if (loopInterval) {
      clearTimeout(loopInterval);
      loopInterval = null;
    }
    document.getElementById("playButton").textContent = "PLAY";
  }

  isRandomMode = true;
  const displayArea = document.getElementById("display");
  const startTime = Date.now();
  let lastMorphTime = startTime;
  let isMorphing = false;
  let isUnmorphing = false;
  let morphStartTime = 0;
  let unmorphStartTime = 0;
  const morphDuration = 2000; // 2 seconds for morphing
  const unmorphDuration = 2000; // 2 seconds for unmorphing
  const morphInterval = 1500; // Morph every 1.5 seconds
  const wordHoldDuration = 1500; // Hold the word for 1.5 seconds

  // Get the first word configuration
  const text1 = document.getElementById("textInput1").value || "HELLO";
  const paddedText = text1.padEnd(5, " ");

  // Store target angles for the first word
  const targetConfigs = [];
  for (let charIndex = 0; charIndex < paddedText.length; charIndex++) {
    const char = paddedText[charIndex];
    const charData =
      CHARSET[char] || CHARSET[char.toUpperCase()] || CHARSET[" "];
    const tiles = [];
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 4; col++) {
        const handType = charData[row][col];
        const hands = HAND_ANGLES[handType] || [];
        tiles.push({ handType, hands });
      }
    }
    targetConfigs.push(tiles);
  }

  // Store random starting positions and clock offsets for each hand
  const handRandomOffsets = new Map();

  function animateClockMode() {
    if (!isRandomMode) return;

    const currentTime = Date.now();
    const elapsed = currentTime - startTime;

    // Check if it's time to morph to word
    if (
      !isMorphing &&
      !isUnmorphing &&
      currentTime - lastMorphTime >= morphInterval
    ) {
      isMorphing = true;
      morphStartTime = currentTime;
    }

    // Check if it's time to unmorph back to clock mode
    if (
      isMorphing &&
      !isUnmorphing &&
      currentTime - morphStartTime >= morphDuration + wordHoldDuration
    ) {
      isMorphing = false;
      isUnmorphing = true;
      unmorphStartTime = currentTime;
    }

    // End unmorph phase
    if (isUnmorphing && currentTime - unmorphStartTime >= unmorphDuration) {
      isUnmorphing = false;
      lastMorphTime = currentTime;
    }

    const characters = displayArea.querySelectorAll(".character");

    characters.forEach((charElement, charIndex) => {
      const tiles = charElement.querySelectorAll(".tile");
      const targetConfig = targetConfigs[charIndex];

      tiles.forEach((tile, tileIndex) => {
        const hands = tile.querySelectorAll(".hand");
        const targetTile = targetConfig[tileIndex];

        hands.forEach((hand, handIndex) => {
          const handKey = `${charIndex}-${tileIndex}-${handIndex}`;

          // Initialize random offset for this hand if not exists
          if (!handRandomOffsets.has(handKey)) {
            // First hand (index 0) is faster like a minute hand, second hand (index 1) is slower like an hour hand
            const speed =
              handIndex === 0
                ? 5 + Math.random() * 4 // Minute hand: 5-9 degrees per second
                : 0.5 + Math.random() * 1.5; // Hour hand: 0.5-2 degrees per second

            handRandomOffsets.set(handKey, {
              offset: Math.random() * 360,
              speed: speed,
            });
          }

          const handOffset = handRandomOffsets.get(handKey);

          if (isMorphing) {
            // Morphing phase: transition to first word configuration
            const morphProgress = Math.min(
              (currentTime - morphStartTime) / morphDuration,
              1
            );
            const easeProgress = easeInOutCubic(morphProgress);

            // Get current angle from the hand's transform
            const currentTransform = hand.style.transform;
            const currentAngleMatch =
              currentTransform.match(/rotate\(([^)]+)deg\)/);
            const currentAngle = currentAngleMatch
              ? parseFloat(currentAngleMatch[1])
              : 0;

            // Get target angle from targetConfig
            const targetHand = targetTile.hands[handIndex];
            const targetAngle = targetHand ? targetHand.angle : currentAngle;

            // Calculate shortest rotation
            const rotationDiff = getShortestRotation(currentAngle, targetAngle);
            const newAngle = currentAngle + rotationDiff * easeProgress;

            hand.style.transform = `rotate(${newAngle}deg)`;

            // Update color based on target config
            if (targetTile.handType === "") {
              hand.classList.remove("active");
            } else {
              hand.classList.add("active");
            }
          } else if (isUnmorphing) {
            // Unmorphing phase: transition back to random clock mode
            const unmorphProgress = Math.min(
              (currentTime - unmorphStartTime) / unmorphDuration,
              1
            );
            const easeProgress = easeInOutCubic(unmorphProgress);

            // Get current angle (should be at word position)
            const currentTransform = hand.style.transform;
            const currentAngleMatch =
              currentTransform.match(/rotate\(([^)]+)deg\)/);
            const currentAngle = currentAngleMatch
              ? parseFloat(currentAngleMatch[1])
              : 0;

            // Calculate what the clock angle should be at this moment
            const clockAngle =
              (handOffset.offset + (elapsed / 1000) * handOffset.speed) % 360;

            // Transition from current angle to clock angle
            const rotationDiff = getShortestRotation(currentAngle, clockAngle);
            const newAngle = currentAngle + rotationDiff * easeProgress;

            hand.style.transform = `rotate(${newAngle}deg)`;

            // Keep hands active during unmorphing
            hand.classList.add("active");
          } else {
            // Clock mode: hands move continuously like clock hands with random offsets
            const clockAngle =
              (handOffset.offset + (elapsed / 1000) * handOffset.speed) % 360;
            hand.style.transform = `rotate(${clockAngle}deg)`;

            // Keep hands active during clock mode
            hand.classList.add("active");
          }
        });
      });
    });

    randomModeAnimationFrame = requestAnimationFrame(animateClockMode);
  }

  // Initialize display with current text if needed
  const currentDisplay = displayArea.querySelectorAll(".character");
  if (currentDisplay.length === 0) {
    renderText(text1);
  }

  // Start the animation
  animateClockMode();
}

function stopRandomMode() {
  isRandomMode = false;
  if (randomModeAnimationFrame) {
    cancelAnimationFrame(randomModeAnimationFrame);
    randomModeAnimationFrame = null;
  }
  if (randomModeInterval) {
    clearInterval(randomModeInterval);
    randomModeInterval = null;
  }
}

// Explosion mode: like random mode but tiles explode outward with physics
function startExplosionMode() {
  if (isExplosionMode) return;

  // Stop any existing loop or random mode
  if (isLooping) {
    isLooping = false;
    isAnimating = false;
    if (loopInterval) {
      clearTimeout(loopInterval);
      loopInterval = null;
    }
    document.getElementById("playButton").textContent = "PLAY";
  }

  if (isRandomMode) {
    stopRandomMode();
  }

  isExplosionMode = true;
  const displayArea = document.getElementById("display");
  const startTime = Date.now();
  let lastMorphTime = startTime;
  let isMorphing = false;
  let isUnmorphing = false;
  let morphStartTime = 0;
  let unmorphStartTime = 0;
  const morphDuration = 1200; // Faster snap to word
  const unmorphDuration = 2000;
  const explosionDuration = 2000; // Time in explosion mode before morphing to word
  const wordHoldDuration = 1500;

  // Get the first word configuration
  const text1 = document.getElementById("textInput1").value || "HELLO";
  const paddedText = text1.padEnd(5, " ");

  // Store target angles for the first word
  const targetConfigs = [];
  for (let charIndex = 0; charIndex < paddedText.length; charIndex++) {
    const char = paddedText[charIndex];
    const charData =
      CHARSET[char] || CHARSET[char.toUpperCase()] || CHARSET[" "];
    const tiles = [];
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 4; col++) {
        const handType = charData[row][col];
        const hands = HAND_ANGLES[handType] || [];
        tiles.push({ handType, hands });
      }
    }
    targetConfigs.push(tiles);
  }

  // Store random starting positions and clock offsets for each hand
  const handRandomOffsets = new Map();

  // Store physics for each tile (position, velocity)
  const tilePhysics = new Map();

  // Get viewport dimensions for bounce detection
  const getViewportBounds = () => {
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  };

  function animateExplosionMode() {
    if (!isExplosionMode) return;

    const currentTime = Date.now();
    const elapsed = currentTime - startTime;

    // Check if it's time to morph to word (after explosion phase)
    if (
      !isMorphing &&
      !isUnmorphing &&
      currentTime - lastMorphTime >= explosionDuration
    ) {
      isMorphing = true;
      morphStartTime = currentTime;
    }

    // Check if it's time to unmorph back to explosion mode (after word hold)
    if (
      isMorphing &&
      !isUnmorphing &&
      currentTime - morphStartTime >= morphDuration + wordHoldDuration
    ) {
      isMorphing = false;
      isUnmorphing = true;
      unmorphStartTime = currentTime;
    }

    // End unmorph phase and return to explosion
    if (isUnmorphing && currentTime - unmorphStartTime >= unmorphDuration) {
      isUnmorphing = false;
      lastMorphTime = currentTime; // Reset timer for next explosion phase
    }

    const characters = displayArea.querySelectorAll(".character");
    const bounds = getViewportBounds();

    characters.forEach((charElement, charIndex) => {
      const tiles = charElement.querySelectorAll(".tile");
      const targetConfig = targetConfigs[charIndex];

      tiles.forEach((tile, tileIndex) => {
        const tileKey = `${charIndex}-${tileIndex}`;
        const hands = tile.querySelectorAll(".hand");
        const targetTile = targetConfig[tileIndex];

        // Initialize physics for this tile if not exists
        if (!tilePhysics.has(tileKey)) {
          const rect = tile.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;

          // Calculate explosion direction from center of screen
          const screenCenterX = bounds.width / 2;
          const screenCenterY = bounds.height / 2;
          const angle = Math.atan2(
            centerY - screenCenterY,
            centerX - screenCenterX
          );

          // Random explosion strength
          const strength = 150 + Math.random() * 250;

          tilePhysics.set(tileKey, {
            originalX: centerX,
            originalY: centerY,
            x: 0,
            y: 0,
            vx: Math.cos(angle) * strength,
            vy: Math.sin(angle) * strength,
            damping: 0.98,
            bounce: 0.7,
          });
        }

        const physics = tilePhysics.get(tileKey);

        // Update physics during non-morph phases
        if (!isMorphing) {
          // Apply velocity
          physics.x += physics.vx * 0.016; // Assuming ~60fps
          physics.y += physics.vy * 0.016;

          // Apply damping
          physics.vx *= physics.damping;
          physics.vy *= physics.damping;

          // Check bounds and bounce
          const currentRect = tile.getBoundingClientRect();
          const tileLeft =
            physics.originalX + physics.x - currentRect.width / 2;
          const tileRight =
            physics.originalX + physics.x + currentRect.width / 2;
          const tileTop =
            physics.originalY + physics.y - currentRect.height / 2;
          const tileBottom =
            physics.originalY + physics.y + currentRect.height / 2;

          if (tileLeft <= 0 || tileRight >= bounds.width) {
            physics.vx *= -physics.bounce;
            if (tileLeft <= 0)
              physics.x = -physics.originalX + currentRect.width / 2;
            if (tileRight >= bounds.width)
              physics.x =
                bounds.width - physics.originalX - currentRect.width / 2;
          }

          if (tileTop <= 0 || tileBottom >= bounds.height) {
            physics.vy *= -physics.bounce;
            if (tileTop <= 0)
              physics.y = -physics.originalY + currentRect.height / 2;
            if (tileBottom >= bounds.height)
              physics.y =
                bounds.height - physics.originalY - currentRect.height / 2;
          }
        }

        // Apply position transform during morph/unmorph transitions
        if (isMorphing) {
          // Morphing to word: extremely snappy - starts slow, ends VERY fast
          const progress = Math.min(
            (currentTime - morphStartTime) / morphDuration,
            1
          );
          const easeProgress = easeInExpo(progress);

          // Transition from exploded position to original (0, 0)
          const currentX = physics.x * (1 - easeProgress);
          const currentY = physics.y * (1 - easeProgress);
          tile.style.transform = `translate(${currentX}px, ${currentY}px)`;
        } else if (isUnmorphing) {
          // Unmorphing back to explosion: use easeInQuart for acceleration
          const progress = Math.min(
            (currentTime - unmorphStartTime) / unmorphDuration,
            1
          );
          const easeProgress = easeInQuart(progress);

          // Transition from original (0, 0) back to exploded position
          const currentX = physics.x * easeProgress;
          const currentY = physics.y * easeProgress;
          tile.style.transform = `translate(${currentX}px, ${currentY}px)`;
        } else {
          // Normal explosion mode - apply full physics
          tile.style.transform = `translate(${physics.x}px, ${physics.y}px)`;
        }

        // Animate clock hands
        hands.forEach((hand, handIndex) => {
          const handKey = `${charIndex}-${tileIndex}-${handIndex}`;

          // Initialize random offset for this hand if not exists
          if (!handRandomOffsets.has(handKey)) {
            const speed =
              handIndex === 0
                ? 5 + Math.random() * 4
                : 0.5 + Math.random() * 1.5;

            handRandomOffsets.set(handKey, {
              offset: Math.random() * 360,
              speed: speed,
            });
          }

          const handOffset = handRandomOffsets.get(handKey);

          if (isMorphing) {
            // Morphing phase: sync with tile animation using same easing
            const morphProgress = Math.min(
              (currentTime - morphStartTime) / morphDuration,
              1
            );
            const easeProgress = easeInExpo(morphProgress);

            const currentTransform = hand.style.transform;
            const currentAngleMatch =
              currentTransform.match(/rotate\(([^)]+)deg\)/);
            const currentAngle = currentAngleMatch
              ? parseFloat(currentAngleMatch[1])
              : 0;

            const targetHand = targetTile.hands[handIndex];
            const targetAngle = targetHand ? targetHand.angle : currentAngle;

            const rotationDiff = getShortestRotation(currentAngle, targetAngle);
            const newAngle = currentAngle + rotationDiff * easeProgress;

            hand.style.transform = `rotate(${newAngle}deg)`;

            if (targetTile.handType === "") {
              hand.classList.remove("active");
            } else {
              hand.classList.add("active");
            }
          } else if (isUnmorphing) {
            // Unmorphing phase: sync with tile animation using same easing
            const unmorphProgress = Math.min(
              (currentTime - unmorphStartTime) / unmorphDuration,
              1
            );
            const easeProgress = easeInQuart(unmorphProgress);

            const currentTransform = hand.style.transform;
            const currentAngleMatch =
              currentTransform.match(/rotate\(([^)]+)deg\)/);
            const currentAngle = currentAngleMatch
              ? parseFloat(currentAngleMatch[1])
              : 0;

            const clockAngle =
              (handOffset.offset + (elapsed / 1000) * handOffset.speed) % 360;

            const rotationDiff = getShortestRotation(currentAngle, clockAngle);
            const newAngle = currentAngle + rotationDiff * easeProgress;

            hand.style.transform = `rotate(${newAngle}deg)`;
            hand.classList.add("active");
          } else {
            // Clock mode: hands move continuously
            const clockAngle =
              (handOffset.offset + (elapsed / 1000) * handOffset.speed) % 360;
            hand.style.transform = `rotate(${clockAngle}deg)`;
            hand.classList.add("active");
          }
        });
      });
    });

    explosionModeAnimationFrame = requestAnimationFrame(animateExplosionMode);
  }

  // Initialize display with current text if needed
  const currentDisplay = displayArea.querySelectorAll(".character");
  if (currentDisplay.length === 0) {
    renderText(text1);
  }

  // Start the animation
  animateExplosionMode();
}

function stopExplosionMode() {
  isExplosionMode = false;
  if (explosionModeAnimationFrame) {
    cancelAnimationFrame(explosionModeAnimationFrame);
    explosionModeAnimationFrame = null;
  }

  // Reset all tile transforms
  const displayArea = document.getElementById("display");
  const tiles = displayArea.querySelectorAll(".tile");
  tiles.forEach((tile) => {
    tile.style.transform = "";
  });
}

// Event listeners
document.getElementById("textInput1").addEventListener("input", (e) => {
  if (!isAnimating && !isRandomMode && !isExplosionMode) {
    renderText(e.target.value || " ");
  }
});

document.getElementById("textInput2").addEventListener("input", (e) => {
  // Input changes will be automatically picked up on the next loop iteration
});

// K hotkey to toggle invert mode (only when not typing in input fields)
// R hotkey to toggle random mode (only when not typing in input fields)
// E hotkey to toggle explosion mode (only when not typing in input fields)
// Space bar to play/pause (only when not typing in input fields)
// Number keys 1-0 to change active color (only when not typing in input fields)
document.addEventListener("keydown", (e) => {
  const activeElement = document.activeElement;
  const isTyping =
    activeElement.tagName === "INPUT" || activeElement.tagName === "TEXTAREA";

  // K key for invert mode
  if (e.key === "k" || e.key === "K") {
    if (!isTyping) {
      e.preventDefault();
      document.body.classList.toggle("inverted");
    }
  }

  // R key for random mode
  if (e.key === "r" || e.key === "R") {
    if (!isTyping) {
      e.preventDefault();
      if (isRandomMode) {
        stopRandomMode();
        // Render the current first text
        const text1 = document.getElementById("textInput1").value || "HELLO";
        renderText(text1);
      } else {
        // Stop explosion mode if it's active
        if (isExplosionMode) {
          stopExplosionMode();
        }
        startRandomMode();
      }
    }
  }

  // E key for explosion mode
  if (e.key === "e" || e.key === "E") {
    if (!isTyping) {
      e.preventDefault();
      if (isExplosionMode) {
        stopExplosionMode();
        // Render the current first text
        const text1 = document.getElementById("textInput1").value || "HELLO";
        renderText(text1);
      } else {
        // Stop random mode if it's active
        if (isRandomMode) {
          stopRandomMode();
        }
        startExplosionMode();
      }
    }
  }

  // Space bar for play/pause
  if (e.key === " " || e.code === "Space") {
    if (!isTyping) {
      e.preventDefault();
      document.getElementById("playButton").click();
    }
  }

  // Number keys 1-0 for color changes
  if (!isTyping) {
    const key = e.key;
    if (key >= "0" && key <= "9") {
      e.preventDefault();
      // Map keys: 1=0, 2=1, ..., 9=8, 0=9
      const colorIndex = key === "0" ? 9 : parseInt(key) - 1;
      setActiveColor(colorIndex);
    }
  }
});

document.getElementById("playButton").addEventListener("click", () => {
  const button = document.getElementById("playButton");

  // Stop random mode if it's active
  if (isRandomMode) {
    stopRandomMode();
  }

  // Stop explosion mode if it's active
  if (isExplosionMode) {
    stopExplosionMode();
  }

  if (isLooping) {
    // Stop looping and any ongoing animation immediately
    isLooping = false;
    isAnimating = false;
    if (loopInterval) {
      clearTimeout(loopInterval);
      loopInterval = null;
    }
    button.textContent = "PLAY";
  } else {
    // Start or resume looping
    isLooping = true;
    button.textContent = "STOP";

    // Create the loop function if it doesn't exist
    if (!currentLoopFunction) {
      currentLoopFunction = function loop() {
        if (!isLooping) return;

        // Read fresh values from inputs each time
        const text1 = document.getElementById("textInput1").value || "HELLO";
        const text2 = document.getElementById("textInput2").value || "WORLD";

        const fromText = loopDirection ? text1 : text2;
        const toText = loopDirection ? text2 : text1;

        animateMorph(fromText, toText);

        // Wait for animation to complete (2s) + pause (1.5s) before next loop
        loopInterval = setTimeout(() => {
          loopDirection = !loopDirection;
          currentLoopFunction();
        }, 3500);
      };
    }

    // If this is the first start (not a resume), render initial text
    if (!hasStartedLoop) {
      hasStartedLoop = true;
      const initialText =
        document.getElementById("textInput1").value || "HELLO";
      renderText(initialText);
      setTimeout(() => {
        currentLoopFunction();
      }, 100);
    } else {
      // Resume immediately - continue with current direction
      currentLoopFunction();
    }
  }
});

// Initialize with first text
window.addEventListener("DOMContentLoaded", async () => {
  // Load letter designs from all.txt
  const loadedCharset = await loadLetterDesigns();
  if (loadedCharset) {
    CHARSET = loadedCharset;
    console.log("Letter designs loaded from all.txt");
    console.log("Loaded letters:", Object.keys(loadedCharset).join(", "));
  } else {
    console.log("Using default letter designs");
  }

  // Initialize with a random color
  const randomColorIndex = Math.floor(Math.random() * COLORS.length);
  setActiveColor(randomColorIndex);

  const input1 = document.getElementById("textInput1");
  const input2 = document.getElementById("textInput2");
  input1.value = "Great";
  input2.value = "Times";
  renderText("Great");
});
