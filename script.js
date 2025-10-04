let timer;
let milliseconds = 0;
let isRunning = false;
let lapCount = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");
const themeBtn = document.getElementById("themeBtn");

/* Format Time */
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const milli = ms % 1000;

  return (
    String(hrs).padStart(2, "0") +
    ":" +
    String(mins).padStart(2, "0") +
    ":" +
    String(secs).padStart(2, "0") +
    "." +
    String(milli).padStart(3, "0")
  );
}

/* Start Stopwatch */
startBtn.addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      milliseconds += 10;
      display.textContent = formatTime(milliseconds);
    }, 10);
  }
});

/* Stop Stopwatch */
stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
});

/* Reset Stopwatch */
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  milliseconds = 0;
  lapCount = 0;
  display.textContent = "00:00:00.000";
  laps.innerHTML = "";
});

/* Lap Button */
lapBtn.addEventListener("click", () => {
  if (isRunning) {
    lapCount++;
    const lapItem = document.createElement("li");
    lapItem.innerHTML = `
      <span>Lap ${lapCount}</span>
      <span>${formatTime(milliseconds)}</span>
    `;
    laps.prepend(lapItem);
  }
});

/* Theme Toggle */
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");

  // Update icon
  themeBtn.innerHTML = isLight
    ? '<i data-lucide="sun"></i>'
    : '<i data-lucide="moon"></i>';

  lucide.createIcons();
});
