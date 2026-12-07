const toggle = document.getElementById('menu-toggle');
const navigation = document.getElementById('navigation');
function closeMenu() {
  navigation?.classList.remove('is-open');
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', 'Open navigation');
}
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  navigation.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navigation?.addEventListener('click', event => { if(event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if(event.key === 'Escape') { closeMenu(); toggle?.focus(); } });
document.addEventListener('click', event => { if(!event.target.closest('.site-header')) closeMenu(); });
window.addEventListener('resize', () => { if(window.innerWidth > 760) closeMenu(); });
document.getElementById('year').textContent = new Date().getFullYear();
