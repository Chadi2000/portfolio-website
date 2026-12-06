const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('#theme-color');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const mobileLayout = window.matchMedia('(max-width: 860px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateThemeButton() {
  const isLight = root.dataset.theme === 'light';
  const label = `Switch to ${isLight ? 'dark' : 'light'} mode`;
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
  themeColor.content = isLight ? '#f5f7fb' : '#0b101b';
}

themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch (error) { /* Theme still works when storage is unavailable. */ }
  updateThemeButton();
});
updateThemeButton();

function setMenuOpen(open) {
  navigation.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header-inner')) setMenuOpen(false);
});
mobileLayout.addEventListener('change', () => setMenuOpen(false));

const cards = document.querySelectorAll('.work-entry, .client-project, .project-card, .skills-grid .details-container');
cards.forEach(card => card.classList.add('reveal'));
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach(element => revealObserver.observe(element));
  root.classList.add('js');
} else {
  reveals.forEach(element => element.classList.add('is-visible'));
  root.classList.add('js');
}
// Content and navigation remain visible if JavaScript is disabled.
document.body.classList.add('js-ready');

if ('IntersectionObserver' in window) {
  const navLinks = [...navigation.querySelectorAll('a')];
  const sectionObserver = new IntersectionObserver(entries => {
    const current = entries.find(entry => entry.isIntersecting);
    if (!current) return;
    navLinks.forEach(link => {
      if (link.hash === `#${current.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('main section').forEach(section => sectionObserver.observe(section));
}
document.querySelector('#year').textContent = new Date().getFullYear();
