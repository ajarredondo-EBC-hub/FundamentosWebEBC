const navigation = document.querySelector('.site-nav');
const navigationToggle = navigation?.querySelector('.nav-toggle');

if (navigation && navigationToggle) {
  const navigationLinks = navigation.querySelectorAll('a');
  const mobileViewport = window.matchMedia('(max-width: 991.98px)');

  function setNavigationOpen(isOpen) {
    navigation.classList.toggle('is-open', isOpen);
    navigationToggle.setAttribute('aria-expanded', String(isOpen));
    navigationToggle.setAttribute(
      'aria-label',
      isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
  }

  navigationToggle.addEventListener('click', () => {
    setNavigationOpen(navigationToggle.getAttribute('aria-expanded') !== 'true');
  });

  navigationLinks.forEach((link) => {
    link.addEventListener('click', () => setNavigationOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigationToggle.getAttribute('aria-expanded') === 'true') {
      setNavigationOpen(false);
      navigationToggle.focus();
    }
  });

  mobileViewport.addEventListener('change', (event) => {
    if (!event.matches) setNavigationOpen(false);
  });
}
