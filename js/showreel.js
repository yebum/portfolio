/* The opening work gallery: moves on by itself, and visitors can pick a project at any time. */
(() => {
  'use strict';
  const reel = document.querySelector('.showreel');
  if (!reel) return;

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
  let warm = false;   // the next image is fetched early only once the visitor starts to scroll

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
    if (warm) load((index + 1) % slides.length);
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

  // The bar over the active name is the timer: when it is full, the next project comes in.
  // It waits while the reel is off screen, while a name is being pointed at and during keyboard use.
  const waits = { offscreen: true, pointing: false, focused: false };
  const wait = (why, on) => { waits[why] = on; reel.classList.toggle('is-waiting', Object.values(waits).some(Boolean)); };
  const timeline = reel.querySelector('.showreel-timeline');
  timeline.addEventListener('animationend', event => { if (event.animationName === 'reel-progress') show(index + 1); });
  timeline.addEventListener('pointerenter', () => { if (fine.matches) wait('pointing', true); });
  timeline.addEventListener('pointerleave', () => wait('pointing', false));
  reel.addEventListener('focusin', event => wait('focused', event.target.matches(':focus-visible')));
  reel.addEventListener('focusout', () => wait('focused', false));
  wait('offscreen', true);
  reel.classList.add('is-auto');

  slides.forEach(slide => slide.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1)).then(() => slides[index].focus());
  }));

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) load(index);
    }, { threshold: .2 }).observe(reel);
    new IntersectionObserver(([entry]) => wait('offscreen', entry.intersectionRatio < .6), { threshold: [0, .6] }).observe(reel);
  }
  if (!reel.closest('[hidden]')) show(0);   // project pages start with the home hidden: fetch nothing until it is shown
  addEventListener('scroll', () => { warm = true; load((index + 1) % slides.length); }, { once: true, passive: true });
})();
