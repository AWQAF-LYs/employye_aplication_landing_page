(() => {
  const nav = document.querySelector('.nav.wrap');
  const artwork = document.querySelector('.hero-art');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  if (!nav) return;

  const faqItems = document.querySelectorAll('.faq-list details');
  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach(other => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  let scrollFrame = 0;
  const updateScrollState = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
    if (artwork && !reducedMotion.matches) {
      const shift = Math.min(window.scrollY * 0.025, 12);
      artwork.style.setProperty('--scroll-shift', `${shift}px`);
    }
    scrollFrame = 0;
  };

  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollState);
  }, { passive: true });
  updateScrollState();

  if (!artwork || reducedMotion.matches || !finePointer.matches) return;

  const layers = [
    [artwork.querySelector('.ornament'), -0.45],
    [artwork.querySelector('.art-glow'), 0.3],
    [artwork.querySelector('.phone'), 0.12],
  ].filter(([element]) => element);
  let pointerFrame = 0;
  let pointerEvent;

  artwork.addEventListener('pointermove', event => {
    if (reducedMotion.matches) return;
    pointerEvent = event;

    if (!pointerFrame) {
      pointerFrame = window.requestAnimationFrame(() => {
        const bounds = artwork.getBoundingClientRect();
        const x = ((pointerEvent.clientX - bounds.left) / bounds.width - 0.5) * 14;
        const y = ((pointerEvent.clientY - bounds.top) / bounds.height - 0.5) * 14;
        layers.forEach(([element, factor]) => {
          element.style.setProperty('--pointer-x', `${x * factor}px`);
          element.style.setProperty('--pointer-y', `${y * factor}px`);
        });
        pointerFrame = 0;
      });
    }
  }, { passive: true });

  artwork.addEventListener('pointerleave', () => {
    layers.forEach(([element]) => {
      element.style.setProperty('--pointer-x', '0px');
      element.style.setProperty('--pointer-y', '0px');
    });
  }, { passive: true });
})();
