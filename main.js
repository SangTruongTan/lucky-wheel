import confetti from "canvas-confetti";

const canvas = document.getElementById("wheelCanvas");
const ctx = canvas.getContext("2d");
const spinBtn = document.getElementById("spinBtn");
const newOptionInput = document.getElementById("newOptionInput");
const addOptionBtn = document.getElementById("addOptionBtn");
const optionsList = document.getElementById("optionsList");
const resultOverlay = document.getElementById("resultOverlay");
const winnerResult = document.getElementById("winnerResult");
const closeOverlayBtn = document.getElementById("closeOverlayBtn");

// State
let options = ["Pizza", "Burger", "Sushi", "Tacos", "Salad", "Pasta"];
let colors = [];
let currentRotation = 0;
let isSpinning = false;
let animationFrameId = null;

// Configuration
const SPIN_DURATION = 4000; // ms
const MIN_SPINS = 5;

// Initialize
function init() {
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  generateColors();
  drawWheel();
  renderOptionsList();

  // Event Listeners
  spinBtn.addEventListener("click", spinWheel);
  addOptionBtn.addEventListener("click", addOption);
  newOptionInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addOption();
  });
  closeOverlayBtn.addEventListener("click", closeOverlay);
}

function resizeCanvas() {
  // Make canvas high DPI
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();

  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;

  ctx.scale(dpr, dpr);
}

function generateColors() {
  colors = options.map((_, i) => {
    // Generate vibrant distinct colors
    const hue = (i * 360) / options.length;
    return `hsl(${hue}, 70%, 60%)`;
  });
}

function drawWheel() {
  const width = canvas.width / (window.devicePixelRatio || 1);
  const height = canvas.height / (window.devicePixelRatio || 1);
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(centerX, centerY) - 10;
  const arcSize = (2 * Math.PI) / options.length;

  ctx.clearRect(0, 0, width, height);

  options.forEach((option, i) => {
    const angle = currentRotation + i * arcSize;

    // Draw Segment
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, angle, angle + arcSize);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
    ctx.stroke();

    // Draw Text
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(angle + arcSize / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#fff";
    ctx.font = "bold 16px Inter, sans-serif";
    ctx.fillText(option, radius - 20, 6);
    ctx.restore();
  });

  // Outer Ring for aesthetics
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#fff";
  ctx.stroke();

  // Center Pin
  ctx.beginPath();
  ctx.arc(centerX, centerY, 15, 0, 2 * Math.PI);
  ctx.fillStyle = "#fff";
  ctx.fill();
}

function spinWheel() {
  if (isSpinning || options.length < 2) return;
  isSpinning = true;
  spinBtn.disabled = true;

  // Calculate target rotation
  // Random offset within one segment
  const arcSize = (2 * Math.PI) / options.length;
  // We want to land somewhat in the middle of a segment to be clear,
  // but random is fine.
  const randomOffset = Math.random() * (2 * Math.PI);
  const totalRotation = MIN_SPINS * 2 * Math.PI + randomOffset;

  const startRotation = currentRotation;
  const startTime = performance.now();

  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / SPIN_DURATION, 1);

    // Easing function: EaseOutCubic
    const ease = 1 - Math.pow(1 - progress, 3);

    currentRotation = startRotation + totalRotation * ease;

    drawWheel();

    if (progress < 1) {
      animationFrameId = requestAnimationFrame(animate);
    } else {
      isSpinning = false;
      spinBtn.disabled = false;
      curbRotation();
      announceWinner();
    }
  }

  requestAnimationFrame(animate);
}

// Keep rotation within 0-2PI to avoid huge numbers
function curbRotation() {
  currentRotation = currentRotation % (2 * Math.PI);
}

function announceWinner() {
  const arcSize = (2 * Math.PI) / options.length;
  // The pointer is at 270 degrees (Top) or -90 degrees in canvas logic?
  // Our 0 is at 3 o'clock.
  // The pointer is at the TOP. Top is -PI/2 or 270deg.
  // We need to find which segment intersects -PI/2.

  // Normalize current rotation
  const normalizedRotation = currentRotation % (2 * Math.PI);

  // The wheel rotates CLOCKWISE.
  // Angle of segment i starts at: currentRotation + i * arcSize
  // Segment i spans: [start, start + arcSize]
  // We want to check what touches -PI/2 (or 3PI/2).

  // Let's deduce the index.
  // Pointer is static at the top (-PI/2).
  // We effectively rotate the pointer backwards by currentRotation relative to 0.
  // pointerAngle = -Math.PI / 2 - currentRotation;

  let pointerAngle = (1.5 * Math.PI - normalizedRotation) % (2 * Math.PI);
  if (pointerAngle < 0) pointerAngle += 2 * Math.PI;

  const winnerIndex = Math.floor(pointerAngle / arcSize);
  const winner = options[winnerIndex];

  // Show result
  winnerResult.textContent = winner;
  resultOverlay.classList.remove("hidden");
  resultOverlay.classList.add("visible");

  // CONFETTI!
  fireConfetti();
}

function fireConfetti() {
  const duration = 3000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ["#ff00de", "#646cff", "#ffffff"], // Theme colors
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ["#ff00de", "#646cff", "#ffffff"],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

function closeOverlay() {
  resultOverlay.classList.remove("visible");
  setTimeout(() => {
    resultOverlay.classList.add("hidden");
  }, 300); // Wait for transition
}

function addOption() {
  const val = newOptionInput.value.trim();
  if (val) {
    options.push(val);
    newOptionInput.value = "";
    updateState();
  }
}

function removeOption(index) {
  options.splice(index, 1);
  updateState();
}

function updateState() {
  generateColors();
  drawWheel();
  renderOptionsList();
}

function renderOptionsList() {
  optionsList.innerHTML = "";
  options.forEach((opt, i) => {
    const li = document.createElement("li");
    li.textContent = opt;
    li.style.borderLeft = `4px solid ${colors[i]}`;

    const delBtn = document.createElement("button");
    delBtn.textContent = "×";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => removeOption(i);

    li.appendChild(delBtn);
    optionsList.appendChild(li);
  });
}

// Start
init();
