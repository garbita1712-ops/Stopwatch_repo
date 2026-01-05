const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const feedback = document.getElementById('feedback');
const attemptsSpan = document.getElementById('attempts');
const newGameBtn = document.getElementById('newGameBtn');
const giveUpBtn = document.getElementById('giveUpBtn');
const modeRadios = document.getElementsByName('mode');
const revealDiv = document.getElementById('reveal');

let secretNumber = null;
let attempts = 0;
let maxRange = 10; // default range 1-10

function readMode() {
  for (const r of modeRadios) {
    if (r.checked) {
      return Number(r.value);
    }
  }
  return 10;
}

function startNewGame() {
  maxRange = readMode(); 
  secretNumber = Math.floor(Math.random() * maxRange) + 1;
  attempts = 0;
  attemptsSpan.textContent = attempts;
  feedback.textContent = `I have picked a number between 1 and ${maxRange}. Try to guess it!`;
  revealDiv.textContent = '';
  guessInput.value = '';
  guessInput.disabled = false;
  guessBtn.disabled = false;
  guessInput.focus();
}

function handleGuess() {
  const raw = guessInput.value;
  const guess = Number(raw);

  if (!raw) {
    feedback.textContent = 'Please enter a number.';
    return;
  }
  if (!Number.isInteger(guess) || guess < 1 || guess > maxRange) {
    feedback.textContent = `Enter an integer between 1 and ${maxRange}.`;
    return;
  }

  attempts += 1;
  attemptsSpan.textContent = attempts;

  if (guess === secretNumber) {
    feedback.textContent = `Correct! You found it in ${attempts} attempt${attempts > 1 ? 's' : ''}.`;
    revealDiv.textContent = `Secret: ${secretNumber}`;
    guessInput.disabled = true;
    guessBtn.disabled = true;
  } else if (guess < secretNumber) {
    feedback.textContent = 'Too Low. Try a higher number.';
  } else {
    feedback.textContent = 'Too High. Try a lower number.';
  }

  guessInput.value = '';
  guessInput.focus();
}

function giveUp() {
  revealDiv.textContent = `Secret: ${secretNumber}`;
  feedback.textContent = 'You gave up. Start a new game to play again.';
  guessInput.disabled = true;
  guessBtn.disabled = true;
}

guessBtn.addEventListener('click', handleGuess);
guessInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    handleGuess();
  }
});

newGameBtn.addEventListener('click', startNewGame);
giveUpBtn.addEventListener('click', giveUp);
for (const r of modeRadios) {
  r.addEventListener('change', startNewGame);
}
startNewGame();