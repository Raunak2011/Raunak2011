(() => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.progress span');
  const themeToggle = document.getElementById('themeToggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  /* Theme -------------------------------------------------------------- */
  const themeColors = { dark: '#0e1310', light: '#f5f7f0' };

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    themeMeta?.setAttribute('content', themeColors[theme] || themeColors.dark);
    if (themeToggle) {
      const next = theme === 'dark' ? 'light' : 'dark';
      themeToggle.setAttribute('aria-label', `Switch to ${next} theme`);
      themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
    }
  };

  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch (error) {
      /* storage can be blocked, the theme still applies for this visit */
    }
  });

  /* Header state + reading progress ------------------------------------- */
  const updateOnScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);

    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      progressBar.style.transform = `scaleX(${progress})`;
    }
  };

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  window.addEventListener('resize', updateOnScroll, { passive: true });
  updateOnScroll();

  /* Scroll reveals ------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();
