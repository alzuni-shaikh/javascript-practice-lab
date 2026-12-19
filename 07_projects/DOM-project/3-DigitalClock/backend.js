const clockDisplay = document.querySelector('#clock');

/**
 * Formats the current local time and renders it inside the clock element.
 */
function updateClock() {
  const currentTime = new Date();
  clockDisplay.textContent = currentTime.toLocaleTimeString();
}

// Render immediately so the clock is visible on initial page load without a 1s delay.
updateClock();

// Refresh the displayed time every 1000 milliseconds (1 second).
setInterval(updateClock, 1000);
