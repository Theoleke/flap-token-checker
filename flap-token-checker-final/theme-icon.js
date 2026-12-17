(() => {
  const button = document.getElementById('theme');
  const sync = () => {
    const light = document.body.classList.contains('light');
    button.textContent = light ? '☾' : '☼';
    button.setAttribute('aria-label', light ? 'Use dark mode' : 'Use light mode');
  };
  sync();
  button.addEventListener('click', sync);
})();
