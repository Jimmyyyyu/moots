// The same mobile menu serves the landing page and all secondary pages.
(() => {
  const menu = document.querySelector('.hamburger');
  const links = document.getElementById(menu.getAttribute('aria-controls'));
  const mobile = matchMedia('(max-width:760px)');
  const isOpen = () => menu.getAttribute('aria-expanded') === 'true';

  function toggleMenu(open) {
    document.body.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    links.inert = mobile.matches && !open;
    if (open) links.querySelector('a').focus({preventScroll:true});
  }

  toggleMenu(false);
  menu.addEventListener('click', () => toggleMenu(!isOpen()));
  mobile.addEventListener('change', () => toggleMenu(false));
  document.addEventListener('focusin', e => {
    if (isOpen() && !links.contains(e.target) && !menu.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener('click', e => {
    if (isOpen() && !menu.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (isOpen() && e.key === 'Escape') {
      toggleMenu(false);
      menu.focus({preventScroll:true});
    }
  });
})();
