// createWorkIndex owns its markup and DOM interactions.
export function createWorkIndex({ D, t, $, $$, esc, pad2, src, imageDimensions, responsive, projectDiscs, TOTAL, settleReveals }) {
  const awardIcon = '<svg class="award-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H5v2a4 4 0 0 0 4 4m7-6h3v2a4 4 0 0 1-4 4M12 13v5m-4 2h8"/></svg>';
  const MAKING = window.PORTFOLIO_MAKING || {};
  const featured = (D.featured || []).filter(id => D.projects.some(p => p.id === id));
  const pair = v => Array.isArray(v) ? t(v[0], v[1]) : (v || '');
  function renderSelected() {
    const list = $('#selected-list');
    if (!list) return;
    list.innerHTML = featured.map((id, i) => {
      const p = D.projects.find(q => q.id === id), mk = MAKING[id] || {};
      const steps = (mk.steps || []).map(s => s.key);
      const stepName = { plan: t('기획', 'Planning'), design: t('디자인', 'Design'), dev: t('개발', 'Development') };
      return `
      <li class="selected-item${i % 2 ? ' selected-item--flip' : ''}" data-reveal>
        <a class="selected-media card" href="#/work/${p.id}" aria-label="${esc(p.fullTitle)} ${t('프로젝트 보기', 'view project')}">
          <img src="${src(p.cover)}"${imageDimensions(p.cover)}${responsive(p.cover, '(max-width: 900px) 100vw, 60vw')} alt="" loading="lazy" decoding="async">
        </a>
        <div class="selected-copy">
          <span class="mono dim">${pad2(i + 1)} / ${esc(projectDiscs(p).map(d => d.label).join(' / '))} · ${esc(p.year)}</span>
          <h3><a href="#/work/${p.id}">${esc(p.fullTitle)}</a></h3>
          <p class="selected-tagline">${esc(pair(mk.tagline) || p.context)}</p>
          <dl class="selected-facts">
            <div><dt class="mono dim">${t('맥락', 'Context')}</dt><dd>${esc(p.context)}</dd></div>
            ${mk.role ? `<div><dt class="mono dim">${t('역할', 'Role')}</dt><dd>${esc(pair(mk.role))}</dd></div>` : ''}
            ${p.awards.length ? `<div><dt class="mono dim">${t('수상', 'Award')}</dt><dd>${esc(p.awards[0])}</dd></div>` : ''}
          </dl>
          ${steps.length ? `<div class="selected-steps" aria-label="${t('제작 과정 바로 보기', 'Jump to making steps')}">${steps.map((k, j) => `<a href="#/work/${p.id}/${k}"><span class="mono dim">${pad2(j + 1)}</span>${stepName[k]}</a>`).join('')}</div>` : ''}
          <a class="selected-go" href="#/work/${p.id}">${t('프로젝트 보기', 'View project')} <span aria-hidden="true">↗</span></a>
        </div>
      </li>`;
    }).join('');
  }
  function renderIndex() {
    renderSelected();
    const list = $('#index-list'), filters = $('#filters'), section = $('#index');
    const others = D.projects.filter(p => !featured.includes(p.id));
    const counts = others.reduce((m, p) => {
      p.disciplines.forEach(key => { m[key] = (m[key] || 0) + 1; });
      return m;
    }, {});
    const tabs = [{ key: 'all', label: 'All', n: others.length }, ...D.disciplines.map(d => ({ key: d.key, label: d.label, n: counts[d.key] || 0 }))];
    filters.innerHTML = tabs.map((t, i) =>
      `<button type="button" class="filter" role="tab" data-filter="${t.key}" aria-selected="${i === 0}">${esc(t.label)}<sup>${pad2(t.n)}</sup></button>`).join('');

    const ordered = [...others].sort((a, b) => Number(b.year) - Number(a.year));
    list.innerHTML = ordered.map((p, i) => `
      <li data-disc="${esc(p.disciplines.join(' '))}" data-cover="${esc(p.thumb || p.cover)}">
        <a class="row-link" href="#/work/${p.id}" data-reveal="card" data-thumb="${src(p.thumb || p.cover, true)}">
          <span class="row-thumb card"><img src="${src(p.thumb || p.cover)}"${imageDimensions(p.thumb || p.cover)}${responsive(p.thumb || p.cover, '(max-width: 580px) 100vw, (max-width: 900px) 50vw, (max-width: 1600px) 33vw, 25vw')} alt="" loading="lazy" decoding="async"></span>
          <span class="row-no mono">${pad2(i + 1)}</span>
          <span class="row-title"><span class="t">${esc(p.fullTitle)}</span>${p.awards.length ? `<span class="row-award" title="${esc(p.awards.join(' · '))}" aria-label="${t('수상·선정 이력', 'Award or selection')}">${awardIcon}</span>` : ''}</span>
          <span class="row-disc">${esc(projectDiscs(p).map(d => d.label).join(' / '))}</span>
          <span class="row-ctx">${esc(p.context)}</span>
          <span class="row-year mono">${esc(p.year)}</span>
          <span class="row-go chip">View</span>
        </a>
      </li>`).join('');

    const filterButtons = $$('.filter', filters);
    const rows = $$('li', list).map(el => ({ el, disciplines: new Set(el.dataset.disc.split(' ')) }));
    let masonryFrame = 0;
    const layoutMasonry = () => {
      masonryFrame = 0;
      if (!section.classList.contains('is-grid')) return;
      const gap = parseFloat(getComputedStyle(list).getPropertyValue('--masonry-gap')) || 40;
      const sizes = rows.filter(({ el }) => !el.hidden).map(({ el }) => [el, Math.ceil(el.querySelector('.row-link').getBoundingClientRect().height + gap)]);
      sizes.forEach(([el, height]) => el.style.setProperty('--row-span', height));
    };
    const scheduleMasonry = () => {
      if (!masonryFrame) masonryFrame = requestAnimationFrame(layoutMasonry);
    };
    list.classList.add('is-masonry');
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(scheduleMasonry);
      rows.forEach(({ el }) => observer.observe(el.querySelector('.row-link')));
    } else {
      $$('img', list).forEach(img => img.addEventListener('load', scheduleMasonry));
    }
    window.addEventListener('resize', scheduleMasonry, { passive: true });
    const workCount = $('#work-count'), workEmpty = $('#work-empty');
    let activeFilter = 'all';
    let filtering = false, queuedFilter = null;
    const inViewport = rect => rect.bottom > 0 && rect.top < innerHeight;
    const updateFilterState = nextFilter => {
      activeFilter = nextFilter;
      let visible = 0;
      filterButtons.forEach(b => {
        const selected = b.dataset.filter === activeFilter;
        b.setAttribute('aria-selected', selected);
        b.tabIndex = selected ? 0 : -1;
      });
      rows.forEach(({ el, disciplines }) => {
        el.hidden = activeFilter !== 'all' && !disciplines.has(activeFilter);
        if (!el.hidden) visible++;
      });
      workCount.textContent = visible + ' / ' + others.length + t(' projects · 최신 연도순', ' projects · newest first');
      workEmpty.hidden = visible !== 0;
      layoutMasonry();
      if (filtering) settleReveals(list);
    };
    const animateFilter = async nextFilter => {
      const moving = !matchMedia('(prefers-reduced-motion: reduce)').matches && typeof Element.prototype.animate === 'function';
      if (!moving) { updateFilterState(nextFilter); return; }
      const visible = rows.filter(({ el }) => !el.hidden);
      settleReveals(list);
      const before = new Map(visible.map(({ el }) => [el, el.getBoundingClientRect()]));
      const leaving = visible.filter(({ el, disciplines }) => nextFilter !== 'all' && !disciplines.has(nextFilter) && inViewport(before.get(el)));
      const exits = leaving.map(({ el }) => el.animate([
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(.985)' },
      ], { duration: 140, easing: 'ease-out', fill: 'both' }));
      await Promise.all(exits.map(animation => animation.finished));
      updateFilterState(nextFilter);
      exits.forEach(animation => animation.cancel());
      const moves = rows.filter(({ el }) => !el.hidden).map(({ el }) => {
        const after = el.getBoundingClientRect();
        const old = before.get(el);
        const dx = old ? old.left - after.left : 0;
        const dy = old ? old.top - after.top : 16;
        if (!old || Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          return el.animate([
            { transform: `translate3d(${dx}px, ${dy}px, 0)`, opacity: old ? 1 : 0 },
            { transform: 'translate3d(0, 0, 0)', opacity: 1 },
          ], { duration: old ? 380 : 260, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' });
        }
        return null;
      }).filter(Boolean);
      await Promise.all(moves.map(animation => animation.finished));
      moves.forEach(animation => animation.cancel());
    };
    const selectFilter = nextFilter => {
      queuedFilter = nextFilter;
      if (filtering) return;
      filtering = true;
      filters.setAttribute('aria-busy', 'true');
      const run = async () => {
        try {
          while (queuedFilter !== null) {
            const target = queuedFilter;
            queuedFilter = null;
            if (target !== activeFilter) await animateFilter(target);
          }
        } finally {
          filtering = false;
          filters.removeAttribute('aria-busy');
        }
      };
      void run();
    };
    filters.addEventListener('click', e => { const b = e.target.closest('.filter'); if (b) selectFilter(b.dataset.filter); });
    filters.addEventListener('keydown', event => {
      const current = filterButtons.indexOf(event.target);
      if (current < 0 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? filterButtons.length - 1
        : (current + (event.key === 'ArrowRight' ? 1 : -1) + filterButtons.length) % filterButtons.length;
      filterButtons[next].focus({ preventScroll: true });
      selectFilter(filterButtons[next].dataset.filter);
    });
    updateFilterState('all');

    const setView = v => {
      section.classList.toggle('is-grid', v === 'grid');
      if (v === 'grid') scheduleMasonry();
      $$('[data-view]', section).forEach(b => { const on = b.dataset.view === v; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
      try { localStorage.setItem('indexView', v); } catch (e) { /* storage unavailable */ }
    };
    $$('[data-view]', section).forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
    setView('grid');
  }

  return renderIndex;
}
