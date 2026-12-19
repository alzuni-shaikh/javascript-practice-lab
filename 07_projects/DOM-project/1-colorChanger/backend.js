const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');
const allowedColors = new Set(['grey', 'white', 'blue', 'yellow']);

buttons.forEach((button) => {
  button.addEventListener('click', (e) => {
    const color = e.currentTarget.id;
    if (allowedColors.has(color)) {
      body.style.backgroundColor = color;
    }
  });
});
