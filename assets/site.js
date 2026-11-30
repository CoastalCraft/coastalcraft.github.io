(() => {
  const navigation = document.querySelector('#site-nav');
  const menu = document.querySelector('.menu-toggle');

  if (!navigation || !menu) return;

  const groups = [...navigation.querySelectorAll('.nav-group')];
  const mobile = window.matchMedia('(max-width: 54rem)');

  function closeGroups(except) {
    for (const group of groups) {
      if (group !== except) group.open = false;
    }
  }

  function setMenu(expanded) {
    menu.setAttribute('aria-expanded', String(expanded));
    navigation.hidden = mobile.matches && !expanded;
    if (!expanded) closeGroups();
  }

  function syncLayout() {
    menu.hidden = !mobile.matches;
    if (mobile.matches && navigation.contains(document.activeElement)) menu.focus();
    if (!mobile.matches && document.activeElement === menu) {
      navigation.hidden = false;
      navigation.querySelector('a').focus();
    }
    setMenu(false);
  }

  for (const group of groups) {
    group.addEventListener('toggle', () => {
      if (group.open) closeGroups(group);
    });
  }

  menu.addEventListener('click', () => setMenu(navigation.hidden));
  mobile.addEventListener('change', syncLayout);

  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && navigation.contains(link)) {
      const fragment = link.getAttribute('href');
      const target = fragment.startsWith('#') && document.getElementById(fragment.slice(1));
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      setMenu(false);
    } else if (!navigation.contains(event.target) && !menu.contains(event.target)) {
      if (!menu.hidden && navigation.contains(document.activeElement)) menu.focus();
      setMenu(false);
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = groups.find(group => group.open);
    if (open) {
      if (open.contains(document.activeElement)) open.querySelector('summary').focus();
      open.open = false;
    } else if (mobile.matches && !navigation.hidden) {
      menu.focus();
      setMenu(false);
    }
  });

  syncLayout();
})();
