const display = document.getElementById('display');
const startPauseBtn = document.getElementById('startPauseBtn');
const resetBtn = document.getElementById('resetBtn');

let intervalId = null;
let startTime = 0;
let elapsedBefore = 0;

function formatTime(ms) {
  const milliseconds = ms % 1000;
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);

  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  const mmm = String(milliseconds).padStart(3, '0');

  return `${hh}:${mm}:${ss}.${mmm}`;
}

function updateDisplay() {
  const now = Date.now();
  const elapsed = elapsedBefore + (now - startTime);
  display.textContent = formatTime(elapsed);
}

function startTimer() {
  if (intervalId !== null) return;

  startTime = Date.now();
  intervalId = setInterval(updateDisplay, 31);
  startPauseBtn.textContent = 'Pause';
}

function pauseTimer() {
  if (intervalId === null) return;
  clearInterval(intervalId);
  intervalId = null;
  const now = Date.now();
  elapsedBefore += (now - startTime);
  startPauseBtn.textContent = 'Start';
}

function resetTimer() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }

  startTime = 0;
  elapsedBefore = 0;

  display.textContent = '00:00:00.000';
  startPauseBtn.textContent = 'Start';
}

startPauseBtn.addEventListener('click', () => {
  if (intervalId === null) {
    startTimer();
  } else {
    pauseTimer();
  }
});

resetBtn.addEventListener('click', resetTimer);
display.textContent = '00:00:00.000';