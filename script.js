// Trading Strategy Case Study — script.js
// Minor print and layout enhancements

document.addEventListener('DOMContentLoaded', () => {
  // Set current year dynamically
  const yearEls = document.querySelectorAll('.dynamic-year');
  yearEls.forEach(el => { el.textContent = new Date().getFullYear(); });

  // Auto-number figures if any figure captions exist
  const captions = document.querySelectorAll('.fig-caption');
  captions.forEach((cap, i) => {
    if (!cap.dataset.labeled) {
      cap.textContent = `Figure ${i + 1}: ${cap.textContent}`;
      cap.dataset.labeled = 'true';
    }
  });

  // Smooth print trigger if needed
  window.printDoc = () => window.print();
});