(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-list');
  const menuLabel = document.querySelector('.menu-btn');

  if (!menuToggle || !menu || !menuLabel) return;

  const mobileViewport = window.matchMedia('(max-width: 43.75rem)');

  menu.id ||= 'primary-navigation';
  menuToggle.setAttribute('aria-controls', menu.id);
  menuToggle.setAttribute('aria-expanded', 'false');

  const syncExpandedState = () => {
    menuToggle.setAttribute('aria-expanded', String(mobileViewport.matches && menuToggle.checked));
  };

  const closeMenu = (restoreFocus = false) => {
    if (!menuToggle.checked) return;
    menuToggle.checked = false;
    syncExpandedState();
    if (restoreFocus) menuToggle.focus();
  };

  menuToggle.addEventListener('change', syncExpandedState);

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (!mobileViewport.matches || !menuToggle.checked) return;
    if (!event.target.closest('.nav-container')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileViewport.matches && menuToggle.checked) {
      closeMenu(true);
    }
  });

  const handleViewportChange = () => {
    if (!mobileViewport.matches) closeMenu();
    syncExpandedState();
  };

  if (mobileViewport.addEventListener) {
    mobileViewport.addEventListener('change', handleViewportChange);
  } else {
    mobileViewport.addListener(handleViewportChange);
  }
})();
