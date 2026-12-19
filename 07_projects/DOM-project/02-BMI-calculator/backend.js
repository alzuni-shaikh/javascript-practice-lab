const form = document.querySelector('#bmi-form');
const heightInput = document.querySelector('#height');
const weightInput = document.querySelector('#weight');
const results = document.querySelector('#results');

/**
 * Parses a positive finite number from a raw text input.
 * Returns null if the input is empty, non-numeric, or <= 0.
 * @param {string} rawValue
 * @returns {number | null}
 */
function parsePositiveNumber(rawValue) {
  const trimmed = rawValue.trim();
  if (trimmed === '') return null;

  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0) return null;

  return value;
}

/**
 * Computes BMI given height in cm and weight in kg.
 * @param {number} heightCm
 * @param {number} weightKg
 * @returns {number}
 */
function calculateBmi(heightCm, weightKg) {
  const heightMeters = heightCm / 100;
  return weightKg / (heightMeters * heightMeters);
}

/**
 * Maps a numeric BMI value to its weight category label.
 * @param {number} bmi
 * @returns {string}
 */
function getBmiCategory(bmi) {
  if (bmi < 18.6) return 'Under Weight';
  if (bmi <= 24.9) return 'Normal Range';
  return 'Overweight';
}

/**
 * Renders a validation error message safely into the results container.
 * @param {string} message
 */
function renderError(message) {
  const errorEl = document.createElement('p');
  errorEl.className = 'error';
  errorEl.textContent = message;
  results.replaceChildren(errorEl);
}

/**
 * Renders the computed BMI value and category safely into the results container.
 * @param {number} bmi
 */
function renderResult(bmi) {
  const valueEl = document.createElement('span');
  valueEl.textContent = `BMI: ${bmi.toFixed(2)}`;

  const categoryEl = document.createElement('div');
  categoryEl.textContent = getBmiCategory(bmi);

  results.replaceChildren(valueEl, categoryEl);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const height = parsePositiveNumber(heightInput.value);
  if (height === null) {
    renderError('Please enter a valid positive height in cm.');
    return;
  }

  const weight = parsePositiveNumber(weightInput.value);
  if (weight === null) {
    renderError('Please enter a valid positive weight in kg.');
    return;
  }

  const bmi = calculateBmi(height, weight);
  renderResult(bmi);
});
