// createProjectDetail owns its markup and DOM interactions.
export function createProjectDetail({ D, t, $, $$, esc, pad2, src, imageDimensions, responsive, externalUrl, reduced, byId, projectDiscs, TOTAL, clearDetail, observeReveals, toast }) {
  const detail = $('#detail');
  /* ════════════════════════ DETAIL ════════════════════════ */

  const driveView = id => `https://drive.google.com/file/d/${id}/view`;
  const ytWatch = id => `https://youtu.be/${id}`;
  // Decks are shown as page images rendered by _work/render-decks.py, so no PDF file is offered for saving.
  const deckKey = d => d.src ? d.src.replace(/^.*\/|\.pdf$/g, '') : d.id;
  const deckPages = d => (window.PORTFOLIO_DECK_PAGES || {})[deckKey(d)] || null;
  const deckPage = (key, n) => `assets/decks/${key}/${String(n).padStart(2, '0')}.webp`;
  const deckMeta = d => { const info = deckPages(d); return info ? t(`${info[0]}쪽`, `${info[0]} pages`) : ''; };
  const CASE = [['problem', 'Problem'], ['solution', 'Solution'], ['result', 'Result']];
  const processCases = { MATMI: 'AI 시안과 보정 기록', SilgamSujevi: 'AI 활용과 게임 제작 과정', BeyondTheCenter: 'AI 영상 소스와 공간 구현 과정', TeamPL: 'AI 기획과 웹 데모 제작 과정' };

  // Problem / Solution / Result — with the PDF deck attached beside the text
  function caseStudyHTML(p) {
    const cs = p.caseStudy, decks = p.media.decks;
    if (!cs) return '';
    const deckName = (d, i) => d.label || (decks.length > 1 ? `PDF ${pad2(i + 1)}` : t('발표 자료', 'Presentation'));
    const strip = CASE.map(([key, name], i) => `
      <a class="card cs-card" href="#cs-${key}" data-jump="cs-${key}" data-reveal>
        <div class="ticks ticks--top" aria-hidden="true"></div>
        <div class="cs-card-top"><span class="mono">${pad2(i + 1)} ${name}</span><span class="mono dim arrow" aria-hidden="true">↓</span></div>
        <p>${esc(cs[key].summary)}</p>
      </a>`).join('');
    const rows = CASE.map(([key, name], i) => {
      const s = cs[key];
      const points = s.points && s.points.length ? `<ol class="cs-points">${s.points.map(pt => `<li><b>${esc(pt.label)}</b><span>${esc(pt.body)}</span></li>`).join('')}</ol>` : '';
      return `
        <div class="cs-row" id="cs-${key}" data-reveal>
          <div class="cs-head"><span class="mono dim">${pad2(i + 1)}</span><h3>${name}</h3><p class="cs-sum">${esc(s.summary)}</p></div>
          <div class="cs-text">${s.body.map(t => `<p>${esc(t)}</p>`).join('')}${points}</div>
        </div>`;
    }).join('');
    const pdf = decks.length ? `
      <aside class="cs-pdf" id="cs-pdf" aria-label="Attached PDF">
        <div class="sec-label"><span class="mono">Attached PDF</span><span class="mono dim">${pad2(decks.length)}</span></div>
        ${decks.length > 1 ? `<div class="pdf-tabs" role="tablist">${decks.map((d, i) => `<button type="button" class="mono" role="tab" aria-selected="${i === 0}" data-pdf-tab="${i}">PDF ${pad2(i + 1)}</button>`).join('')}</div>` : ''}
        <div class="card pdf-view" id="pdf-view">${pdfFrame(decks[0], deckName(decks[0], 0))}</div>
        <ul class="pdf-files">${decks.map((d, i) => `
          <li class="pdf-file">
            <span class="pdf-ico" aria-hidden="true">PDF</span>
            <span class="pdf-name"><b>${esc(deckName(d, i))}</b><span>${esc(p.fullTitle)} · ${deckMeta(d)}</span></span>
          </li>`).join('')}
        </ul>
      </aside>` : '';
    return `
      <section class="cs" aria-label="Case study">
        <div class="sec-label"><span class="mono">Overview</span><span class="mono dim">Problem · Solution · Result</span></div>
        <div class="cs-strip">${strip}</div>
        <div class="cs-body${decks.length ? '' : ' cs-body--solo'}">
          <div class="cs-rows">${rows}</div>
          ${pdf}
        </div>
      </section>`;
  }

  // Making-of: planning, design and development steps with intermediate results (js/making.js).
  const MAKING = window.PORTFOLIO_MAKING || {};
  const MAKING_STEPS = { plan: ['기획', 'Planning'], design: ['디자인', 'Design'], dev: ['개발', 'Development'] };
  const tt = pair => Array.isArray(pair) ? t(pair[0], pair[1]) : (pair || '');
  function makingFigures(p) {
    const mk = MAKING[p.id];
    return mk ? mk.steps.flatMap(s => (s.figures || []).map(f => ({ src: f.src, w: f.w, h: f.h, label: tt(f.label) }))) : [];
  }
  function makingHTML(p, offset) {
    const mk = MAKING[p.id];
    if (!mk) return '';
    let fig = offset;
    const figure = f => {
      const i = fig++;
      const dims = f.w ? ` width="${f.w}" height="${f.h}"` : imageDimensions(f.src);
      return `<figure class="making-fig"><button class="pd-gallery-open" type="button" data-gallery-index="${i}" aria-label="${esc(tt(f.label))} ${t('크게 보기', 'view enlarged')}"><img src="${src(f.src)}"${dims}${f.w ? '' : responsive(f.src, '(max-width: 900px) 100vw, 40vw')} alt="" loading="lazy" decoding="async"><span aria-hidden="true">↗</span></button><figcaption class="mono dim">${esc(tt(f.label))}</figcaption></figure>`;
    };
    const steps = mk.steps.map((s, i) => {
      const [ko, en] = MAKING_STEPS[s.key];
      const table = s.table ? `
            <table class="making-table">
              <thead><tr>${s.table.head.map(h => `<th scope="col">${esc(tt(h))}</th>`).join('')}</tr></thead>
              <tbody>${s.table.rows.map(([k, v]) => `<tr><td>${esc(tt(k))}</td><td class="mono">${esc(v)}</td></tr>`).join('')}</tbody>
              <caption class="mono dim">${esc(tt(s.table.note))}</caption>
            </table>` : '';
      const ai = s.ai ? `<p class="making-ai"><span class="mono">AI</span><span>${esc(tt(s.ai))}${s.aiLink ? ` <a href="${esc(s.aiLink)}">${t('수정 기록 보기', 'See the log')} ↗</a>` : ''}</span></p>` : '';
      const code = s.code ? `
          <figure class="making-code">
            <figcaption><span class="mono">${esc(s.code.file)}</span><span class="mono dim">${esc(s.code.lang)} · ${esc(tt(s.code.label))}</span></figcaption>
            <pre tabindex="0"><code>${esc(s.code.text)}</code></pre>
          </figure>` : '';
      return `
        <article class="making-step" id="making-${s.key}" data-reveal>
          <header class="making-step-head"><span class="mono dim">${pad2(i + 1)} / ${en.toUpperCase()}</span><span class="making-step-tag">${t(ko, en)}</span><h3>${esc(tt(s.title))}</h3></header>
          <div class="making-step-body${(s.figures || []).length ? '' : ' making-step-body--solo'}">
            <div class="making-text">${s.body.map(b => `<p>${esc(tt(b))}</p>`).join('')}${(s.figures || []).length ? `${table}${ai}` : ''}</div>
            ${(s.figures || []).length ? `<div class="making-figs${s.figures.length > 1 ? ' making-figs--2' : ''}">${s.figures.map(figure).join('')}</div>` : `<div class="making-text">${table}${ai}</div>`}
          </div>${code}
        </article>`;
    }).join('');
    return `
      <section class="pd-making" id="making" aria-labelledby="making-title">
        <div class="sec-label"><span class="mono">Making</span><span class="mono dim">Plan · Design · Develop</span></div>
        <div class="making-head">
          <h2 id="making-title" data-reveal>${t('제작 과정', 'How it was made')}</h2>
          <p data-reveal>${esc(tt(mk.intro))}</p>
          <nav class="making-nav" aria-label="${t('제작 단계', 'Making steps')}">${mk.steps.map((s, i) => `<a href="#making-${s.key}" data-jump="making-${s.key}"><span class="mono dim">${pad2(i + 1)}</span>${t(...MAKING_STEPS[s.key])}<span aria-hidden="true">↓</span></a>`).join('')}</nav>
        </div>
        ${steps}
      </section>`;
  }

  // Results in numbers — only for projects whose decks carry verified figures
  function metricsHTML(p) {
    const M = p.metrics;
    if (!M) return "";
    const fmt = v => String(v).replace(/\.0$/, "");
    const group = (g, gi) => {
      let body = "";
      if (g.kind === "bars") {
        body = "<ul class=\"m-bars\">" + g.items.map(it =>
          "<li><div class=\"m-bar-label\"><b>" + esc(it.label) + "</b>" + (it.sub ? "<span>" + esc(it.sub) + "</span>" : "") + "</div>" +
          "<div class=\"m-track\" role=\"img\" aria-label=\"" + esc(it.label) + " " + fmt(it.value) + "%\"><i style=\"--w:" + it.value + "%\"></i></div>" +
          "<span class=\"m-val tabular\">" + fmt(it.value) + "<small>%</small></span></li>").join("") + "</ul>";
      } else if (g.kind === "stack") {
        body = "<div class=\"m-stack\" role=\"img\" aria-label=\"" + esc(g.items.map(it => it.label + " " + it.value + "%").join(", ")) + "\">" +
          g.items.map((it, i) => "<i class=\"s" + i + "\" style=\"--w:" + it.value + "%\"></i>").join("") + "</div>" +
          "<ul class=\"m-legend\">" + g.items.map((it, i) =>
            "<li><span class=\"m-dot s" + i + "\" aria-hidden=\"true\"></span><b>" + esc(it.label) + "</b><span class=\"m-val tabular\">" + fmt(it.value) + "<small>%</small></span>" +
            "<span class=\"mono dim\">" + (it.n != null ? it.n + t("명", " people") : "") + "</span>" + (it.sub ? "<p>" + esc(it.sub) + "</p>" : "") + "</li>").join("") + "</ul>";
      } else {
        body = "<ul class=\"m-stats m-stats--" + Math.min(g.items.length, 3) + "\">" + g.items.map(it =>
          "<li><span class=\"m-num tabular\">" + esc(it.value) + (it.unit ? "<small>" + esc(it.unit) + "</small>" : "") + "</span><span class=\"m-cap\">" + esc(it.label) + "</span></li>").join("") + "</ul>";
      }
      return "<div class=\"m-group\" data-reveal><div class=\"m-head\"><span class=\"mono dim\">" + pad2(gi + 1) + "</span><h3>" + esc(g.label) + "</h3>" +
        (g.sample ? "<p>" + esc(g.sample) + "</p>" : "") + "</div><div class=\"m-body\">" + body + "</div></div>";
    };
    return "<section class=\"metrics\" id=\"metrics\" aria-label=\"Results in numbers\">" +
      "<div class=\"sec-label\"><span class=\"mono\">Results in numbers</span><span class=\"ctx dim\">" + esc(M.title) + t(" · 출처: ", " · Source: ") + esc(M.source) + "</span></div>" +
      M.groups.map(group).join("") + "</section>";
  }

  const pdfFrame = (d, name) => {
    const info = deckPages(d);
    if (!info) return '';
    const [count, w, h] = info, key = deckKey(d);
    return `<div class="deck-viewer" data-deck="${esc(key)}" data-page="1" data-pages="${count}" tabindex="0" role="group" aria-roledescription="${t('슬라이드', 'slides')}" aria-label="${esc(name)}">
      <div class="deck-stage"><img class="deck-img" src="${deckPage(key, 1)}" width="${w}" height="${h}" alt="${esc(name)} 1 / ${count}" draggable="false" decoding="async"></div>
      <div class="deck-bar"><button type="button" class="deck-step" data-deck-step="-1" aria-label="${t('이전 페이지', 'Previous page')}" disabled>←</button><span class="mono deck-count" aria-live="polite">01 / ${pad2(count)}</span><button type="button" class="deck-step" data-deck-step="1" aria-label="${t('다음 페이지', 'Next page')}"${count > 1 ? '' : ' disabled'}>→</button></div>
    </div>`;
  };
  function stepDeck(viewer, delta) {
    const count = Number(viewer.dataset.pages), page = Math.min(count, Math.max(1, Number(viewer.dataset.page) + delta));
    if (page === Number(viewer.dataset.page)) return;
    const key = viewer.dataset.deck, img = viewer.querySelector('.deck-img');
    viewer.dataset.page = page;
    img.src = deckPage(key, page);
    img.alt = img.alt.replace(/\d+ \/ \d+$/, `${page} / ${count}`);
    viewer.querySelector('.deck-count').textContent = `${pad2(page)} / ${pad2(count)}`;
    viewer.querySelector('[data-deck-step="-1"]').disabled = page === 1;
    viewer.querySelector('[data-deck-step="1"]').disabled = page === count;
    if (page < count) new Image().src = deckPage(key, page + 1);
  }

  function embedHTML(kind, item, i, count, poster) {
    const isDeck = kind === 'deck';
    const num = count > 1 ? ` ${pad2(i + 1)}` : '';
    const label = item.label || (isDeck ? 'Presentation deck' : 'Film') + num;
    const out = isDeck || item.kind === 'local' ? '' : item.kind === 'youtube' ? ytWatch(item.id) : driveView(item.id);
    const host = item.kind === 'youtube' ? 'YouTube' : 'Google Drive';
    const media = isDeck ? pdfFrame(item, label)
      : item.kind === 'local' && /^assets\/video\/[\w.-]+\.mp4$/.test(item.src)
        ? `<video src="${esc(item.src)}"${poster ? ` poster="${esc(src(poster))}"` : ''} controls controlslist="nodownload noremoteplayback" disablepictureinpicture disableremoteplayback playsinline preload="metadata" draggable="false" aria-label="${esc(label)}"></video>`
        : item.kind === 'youtube' && /^[\w-]{11}$/.test(item.id)
          ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(item.id)}?rel=0" title="${esc(label)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`
          : item.kind === 'drive' && /^[\w-]{10,}$/.test(item.id)
            ? `<iframe src="https://drive.google.com/file/d/${esc(item.id)}/preview" title="${esc(label)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
            : '';
    return `
      <figure class="embed${isDeck ? ' embed--deck' : item.kind === 'local' ? ' embed--local' : ''}" data-reveal>
        <div class="card">${media}</div>
        <figcaption class="embed-cap"><span class="mono">${esc(label)}</span>${out ? `<a class="mono" href="${esc(out)}" target="_blank" rel="noopener noreferrer">Open in ${host} ↗</a>` : ''}</figcaption>
      </figure>`;
  }

  // Live web pages (site, demo): the real page in an iframe, rendered at a desktop or phone viewport and scaled to fit.
  const LIVE_VIEW = { desktop: [1440, 900], mobile: [390, 844] };
  let liveObserver = null;
  function liveHTML(p) {
    const items = (p.media.live || []).map(l => ({ ...l, href: externalUrl(l.src) })).filter(l => l.href);
    return items.map((item, i) => {
      const label = t(item.label, item.labelEn || item.label);
      const url = new URL(item.href);
      const heading = item.heading || 'Live demo';
      const note = item.note ? t(item.note, item.noteEn || item.note) : '';
      const cap = item.caption ? t(item.caption, item.captionEn || item.caption) : '';
      // A phone-first app opens in the phone view on every screen; otherwise the width decides.
      const fixed = item.mode === 'mobile' ? 'mobile' : '';
      const mode = fixed || 'desktop';
      return `
      <section class="pd-block pd-live"${i === 0 ? ' id="live"' : ''} aria-label="${esc(heading)}">
        <div class="sec-label"><span class="mono">${esc(heading)}</span>${note ? `<span class="ctx dim">${esc(note)}</span>` : ''}</div>
        <div class="live" data-live data-mode="${mode}"${fixed ? ' data-fixed="1"' : ''}>
          <div class="live-bar">
            <div class="live-modes" role="tablist" aria-label="${t('화면 크기', 'Viewport')}">
              <button type="button" class="mono" role="tab" aria-selected="${mode === 'desktop'}" data-live-mode="desktop">Desktop</button>
              <button type="button" class="mono" role="tab" aria-selected="${mode === 'mobile'}" data-live-mode="mobile">Mobile</button>
            </div>
            <span class="live-url mono" aria-hidden="true"><i></i>${esc(url.host + url.pathname)}</span>
            <a class="live-open mono" href="${esc(item.href)}" target="_blank" rel="noopener noreferrer">${t('새 창에서 열기', 'Open in new tab')} ↗</a>
          </div>
          <div class="live-stage" data-live-stage>
            <div class="live-frame" data-live-frame>
              <iframe src="${esc(item.href)}" title="${esc(label)}" referrerpolicy="strict-origin-when-cross-origin"></iframe>
            </div>
          </div>
          <p class="live-cap"><span class="mono">${esc(label)}</span>${cap ? `<span class="mono dim">${esc(cap)}</span>` : ''}</p>
        </div>
      </section>`;
    }).join('');
  }
  function fitLiveBox(box) {
    const stage = box.querySelector('[data-live-stage]'), frame = box.querySelector('[data-live-frame]');
    const avail = stage.clientWidth;
    if (!avail) return;
    // Until the visitor picks a size, narrow layouts show the phone view.
    if (box.dataset.auto) {
      const auto = avail < 700 ? 'mobile' : 'desktop';
      if (box.dataset.mode !== auto) {
        box.dataset.mode = auto;
        $$('[data-live-mode]', box).forEach(b => b.setAttribute('aria-selected', b.dataset.liveMode === auto));
      }
    }
    const mobile = box.dataset.mode === 'mobile';
    const [baseW, vh] = LIVE_VIEW[mobile ? 'mobile' : 'desktop'];
    const pad = mobile ? 28 : 0;
    // Desktop: keep the stage within the window height; wide screens give the page a wider viewport instead of a taller stage.
    const scale = mobile
      ? Math.min(1, (avail - pad * 2) / baseW, 720 / vh)
      : Math.min(avail / baseW, Math.max(0.5, (window.innerHeight - 150) / vh));
    const vw = mobile ? baseW : Math.round(avail / scale);
    frame.style.width = `${vw}px`;
    frame.style.height = `${vh}px`;
    frame.style.transform = `scale(${scale})`;
    frame.style.left = mobile ? `${Math.round((avail - vw * scale) / 2)}px` : '0px';
    frame.style.top = `${pad}px`;
    stage.style.height = `${Math.round(vh * scale + pad * 2)}px`;
  }
  const fitLive = () => $$('[data-live]', detail).forEach(fitLiveBox);
  function setLiveMode(box, mode) {
    if (!box || !LIVE_VIEW[mode]) return;
    delete box.dataset.auto;
    box.dataset.mode = mode;
    $$('[data-live-mode]', box).forEach(b => b.setAttribute('aria-selected', b.dataset.liveMode === mode));
    fitLiveBox(box);
  }
  function watchLive() {
    liveObserver?.disconnect();
    liveObserver = null;
    const boxes = $$('[data-live]', detail);
    if (!boxes.length) return;
    boxes.forEach(box => { if (!box.dataset.fixed) box.dataset.auto = '1'; });
    fitLive();
    liveObserver = new ResizeObserver(fitLive);
    boxes.forEach(box => liveObserver.observe(box.querySelector('[data-live-stage]')));
  }

  const galleryViewer = $('#gallery-viewer');
  const galleryViewerImage = $('#gallery-viewer-image');
  let galleryItems = [], galleryIndex = 0, galleryProject = '', activeProject = null;
  const showGalleryImage = () => {
    const item = galleryItems[galleryIndex];
    if (!item) return;
    const full = src(item.src);
    const preview = detail.querySelector(`[data-gallery-index="${galleryIndex}"] img`);
    galleryViewerImage.src = preview?.naturalWidth ? preview.currentSrc : full;
    galleryViewerImage.alt = item.label || galleryProject;
    $('#gallery-viewer-caption').textContent = item.label || galleryProject;
    $('#gallery-viewer-count').textContent = `${pad2(galleryIndex + 1)} / ${pad2(galleryItems.length)}`;
    $('[data-gallery-prev]').disabled = galleryIndex === 0;
    $('[data-gallery-next]').disabled = galleryIndex === galleryItems.length - 1;
    if (galleryViewerImage.src !== new URL(full, location.href).href) {
      const index = galleryIndex, project = galleryProject, highRes = new Image();
      highRes.src = full;
      highRes.decode().then(() => {
        if (galleryViewer.open && galleryIndex === index && galleryProject === project) galleryViewerImage.src = full;
      }).catch(() => {});
    }
  };
  const stepGallery = direction => {
    const next = galleryIndex + direction;
    if (next < 0 || next >= galleryItems.length) return;
    galleryIndex = next;
    showGalleryImage();
  };
  galleryViewer.addEventListener('click', e => {
    if (e.target === galleryViewer || e.target.closest('[data-gallery-close]')) galleryViewer.close();
    else if (e.target.closest('[data-gallery-prev]')) stepGallery(-1);
    else if (e.target.closest('[data-gallery-next]')) stepGallery(1);
  });
  galleryViewer.addEventListener('close', () => { galleryViewerImage.removeAttribute('src'); });
  let touchStart = null;
  $('.gallery-viewer-stage').addEventListener('touchstart', e => {
    if (e.touches.length === 1) touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  $('.gallery-viewer-stage').addEventListener('touchend', e => {
    if (!touchStart || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStart.x;
    const dy = e.changedTouches[0].clientY - touchStart.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) stepGallery(dx < 0 ? 1 : -1);
    touchStart = null;
  }, { passive: true });
  galleryViewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      stepGallery(e.key === 'ArrowRight' ? 1 : -1);
    }
  });

  // Clips load and play only while on screen; reduced motion leaves them paused until tapped.
  let clipObserver = null, clipVideos = [];
  // Unobserve explicitly so no detached video stays observed after leaving a project.
  function releaseClips() {
    clipVideos.forEach(v => clipObserver.unobserve(v));
    clipObserver?.disconnect();
    clipObserver = null; clipVideos = [];
  }
  function watchClips() {
    releaseClips();
    const videos = $$('.pd-clip video', detail);
    if (!videos.length) return;
    clipVideos = videos;
    if (reduced) videos.forEach(v => v.closest('.pd-clip').classList.add('is-paused'));
    clipObserver = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      const fig = target.closest('.pd-clip');
      if (!isIntersecting) { target.pause(); return; }
      if (reduced || fig.classList.contains('is-paused')) return;
      target.play().catch(() => fig.classList.add('is-paused'));
    }), { threshold: 0.35 });
    videos.forEach(v => clipObserver.observe(v));
  }

  // Stacked festival clips: on-site footage on top, stage preview mock-up below.
  function clipsHTML(list, title, note) {
    const clipList = (list || []).filter(c => /^assets\/video\/[\w.-]+\.mp4$/.test(c.src));
    return clipList.length ? `
      <section class="pd-block" aria-label="${t('현장 영상과 프리비즈', 'Live footage and stage preview')}">
        <div class="sec-label"><span class="mono">${title ? esc(title) : 'Live × Previz'}</span><span class="ctx dim">${esc(note || t('위 현장 영상 · 아래 프리비즈 목업', 'Top: live footage · Bottom: stage preview'))}</span></div>
        <div class="pd-clips">${clipList.map(c => `
          <figure class="pd-clip" data-reveal>
            <button class="pd-clip-toggle" type="button" aria-label="${esc(c.label)} ${t('재생 / 일시정지', 'play / pause')}">
              <video src="${esc(c.src)}"${c.poster ? ` poster="${esc(src(c.poster))}"` : ''} width="720" height="900" muted loop playsinline disablepictureinpicture preload="none" draggable="false" aria-hidden="true"></video>
              <span class="pd-clip-state mono" aria-hidden="true"></span>
            </button>
            <figcaption class="mono dim">${esc(c.label)}</figcaption>
          </figure>`).join('')}
        </div>
      </section>` : '';
  }

  // One festival, several artists: a tab per artist, each with its own clips and films.
  const artistKey = key => String(key).replace(/[^\w-]/g, '');
  function artistsHTML(p) {
    const list = p.media.artists || [];
    if (!list.length) return '';
    const tabs = list.map((a, i) => {
      const k = artistKey(a.key);
      const counts = [a.clips?.length ? `${pad2(a.clips.length)} ${t('현장', 'live')}` : '', a.films?.length ? `${pad2(a.films.length)} ${t('영상', 'films')}` : ''].filter(Boolean).join(' · ');
      return `<button type="button" class="artist-tab" role="tab" id="artist-tab-${k}" aria-controls="artist-${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-artist-tab="${k}">
          <span class="artist-tab-img"><img src="${src(a.cover)}"${imageDimensions(a.cover)}${responsive(a.cover, '(max-width: 760px) 30vw, 14vw')} alt="" loading="lazy" decoding="async"></span>
          <span class="artist-tab-name">${esc(a.name)}</span>
          <span class="artist-tab-meta mono dim">${counts}</span>
        </button>`;
    }).join('');
    const panels = list.map((a, i) => {
      const k = artistKey(a.key);
      const films = a.films?.length ? `
        <section class="pd-block" aria-label="Film">
          <div class="sec-label"><span class="mono">Film</span><span class="mono dim">${pad2(a.films.length)}</span></div>
          <div class="embeds${a.films.length > 1 ? ' embeds--2' : ''}">${a.films.map((f, j) => embedHTML('film', f, j, a.films.length, f.poster || null)).join('')}</div>
        </section>` : '';
      return `
      <div class="artist-panel" role="tabpanel" id="artist-${k}" aria-labelledby="artist-tab-${k}"${i === 0 ? '' : ' hidden'}>
        <div class="artist-head">
          <span class="mono dim">${pad2(i + 1)} / ${pad2(list.length)}</span>
          <h2>${esc(a.name)}</h2>
          ${a.songs ? `<p class="artist-songs mono">${esc(a.songs)}</p>` : ''}
          ${a.note ? `<p class="artist-note">${esc(a.note)}</p>` : ''}
        </div>
        ${clipsHTML(a.clips)}
        ${films}
      </div>`;
    }).join('');
    return `
      <section class="pd-artists" id="artists" aria-label="Artists">
        <div class="sec-label"><span class="mono">Artists</span><span class="mono dim">${pad2(list.length)}</span></div>
        <div class="artist-tabs" role="tablist" aria-label="${t('아티스트 선택', 'Choose an artist')}">${tabs}</div>
        ${panels}
      </section>`;
  }

  function selectArtist(key, { focus = false, updateUrl = true } = {}) {
    const tab = detail.querySelector(`[data-artist-tab="${artistKey(key)}"]`);
    if (!tab) return false;
    $$('[data-artist-tab]', detail).forEach(b => {
      const on = b === tab;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(b.getAttribute('aria-controls'));
      if (!panel || panel.hidden === !on) return;
      if (!on) {
        // stop anything still playing in the panel being hidden
        panel.querySelectorAll('video').forEach(v => v.pause());
        panel.querySelectorAll('iframe').forEach(f => { const s = f.src; f.src = 'about:blank'; f.src = s; });
      }
      panel.hidden = !on;
      if (on) observeReveals(panel);
    });
    if (focus) tab.focus();
    if (updateUrl && activeProject) history.replaceState(null, '', `#/work/${activeProject.id}/${artistKey(key)}`);
    return true;
  }

  function renderDetail(id, sub) {
    const p = Object.hasOwn(byId, id) ? byId[id] : null;
    if (!p) { location.hash = '#/index'; return; }
    clearDetail();
    activeProject = p;
    const prevP = byId[D.projects[(p.n - 2 + TOTAL) % TOTAL].id], nextP = byId[D.projects[p.n % TOTAL].id];
    const m = p.media;
    const gallery = m.images.filter(im => im.src !== p.cover);
    const makingFigs = makingFigures(p);
    galleryItems = [...gallery, ...makingFigs];
    galleryProject = p.fullTitle;

    const facts = [
      ['Year', esc(p.year)],
      ['Discipline', esc(projectDiscs(p).map(d => d.ko).join(' / '))],
      ...p.details.map(d => [esc(d.k), esc(d.v)]),
      ...(MAKING[p.id] ? [['Making', `<a class="fact-link" href="#making" data-jump="making">${t('기획 · 디자인 · 개발 과정 보기', 'Planning, design and development')} ↓</a>`]] : []),
      ...((p.media.live || []).length ? [['Live', `<a class="fact-link" href="#live" data-jump="live">${t('웹사이트 · 데모 바로 보기', 'See the website and demo')} ↓</a>`]] : []),
      ...(p.media.decks.length ? [['Attachment', `<a class="fact-link" href="#cs-pdf" data-jump="cs-pdf">PDF ${pad2(p.media.decks.length)} — ${t('발표 자료 보기', 'View presentation')}</a>`]] : []),
      ...(p.awards.length ? [['Recognition', `<div class="chips">${p.awards.map(a => `<a class="chip chip--award" href="#/recognition" aria-label="${esc(a)} ${t('수상·선정 이력 보기', 'recognition details')}">${esc(a)}</a>`).join('')}</div>`]] : []),
    ];

    const films = m.films.length ? `
      <section class="pd-block" aria-label="Film">
        <div class="sec-label"><span class="mono">Film</span><span class="mono dim">${pad2(m.films.length)}</span></div>
        <div class="embeds${m.films.length > 1 ? ' embeds--2' : ''}">${m.films.map((f, i) => embedHTML('film', f, i, m.films.length, f.poster || null)).join('')}</div>
      </section>` : '';

    const decks = m.decks.length ? `
      <section class="pd-block" aria-label="Deck">
        <div class="sec-label"><span class="mono">Deck</span><span class="mono dim">${pad2(m.decks.length)}</span></div>
        <div class="embeds${m.decks.length > 1 ? ' embeds--2' : ''}">${m.decks.map((d, i) => embedHTML('deck', d, i, m.decks.length, null)).join('')}</div>
      </section>` : '';

    const imgs = gallery.length ? `
      <section class="pd-block" aria-label="Images">
        <div class="sec-label"><span class="mono">Images</span><span class="mono dim">${pad2(gallery.length)}</span></div>
        <div class="pd-gallery">${gallery.map((im, i) => `
          <figure data-reveal><button class="pd-gallery-open" type="button" data-gallery-index="${i}" aria-label="${esc(im.label || p.fullTitle)} ${t('크게 보기', 'view enlarged')}"><img src="${src(im.src)}"${imageDimensions(im.src)}${responsive(im.src, '(max-width: 760px) 100vw, 50vw')} alt="" loading="lazy" decoding="async"><span aria-hidden="true">↗</span></button>
          ${im.label ? `<figcaption class="mono dim">${esc(im.label)}</figcaption>` : ''}</figure>`).join('')}
        </div>
      </section>` : '';

    const clips = clipsHTML(m.clips, m.clipsTitle, m.clipsNote ? t(m.clipsNote, m.clipsNoteEn || m.clipsNote) : '');
    const artists = artistsHTML(p);

    // Retrospective: what was tried, changed and decided while making the work.
    const retro = p.retrospective && p.retrospective.items?.length ? `
      <section class="pd-block pd-retro" aria-labelledby="pd-retro-title">
        <div class="sec-label"><span class="mono">${t('회고', 'Retrospective')}</span><span class="mono dim">${pad2(p.retrospective.items.length)}</span></div>
        <h2 class="pd-retro-title" id="pd-retro-title" data-reveal>${esc(p.retrospective.title)}</h2>
        <ol class="pd-retro-list">${p.retrospective.items.map((it, i) => `
          <li data-reveal><span class="mono dim">${pad2(i + 1)}</span><h3>${esc(it.label)}</h3><p>${esc(it.body)}</p></li>`).join('')}
        </ol>
      </section>` : '';

    const links = m.links.length ? `
      <section class="pd-block" aria-label="Links">
        <div class="sec-label"><span class="mono">Links</span><span class="mono dim">${pad2(m.links.length)}</span></div>
        <div class="links">${m.links.map(l => {
          const href = externalUrl(l.href);
          return href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer"><span>${esc(l.label)}</span><span class="mono">${esc(new URL(href).hostname.replace('www.', ''))} ↗</span></a>` : '';
        }).join('')}
        </div>
      </section>` : '';

    const nav = (q, direction) => `
      <a class="next-card next-card--${direction}" href="#/work/${q.id}" data-reveal>
        <span class="next-card-label mono">${direction === 'prev' ? `← ${t('이전', 'Previous')}` : `${t('다음', 'Next')} →`}</span>
        <span class="next-card-title">${esc(q.fullTitle)}</span>
        <span class="next-card-arrow" aria-hidden="true">↗</span>
      </a>`;

    detail.innerHTML = `
      <article class="pd" aria-labelledby="pd-title">
        <div class="pd-bar">
          <a class="back mono" href="#/index" data-back><span aria-hidden="true">←</span> Index</a>
          <div class="pd-step mono">
            <button type="button" class="pd-share" data-share-project aria-label="${t('프로젝트 주소 복사', 'Copy project link')}">${t('공유', 'Share')} ↗</button>
            <a href="#/work/${prevP.id}" aria-label="Previous project">Prev</a>
            <span class="tabular">${pad2(p.n)} / ${TOTAL}</span>
            <a href="#/work/${nextP.id}" aria-label="Next project">Next</a>
          </div>
        </div>

        <section class="pd-hero site-pad">
          <div class="pd-hero-layout">
            <div class="pd-hero-copy">
              <div class="pd-hero-meta mono"><span>${esc(projectDiscs(p).map(d => d.label).join(' / '))}</span><span>${esc(p.year)}</span></div>
              <div class="pd-hero-heading">
              <h1 class="display" id="pd-title">${esc(p.fullTitle)}</h1>
              <p class="pd-ctx">${esc(p.context)}</p>
              ${p.awards.length ? `<div class="chips">${p.awards.map(a => `<a class="chip chip--award" href="#/recognition" aria-label="${esc(a)} ${t('수상·선정 이력 보기', 'recognition details')}">${esc(a)}</a>`).join('')}</div>` : ''}
              </div>
            </div>
            <figure class="pd-hero-media">
              <img src="${src(p.cover)}"${imageDimensions(p.cover)}${responsive(p.cover, '(max-width: 820px) 100vw, 65vw')} alt="${esc(p.fullTitle)}" fetchpriority="high" decoding="async">
            </figure>
          </div>
        </section>

        <section class="pd-intro">
          <div>
            <p class="pd-lead" data-reveal>${esc(p.lead)}</p>
            ${processCases[p.id] ? `<a class="project-process-link" href="#/process/${p.id}">${processCases[p.id]} 살펴보기 ↗</a>` : ''}
            ${p.lead2 && !p.caseStudy ? `<p class="pd-lead2" data-reveal>${esc(p.lead2)}</p>` : ''}
          </div>
          <dl class="pd-facts" data-reveal>
            ${facts.map(([k, v]) => `<div><dt class="fact-k">${k}</dt><dd>${v}</dd></div>`).join('')}
          </dl>
        </section>

        ${liveHTML(p)}
        ${metricsHTML(p)}
        ${films}
        ${p.id === 'FEELD' ? `<section class="feeld-system" aria-label="FEELD system" data-reveal>
          <div class="sec-label"><span class="mono">System / Interaction</span><span class="mono dim">Unity · OSC · Pure Data</span></div>
          <ol class="feeld-system-flow" aria-label="Experience states">
            <li><span class="mono">01</span>Intro</li><li><span class="mono">02</span>Dive</li><li><span class="mono">03</span>Explore</li><li><span class="mono">04</span>Return</li>
          </ol>
          <details class="feeld-system-detail">
            <summary>${t('구조와 신호 흐름', 'Architecture and signal flow')}</summary>
            <div class="feeld-signal-flow">
              <div><span class="mono">Input</span><strong>Leap Motion</strong><small>Hand · Position · Grab</small></div>
              <span aria-hidden="true">→</span>
              <div><span class="mono">Experience</span><strong>Unity / C#</strong><small>Gaussian Splatting · Reveal · Walk</small></div>
              <span aria-hidden="true">⇄</span>
              <div><span class="mono">Sound</span><strong>Pure Data</strong><small>OSC 9200 → / ← 9201</small></div>
            </div>
            <div class="feeld-system-feedback mono">Pure Data → FeeldPdIn → FeeldPdVine / FeeldTopoBand</div>
          </details>
        </section>` : ''}

        ${p.caseStudy ? caseStudyHTML(p) : `<section class="pd-sections" aria-label="Story">
          ${p.sections.map((s, i) => `
            <div class="pd-sec" data-reveal>
              <h3><span class="mono dim">${pad2(i + 1)}</span>${esc(s.label)}</h3>
              <p>${esc(s.body)}</p>
            </div>`).join('')}
        </section>${decks}`}
        ${makingHTML(p, gallery.length)}
        ${retro}
        ${artists}
        ${clips}
        ${imgs}
        ${links}

        <nav class="pd-next" aria-label="${t('다른 프로젝트로 이동', 'Browse other projects')}">
          <div class="pd-next-heading"><span class="mono">${t('다른 프로젝트', 'More projects')}</span><span class="mono dim">${pad2(p.n)} / ${TOTAL}</span></div>
          ${nav(prevP, 'prev')}
          ${nav(nextP, 'next')}
        </nav>
      </article>`;
    document.title = `${p.fullTitle} — Yebum Ko`;
    observeReveals(detail);
    watchClips();
    watchLive();
    if (sub && MAKING[p.id] && (sub === 'making' || Object.hasOwn(MAKING_STEPS, sub))) return sub === 'making' ? 'making' : `making-${sub}`;
    return sub ? selectArtist(sub, { updateUrl: false }) : false;
  }

  detail.addEventListener('click', e => {
    if (e.target.closest('[data-share-project]')) {
      const id = location.hash.startsWith('#/work/') ? location.hash.slice(7).split('/')[0] : location.pathname.split('/')[2];
      const url = `${location.origin}/work/${encodeURIComponent(id)}/`;
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => toast(t('프로젝트 주소를 복사했습니다.', 'Project link copied.'))).catch(() => toast(url));
      else toast(url);
      return;
    }
    const artistTab = e.target.closest('[data-artist-tab]');
    if (artistTab) { selectArtist(artistTab.dataset.artistTab); return; }
    const liveMode = e.target.closest('[data-live-mode]');
    if (liveMode) { setLiveMode(liveMode.closest('[data-live]'), liveMode.dataset.liveMode); return; }
    const clipButton = e.target.closest('.pd-clip-toggle');
    if (clipButton) {
      const video = clipButton.querySelector('video'), fig = clipButton.closest('.pd-clip');
      if (video.paused) { fig.classList.remove('is-paused'); video.play().catch(() => fig.classList.add('is-paused')); }
      else { fig.classList.add('is-paused'); video.pause(); }
      return;
    }
    const imageButton = e.target.closest('[data-gallery-index]');
    if (imageButton) {
      galleryIndex = Number(imageButton.dataset.galleryIndex);
      showGalleryImage();
      galleryViewer.showModal();
      return;
    }
    const jump = e.target.closest('[data-jump]');
    if (jump) {
      e.preventDefault();
      const el = document.getElementById(jump.dataset.jump);
      if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    const step = e.target.closest('[data-deck-step]');
    if (step) {
      stepDeck(step.closest('.deck-viewer'), Number(step.dataset.deckStep));
      return;
    }
    const tab = e.target.closest('[data-pdf-tab]');
    if (tab) {
      const i = Number(tab.dataset.pdfTab), d = activeProject?.media.decks[i];
      if (!d) return;
      $$('[data-pdf-tab]', detail).forEach(b => b.setAttribute('aria-selected', b === tab));
      const view = $('#pdf-view');
      if (view) view.innerHTML = pdfFrame(d, d.label || `PDF ${pad2(i + 1)}`);
    }
  });

  // Arrow keys / Home / End move between artist tabs (WAI-ARIA tabs pattern).
  detail.addEventListener('keydown', e => {
    const viewer = e.target.closest('.deck-viewer');
    if (viewer && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      stepDeck(viewer, e.key === 'ArrowLeft' ? -1 : 1);
      return;
    }
    const tab = e.target.closest('[data-artist-tab]');
    if (!tab) return;
    const tabs = $$('[data-artist-tab]', detail), i = tabs.indexOf(tab);
    const next = e.key === 'ArrowRight' ? tabs[(i + 1) % tabs.length] : e.key === 'ArrowLeft' ? tabs[(i - 1 + tabs.length) % tabs.length]
      : e.key === 'Home' ? tabs[0] : e.key === 'End' ? tabs[tabs.length - 1] : null;
    if (!next) return;
    e.preventDefault();
    selectArtist(next.dataset.artistTab, { focus: true });
  });

  return { renderDetail, galleryViewer, releaseClips };
}
