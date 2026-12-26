// About Us page behaviour: footer year, mobile menu, light/dark theme.
(function () {
  var root = document.documentElement;
  var menuToggle = document.getElementById('menuToggle');
  var headerMenu = document.getElementById('headerMenu');
  var themeToggle = document.getElementById('themeToggle');
  var THEME_KEY = 'study-anatomy-theme';

  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu
  function setMenu(open) {
    headerMenu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuToggle.addEventListener('click', function () {
    setMenu(!headerMenu.classList.contains('is-open'));
  });
  headerMenu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // Theme (remembered between visits)
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    var dark = theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    try { localStorage.setItem(THEME_KEY, theme); } catch (err) {}
  }
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (err) {}
  setTheme(saved === 'dark' ? 'dark' : 'light');
  themeToggle.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
})();