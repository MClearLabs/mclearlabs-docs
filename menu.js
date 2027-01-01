const menuButton = document.querySelector('.menu');
const mainNav = document.getElementById('nav');
const setMenu = (open) => {
  mainNav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
};
menuButton.addEventListener('click', () => setMenu(!mainNav.classList.contains('open')));
mainNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mainNav.classList.contains('open')) { setMenu(false); menuButton.focus(); }
});
