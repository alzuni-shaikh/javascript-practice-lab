const MAX_ATTEMPTS = 10;
const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const guessForm = document.querySelector('#guessForm');
const guessInput = document.querySelector('#guessField');
const submitButton = document.querySelector('#subt');
const previousGuessesDisplay = document.querySelector('#previousGuesses');
const remainingAttemptsDisplay = document.querySelector('#remainingAttempts');
const feedbackDisplay = document.querySelector('#feedback');
const newGameButton = document.querySelector('#newGameBtn');

let secretNumber = generateRandomNumber();
let previousGuesses = [];
let isGameActive = true;

/**
 * Generates an integer between MIN_NUMBER (1) and MAX_NUMBER (100), inclusive.
 * @returns {number}
 */
function generateRandomNumber() {
  return Math.floor(Math.random() * MAX_NUMBER) + MIN_NUMBER;
}

/**
 * Parses and validates the user's raw input string.
 * Returns { valid: true, value } or { valid: false, message }.
 * @param {string} rawValue
 */
function validateGuess(rawValue) {
  const trimmed = rawValue.trim();
  if (trimmed === '') {
    return { valid: false, message: 'Please enter a number between 1 and 100.' };
  }

  const parsedNumber = Number(trimmed);
  if (!Number.isInteger(parsedNumber)) {
    return { valid: false, message: 'Please enter a valid whole number.' };
  }

  if (parsedNumber < MIN_NUMBER || parsedNumber > MAX_NUMBER) {
    return {
      valid: false,
      message: `Please enter a number between ${MIN_NUMBER} and ${MAX_NUMBER}.`,
    };
  }

  return { valid: true, value: parsedNumber };
}

/**
 * Updates the feedback message and its status class ('hint', 'win', 'lose', 'error').
 * @param {string} message
 * @param {string} status
 */
function setFeedback(message, status = 'hint') {
  feedbackDisplay.textContent = message;
  feedbackDisplay.className = `feedback ${status}`;
}

/**
 * Updates the previous guesses list and remaining attempts counter in the UI.
 */
function updateStatsDisplay() {
  previousGuessesDisplay.textContent =
    previousGuesses.length > 0 ? previousGuesses.join(', ') : 'None';
  remainingAttemptsDisplay.textContent = String(
    MAX_ATTEMPTS - previousGuesses.length
  );
}

/**
 * Ends the active game, disables further input, and reveals the restart button.
 * @param {string} message
 * @param {string} status
 */
function endGame(message, status) {
  isGameActive = false;
  guessInput.disabled = true;
  submitButton.disabled = true;
  newGameButton.hidden = false;
  setFeedback(message, status);
}

/**
 * Evaluates a validated guess against the secret number and updates game state.
 * @param {number} guess
 */
function processGuess(guess) {
  previousGuesses.push(guess);
  updateStatsDisplay();

  if (guess === secretNumber) {
    endGame(`You guessed it right! The number was ${secretNumber}.`, 'win');
    return;
  }

  if (previousGuesses.length >= MAX_ATTEMPTS) {
    endGame(`Game over! The random number was ${secretNumber}.`, 'lose');
    return;
  }

  if (guess < secretNumber) {
    setFeedback('Too low! Try a higher number.', 'hint');
  } else {
    setFeedback('Too high! Try a lower number.', 'hint');
  }
}

/**
 * Resets all game state and UI controls for a fresh round.
 */
function startNewGame() {
  secretNumber = generateRandomNumber();
  previousGuesses = [];
  isGameActive = true;

  guessInput.value = '';
  guessInput.disabled = false;
  submitButton.disabled = false;
  newGameButton.hidden = true;

  updateStatsDisplay();
  setFeedback('', 'hint');
  guessInput.focus();
}

guessForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!isGameActive) return;

  const validation = validateGuess(guessInput.value);
  if (!validation.valid) {
    setFeedback(validation.message, 'error');
    return;
  }

  guessInput.value = '';
  processGuess(validation.value);
});

newGameButton.addEventListener('click', startNewGame);
