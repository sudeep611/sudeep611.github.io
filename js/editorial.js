(() => {
  const button = document.querySelector('.theme-toggle');
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.style.colorScheme ? root.style.colorScheme === 'dark' : preference.matches;
  const render = () => {
    const next = isDark() ? 'light' : 'dark';
    button.textContent = next === 'light' ? 'Light mode' : 'Dark mode';
    button.setAttribute('aria-label', `Switch to ${next} mode`);
  };
  button.hidden = false;
  button.addEventListener('click', () => {
    root.style.colorScheme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.style.colorScheme); } catch (_) {}
    render();
  });
  preference.addEventListener('change', render);
  render();
})();
