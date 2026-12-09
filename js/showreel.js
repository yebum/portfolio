/* A quiet, pointer-driven reveal for the opening work gallery. */
(() => {
  'use strict';
  const reel = document.querySelector('.showreel');
  if (!reel) return;

  const stage = reel.querySelector('.showreel-stage');
  const slides = [...reel.querySelectorAll('.showreel-slide')];
  const marks = [...reel.querySelectorAll('.showreel-timeline button[data-slide]')];
  const count = reel.querySelector('#showreel-count');
  const nowTitle = reel.querySelector('#showreel-now-title');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const images = slides.map(slide => [...slide.querySelectorAll('img')]);
  const titles = slides.map(slide => slide.querySelector('.showreel-caption strong').textContent);
  const loads = new WeakMap();
  let index = 0;
  let request = 0;
  let suppressClick = false;
  let pointerStart = null;

  // A backdrop veil keeps the original image single-loaded. Moving the hole
  // exposes its colour while the rest of the frame stays monochrome.
  slides.forEach(slide => {
    const veil = document.createElement('span');
    veil.className = 'showreel-veil';
    veil.setAttribute('aria-hidden', 'true');
    slide.insertBefore(veil, slide.querySelector('.showreel-caption'));
  });

  const load = i => Promise.all(images[i].map(img => {
    if (!loads.has(img)) {
      img.loading = 'eager';
      if (img.dataset.srcset) { img.srcset = img.dataset.srcset; delete img.dataset.srcset; }
      if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; }
      loads.set(img, img.decode().catch(() => {}));
    }
    return loads.get(img);
  }));

  const show = async next => {
    const ticket = ++request;
    const target = (next + slides.length) % slides.length;
    await load(target);
    if (ticket !== request) return;
    index = target;
    stage.classList.remove('is-pointing');
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.tabIndex = active ? 0 : -1;
    });
    marks.forEach((mark, i) => {
      mark.classList.toggle('is-active', i === index);
      mark.setAttribute('aria-pressed', String(i === index));
    });
    count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    nowTitle.textContent = titles[index];
    load((index + 1) % slides.length);
  };

  marks.forEach((mark, i) => {
    mark.addEventListener('click', () => show(i));
    mark.addEventListener('pointerenter', () => { if (fine.matches) show(i); });
    mark.addEventListener('keydown', event => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = (i + (event.key === 'ArrowRight' ? 1 : -1) + marks.length) % marks.length;
      marks[next].focus();
      show(next);
    });
  });

  slides.forEach(slide => slide.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1)).then(() => slides[index].focus());
  }));

  const point = event => {
    const box = stage.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
    const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height));
    stage.style.setProperty('--mx', x.toFixed(3));
    stage.style.setProperty('--my', y.toFixed(3));
    stage.classList.add('is-pointing');
  };
  stage.addEventListener('pointerdown', event => {
    if (event.target.closest('.showreel-controls')) return;
    pointerStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
    if (event.pointerType !== 'mouse') point(event);
  });
  stage.addEventListener('pointermove', event => {
    if (event.target.closest('.showreel-controls')) {
      if (event.pointerType === 'mouse') stage.classList.remove('is-pointing');
      return;
    }
    if (event.pointerType === 'mouse' && !fine.matches) return;
    point(event);
    if (pointerStart?.id === event.pointerId &&
        Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 10) {
      suppressClick = true;
    }
  }, { passive: true });
  stage.addEventListener('pointerup', () => {
    pointerStart = null;
    if (suppressClick) setTimeout(() => { suppressClick = false; }, 0);
  });
  stage.addEventListener('pointercancel', () => { pointerStart = null; });
  stage.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') stage.classList.remove('is-pointing');
  });
  stage.addEventListener('click', event => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, true);
  stage.addEventListener('dragstart', event => event.preventDefault());

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) load(index);
    }, { threshold: .2 }).observe(reel);
  }
  show(0);
})();
