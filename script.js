const values = [128, 64, 32, 16, 8, 4, 2, 1];
const gameArea = document.getElementById("game-area");
const targetDisplay = document.getElementById("target");
const statusDisplay = document.getElementById("status");
const scoreDisplay = document.getElementById("score");
const levelDisplay = document.getElementById("level");
const linesLeftDisplay = document.getElementById("lines-left");

let score = 0;
let level = 1;
let linesLeft = 5;

let target = generateTarget();
targetDisplay.textContent = target;

// Initialize the first row
addNewRow();

// ---------------- Functions ---------------- //

function addNewRow() {
  if (linesLeft <= 0) {
    statusDisplay.textContent = "🎮 Game Over!";
    statusDisplay.style.color = "#ff6f61";
    return;
  }

  const row = document.createElement("div");
  row.className = "row";
  gameArea.prepend(row); // add on top

  let bits = Array(8).fill(0);

  values.forEach((val, index) => {
    const tile = document.createElement("div");
    tile.className = "tile";
    tile.textContent = "0";

    tile.onclick = () => {
      bits[index] = bits[index] === 0 ? 1 : 0;
      tile.textContent = bits[index];
      tile.classList.toggle("active");
    };

    row.appendChild(tile);
  });

  // Add check button
  const checkBtn = document.createElement("button");
  checkBtn.textContent = "Check";
  checkBtn.onclick = () => checkRow(bits, row);
  row.appendChild(checkBtn);
}

function checkRow(bits, row) {
  const currentValue = bits.reduce((sum, bit, i) => sum + bit * values[i], 0);

  if (currentValue === target) {
    statusDisplay.textContent = "✅ Correct!";
    statusDisplay.style.color = "#4caf50";

    // Remove row and update score
    row.remove();
    score += 10 * level;
    scoreDisplay.textContent = score;

    // Decrease lines left, increase level every 5 points
    linesLeft--;
    linesLeftDisplay.textContent = linesLeft;
    if (score % 50 === 0) {
      level++;
      levelDisplay.textContent = level;
    }

    // New target
    target = generateTarget();
    targetDisplay.textContent = target;

    // Add a new row
    addNewRow();

  } else {
    statusDisplay.textContent = "❌ Try Again!";
    statusDisplay.style.color = "#ff6f61";
  }
}

function generateTarget() {
  return Math.floor(Math.random() * 255) + 1;
}
