/* Pointer response and scroll handoff for the lightweight landing system. */
(() => {
  const landing = document.querySelector('#landing');
  if (!landing) return;
  const system = landing.querySelector('#landing-system');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  let frame = 0;
  let px = .5, py = .5;
  const renderPointer = () => {
    frame = 0;
    system.style.setProperty('--pointer-x', `${px * 100}%`);
    system.style.setProperty('--pointer-y', `${py * 100}%`);
    system.style.setProperty('--shift-x', `${(px - .5) * 22}px`);
    system.style.setProperty('--shift-y', `${(py - .5) * 22}px`);
  };
  landing.addEventListener('pointermove', event => {
    if (motion.matches || !finePointer.matches) return;
    const bounds = system.getBoundingClientRect();
    px = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    py = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    if (!frame) frame = requestAnimationFrame(renderPointer);
  }, { passive: true });
  let scrollFrame = 0;
  const updateScroll = () => {
    scrollFrame = 0;
    const progress = Math.max(0, Math.min(1, -landing.getBoundingClientRect().top / Math.max(1, landing.offsetHeight)));
    landing.style.setProperty('--scroll-progress', motion.matches ? 0 : progress.toFixed(3));
  };
  addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }, { passive: true });
  addEventListener('resize', updateScroll, { passive: true });
  motion.addEventListener('change', updateScroll);
  updateScroll();
})();
