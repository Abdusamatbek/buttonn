const counter = document.getElementById('counter');
const incrementBtn = document.getElementById('increment');
const resetBtn = document.getElementById('reset');

let count = 0;

incrementBtn.addEventListener('click', () => {
  count++;
  counter.textContent = count;
});

resetBtn.addEventListener('click', () => {
  count = 0;
  counter.textContent = count;
});

const card = document.getElementById('card');
card.addEventListener('dblclick', () => {
  card.classList.toggle('active');
});

const tooltipArea = document.getElementById('tooltipArea');
const tooltip = document.getElementById('tooltip');

tooltipArea.addEventListener('mouseenter', () => {
  tooltip.style.display = 'block';
});

tooltipArea.addEventListener('mouseleave', () => {
  tooltip.style.display = 'none';
});
