/* Runs inline in <head> on every page (see _work/build-project-pages.mjs). Keep it tiny. */
(() => {
  // Web fonts are listed once, in <noscript id="late-fonts">. Adding them from here keeps them from holding back the first paint.
  const fonts = document.getElementById('late-fonts');
  if (fonts) document.head.insertAdjacentHTML('beforeend', fonts.textContent);
  // A shared #/work/… or #/process link opens on the home file: keep the home screen hidden until the router has taken over.
  if (/^#\/?(work|process|letter)\b/.test(location.hash)) document.documentElement.classList.add('is-deep-link');
  // On the home page only the first screen is laid out for the first frame; the rest joins right after it.
  if (document.currentScript.dataset.home && !location.hash) {
    const root = document.documentElement;
    root.classList.add('is-booting');
    addEventListener('DOMContentLoaded', () => root.classList.remove('is-booting'));
  }
})();
