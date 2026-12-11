(() => {
  const preferences = [...document.querySelectorAll('[data-option]')];
  const root = document.documentElement;
  function setOption(input, enabled) {
    input.checked = enabled;
    root.classList.toggle('read-' + input.dataset.option, enabled);
  }
  function persist(input) {
    setOption(input, input.checked);
    try { localStorage.setItem('laps-' + input.dataset.option, String(input.checked)); } catch {}
  }
  for (const input of preferences) {
    try { setOption(input, localStorage.getItem('laps-' + input.dataset.option) === 'true'); } catch {}
    input.addEventListener('change', () => persist(input));
  }
  document.getElementById('reset-options').addEventListener('click', () => {
    for (const input of preferences) { input.checked = false; persist(input); }
  });
  const panel = document.querySelector('.access');
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.open) { panel.open = false; panel.querySelector('summary').focus(); }
  });
  for (const img of document.querySelectorAll('[data-remote-art]')) {
    const hideUnavailable = () => img.closest('figure').hidden = true;
    img.addEventListener('error', hideUnavailable);
    if (img.complete && !img.naturalWidth) hideUnavailable();
  }
  const hero = document.querySelector('.lc-hero');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('.lc-slide')];
  const dots = [...hero.querySelectorAll('.slide-dot')];
  let current = 0;
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.hidden = i !== current);
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
  }
  const [prev, next] = hero.querySelectorAll('.slide-controls > button');
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  window.setInterval(() => {
    if (!document.hidden && !hero.contains(document.activeElement) && !root.classList.contains('read-motion') && !matchMedia('(prefers-reduced-motion: reduce)').matches) show(current + 1);
  }, 5000);
})();
