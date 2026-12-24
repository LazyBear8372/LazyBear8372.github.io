(() => {
  const button = document.querySelector('.theme-toggle');
  let savedTheme;
  try { savedTheme = localStorage.getItem('portfolio-theme'); } catch (_) {}
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === 'dark';
    button.textContent = isDark ? '☼' : '☾';
    button.setAttribute('aria-label', isDark ? '밝은 테마로 변경' : '어두운 테마로 변경');
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
  }
  setTheme(savedTheme === 'light' ? 'light' : 'dark');
  button.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
  document.querySelector('.print-button').addEventListener('click', () => {
    const originalTitle = document.title;
    document.title = '김민석_이력서';
    try { window.print(); } finally { document.title = originalTitle; }
  });
})();
