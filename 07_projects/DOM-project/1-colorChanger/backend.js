const buttons = document.querySelectorAll('.button');
const body = document.body;

const THEME_COLORS = {
  grey: { background: 'grey', text: '#000' },
  white: { background: 'white', text: '#000' },
  blue: { background: 'blue', text: '#fff' },
  yellow: { background: 'yellow', text: '#000' },
};

/**
 * Applies the selected theme colors to the page body.
 * @param {string} colorId
 */
function applyColorTheme(colorId) {
  const theme = THEME_COLORS[colorId];
  if (!theme) return;

  body.style.backgroundColor = theme.background;
  body.style.color = theme.text;
}

buttons.forEach((button) => {
  button.addEventListener('click', (e) => {
    applyColorTheme(e.currentTarget.id);
  });

  button.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      applyColorTheme(e.currentTarget.id);
    }
  });
});
