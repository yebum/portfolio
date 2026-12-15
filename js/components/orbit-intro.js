/* ════════════════════════════════════════════════════════════
   Orbit intro — the portfolio timeline as tilted rings that turn
   on their own axes. Scrolling spins them flat like a magic circle,
   folds them into one sphere, and the sphere opens into the showreel.
   One turn = 2025.01 → 2026.12 (24 months).
   ════════════════════════════════════════════════════════════ */
export function createOrbitIntro(D = window.PORTFOLIO) {
  const root = document.getElementById('orbit');
  const canvas = root && root.querySelector('.orbit-canvas');
  if (!canvas || !canvas.getContext) return;
  root.dataset.ready = '1';
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU = Math.PI * 2;
  const font = '"YK Intro", ' + getComputedStyle(document.body).fontFamily;   // a small embedded subset first, see _work/intro-fonts.py
  const MONTHS = 24;

  /* ── data → angles ─────────────────────────────────────── */
  const monthOf = s => {
    const m = String(s).match(/(\d{4})(?:\.(\d{1,2}))?/);
    if (!m) return 18;
    return (Number(m[1]) - 2025) * 12 + (m[2] ? Number(m[2]) - 1 : 5);
  };
  const rangeOf = s => {
    const str = String(s);
    const start = monthOf(str);
    const tail = str.split(/[–-]/)[1];
    if (!tail) return [start, start];
    if (/\d{4}/.test(tail)) return [start, monthOf(tail)];
    const m = tail.match(/^\s*(\d{1,2})/);
    return [start, m ? Math.floor(start / 12) * 12 + Number(m[1]) - 1 : 23];
  };
  const ang = m => ((m + 0.5) / MONTHS) * TAU;
  const short = (s, n) => { s = String(s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

  const projects = D.projects.slice();
  const byYear = {};
  projects.forEach(p => (byYear[p.year] = byYear[p.year] || []).push(p));
  const projectItems = [];
  Object.entries(byYear).forEach(([y, list]) => {
    const base = (Number(y) - 2025) * 12;
    list.slice().reverse().forEach((p, i) => projectItems.push({ a: ((base + (i + 0.5) * 12 / list.length) / MONTHS) * TAU, label: short(p.title, 16) }));
  });
  const awardItems = D.awards.map(a => ({ a: ang(monthOf(a.year)), label: short(a.project, 14) }));
  const expItems = D.experience.map(([y, name]) => {
    const [s, e] = rangeOf(y);
    return { a: ang(s), a2: ang(Math.max(s, e)), label: short(name, 15) };
  });


  /* ── rings (outer → inner), radius as a share of R ─────── */
  const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const rings = [
    { r: 1.00, y: 0.00, speed: 0.020, kind: 'months' },
    { r: 0.86, y: 0.02, speed: -0.034, kind: 'exp', items: expItems, title: `EXPERIENCE ${D.experience.length}` },
    { r: 0.71, y: 0.04, speed: 0.046, kind: 'award', items: awardItems, title: `AWARDS ${D.awards.length}` },
    { r: 0.57, y: 0.06, speed: -0.06, kind: 'work', items: projectItems, title: `WORK ${D.projects.length}` },
    { r: 0.44, y: 0.10, speed: 0.09, kind: 'dots', n: 120 },
    { r: 0.41, y: 0.16, speed: -0.07, kind: 'dots', n: 72 },
  ];
  // every ring has its own axis: a resting lean plus a slow sway on two axes
  const AXES = [
    [0.05, -0.03, 0.04, 0.03, 0.11, 0.07],
    [0.22, 0.10, 0.16, 0.12, 0.17, 0.13],
    [-0.18, 0.24, 0.20, 0.15, 0.13, 0.19],
    [0.30, -0.20, 0.22, 0.18, 0.21, 0.15],
    [-0.42, -0.12, 0.30, 0.26, 0.16, 0.23],
    [0.55, 0.35, 0.34, 0.30, 0.25, 0.18],
  ];
  rings.forEach((ring, i) => {
    ring.phase = i * 1.7;
    if (ring.items) ring.laid = ring.items.map(it => ({ ...it, at: it.a, text: '' }));   // marks only, until layout() places the labels
    [ring.leanX, ring.leanZ, ring.ampX, ring.ampZ, ring.fX, ring.fZ] = AXES[i];
    ring.rx = ring.rz = ring.ry = 0;
    ring.rr = ring.r;
    ring.dir = ring.speed > 0 ? 1 : -1;
    // its place on the sphere: data rings become meridians, the dotted rings become latitudes
    ring.meridian = ring.kind === 'dots' ? 0 : (i / 4) * Math.PI;
    ring.lat = ring.kind === 'dots' ? (i === 4 ? 0.62 : -0.62) : null;
  });
  const SPHERE = 0.46;

  /* ── projection ─────────────────────────────────────────── */
  let W = 0, H = 0, R = 0, dpr = 1, cx = 0, cy = 0, dprCap = 1.5, lift = 0, liftNow = -1;   // 1.5x is plenty for thin lines; drops to 1x on a slow device
  const cam = 3.2;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, dprCap);   // thin lines gain nothing past 1.5x, and it saves half the pixels
    stickTop = null; stageCache = null; glyphs.clear();
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    R = W > H ? Math.min(W * 0.56, H * 0.95) : Math.min(H * 0.46, W * 1.15);
    // the tilted rings reach further below their centre than above it, so the centre sits a little high
    lift = R * (W > H ? 0.045 : 0.115);
    cx = W / 2; cy = H / 2 - lift;
  };
  const state = { tilt: 0.5, yaw: 0, lift: 1 };
  // world point on ring → screen
  const project = (ring, a, dr = 0, dy = 0) => {
    let x = Math.cos(a) * (ring.rr + dr), z = Math.sin(a) * (ring.rr + dr), y = ring.y * state.lift + (ring.yy || 0) + dy, c, s;
    c = Math.cos(ring.rx); s = Math.sin(ring.rx); [y, z] = [y * c - z * s, y * s + z * c];   // ring's own X axis
    c = Math.cos(ring.rz); s = Math.sin(ring.rz); [x, y] = [x * c - y * s, x * s + y * c];   // ring's own Z axis
    c = Math.cos(ring.ry); s = Math.sin(ring.ry); [x, z] = [x * c + z * s, -x * s + z * c];   // ring's meridian on the sphere
    c = Math.cos(state.yaw); s = Math.sin(state.yaw); [x, z] = [x * c + z * s, -x * s + z * c]; // whole dial turns
    c = Math.cos(state.tilt); s = Math.sin(state.tilt);
    const y2 = y * c - z * s, z2 = y * s + z * c;
    const k = cam / (cam - z2);
    return [cx + x * R * k, cy - y2 * R * k, k];
  };

  // far side fades, near side is solid
  let baseAlpha = 1, textAlpha = 1, labels = false;
  const depthAlpha = k => baseAlpha * Math.min(1, Math.max(0.22, (k - 0.72) * 1.6));

  // each glyph is drawn once into its own little bitmap; stamping bitmaps is far cheaper than fillText
  const glyphs = new Map();
  const glyph = ch => {
    const key = ctx.font + '|' + dpr + '|' + ch;
    let g = glyphs.get(key);
    if (!g) {
      const k = dpr * 1.5, px = parseFloat(ctx.font.match(/([\d.]+)px/)[1]);
      const w = Math.ceil((ctx.measureText(ch).width + 4) * k), h = Math.ceil(px * 1.5 * k);
      const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h);
      const x = c.getContext('2d');
      x.font = ctx.font; x.textBaseline = 'middle'; x.fillStyle = '#0a0a0a';
      x.setTransform(k, 0, 0, k, 0, 0); x.fillText(ch, 2, px * 0.75);
      g = { c, w: w / k, h: h / k };
      if (glyphs.size > 1500) glyphs.clear();
      glyphs.set(key, g);
    }
    return g;
  };
  // text written on the ring plane, flowing along the circle
  const ringText = (ring, a, str, size, dr = 0) => {
    if (textAlpha <= 0.01) return;
    const rad = R * (ring.rr + dr);
    const ink = +(/,\s*([\d.]+)\)$/.exec(ctx.fillStyle) || [0, 1])[1];   // the colour's own alpha, applied on the stamp
    let at = a;
    for (const ch of str) {
      const p = project(ring, at, dr), t = project(ring, at + 0.002, dr), o = project(ring, at, dr + 0.002);
      const tx = (t[0] - p[0]) / (0.002 * rad), ty = (t[1] - p[1]) / (0.002 * rad);
      const ox = (o[0] - p[0]) / (0.002 * R), oy = (o[1] - p[1]) / (0.002 * R);
      ctx.setTransform(dpr * tx, dpr * ty, -dpr * ox, -dpr * oy, dpr * p[0], dpr * p[1]);
      ctx.globalAlpha = depthAlpha(p[2]) * textAlpha * ink;
      if (ch !== ' ' && p[0] > -40 && p[0] < W + 40 && p[1] > -40 && p[1] < H + 40) {   // skip spaces and glyphs off screen
        const g = glyph(ch);
        ctx.drawImage(g.c, -2, -g.h / 2, g.w, g.h);
      }
      at += (advance(ch) * size + size * 0.04) / rad;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = baseAlpha;
  };
  const dot = (ring, a, rad, dr = 0) => {
    const p = project(ring, a, dr);
    ctx.globalAlpha = depthAlpha(p[2]);
    ctx.beginPath(); ctx.arc(p[0], p[1], rad * p[2], 0, TAU); ctx.fill();
    ctx.globalAlpha = baseAlpha;
  };
  const tri = (ring, a, size, dr = 0) => {
    const p = project(ring, a, dr), q = project(ring, a - 0.025, dr), r = project(ring, a + 0.025, dr), o = project(ring, a, dr + 0.045);
    ctx.beginPath(); ctx.moveTo(o[0], o[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); ctx.closePath(); ctx.fill();
  };
  const arc = (ring, a1, a2, dr = 0, segs = 90) => {
    ctx.beginPath();
    const n = Math.max(2, Math.ceil(segs * Math.abs(a2 - a1) / TAU));
    for (let i = 0; i <= n; i++) {
      const p = project(ring, a1 + (a2 - a1) * i / n, dr);
      i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
    }
    ctx.stroke();
  };

  /* ── glyph widths and label lanes (angles scale with R, so measure once) ── */
  const widths = new Map();
  const advance = ch => {
    if (!widths.has(ch)) { const f = ctx.font; ctx.font = `400 100px ${font}`; widths.set(ch, ctx.measureText(ch).width / 100); ctx.font = f; }
    return widths.get(ch);
  };
  const LABEL = 0.02, LANES = [0.016, -0.058];
  const span = (str, r) => [...str].reduce((w, ch) => w + advance(ch) + 0.04, 0) * LABEL / r;
  const layout = () => {
    widths.clear();
    for (const ring of rings) {
      if (!ring.items) continue;
      const ends = LANES.map(() => -Infinity), starts = LANES.map(() => null);
      ring.items.sort((p, q) => p.a - q.a);
      // the ring's own name opens the turn, at 2025.01
      ring.laid = [{ a: 0.02, label: ring.title, title: true }, ...ring.items];
      for (const it of ring.laid) {
        it.text = it.label;
        const w = span(it.label, ring.r) + 0.03;
        let lane = ends.findIndex(e => it.a >= e);
        if (lane < 0) lane = ends.indexOf(Math.min(...ends));
        it.at = Math.max(it.a, ends[lane]);
        it.lane = LANES[lane];
        // a full turn is the whole timeline: never let a label run into the start of its lane
        if (starts[lane] !== null && it.at + w > starts[lane] + TAU - 0.02) { it.text = ''; it.at = it.a; continue; }
        if (starts[lane] === null) starts[lane] = it.at;
        ends[lane] = it.at + w;
      }
    }
  };

  /* ── scroll handoff ─────────────────────────────────────── */
  let progress = 0, stickTop = null, stickH = 0, stageCache = null;
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
  const readScroll = () => {
    const box = root.getBoundingClientRect();
    const stick = canvas.parentElement;
    if (stickTop === null) { stickTop = parseFloat(getComputedStyle(stick).top) || 0; stickH = stick.offsetHeight; }
    const top = stickTop;
    const run = Math.max(1, box.height - stickH);
    progress = Math.min(1, Math.max(0, (top - box.top) / run));
  };
  
  const ink = 'rgba(10,10,10,';
  let clock = 0, last = 0;

  const draw = now => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (!reduced) clock += dt;
    const magic = ease(progress / 0.28);                   // rings flatten into a turning magic circle
    const sphere = ease((progress - 0.24) / 0.3);          // and fold up into one sphere
    const appear = ease((progress - 0.44) / 0.12);                     // the showreel shows through the sphere
    const dive = ease((progress - 0.54) / 0.42);                       // then the camera pushes in through it
    const stage = progress > 0.15 ? stageBox() : null;
    const up = lift * (1 - magic);                                     // a flat, facing circle needs no lift
    if (Math.abs(up - liftNow) > 0.5) { liftNow = up; root.style.setProperty('--orbit-lift', `${up.toFixed(1)}px`); }
    cy = H / 2 - up + (stage ? (stage.y + stage.h / 2 - (H / 2 - up)) * sphere : 0);   // the sphere settles on the reel's own centre
    const free = 1 - magic;
    state.tilt = (0.48 + (Math.PI / 2 - 0.48) * magic) * (1 - sphere) + 0.3 * sphere;
    state.lift = Math.cos(state.tilt) * (1 - sphere);
    state.yaw = Math.sin(clock * 0.09) * 0.5 * free + sphere * (clock * 0.35 + progress * 4) + dive * 1.2;
    for (const ring of rings) {
      const sway = (ring.leanX + ring.ampX * Math.sin(clock * ring.fX + ring.phase)) * free;
      ring.rz = (ring.leanZ + ring.ampZ * Math.sin(clock * ring.fZ + ring.phase * 1.3)) * free;
      if (ring.lat === null) {
        ring.rx = sway + sphere * Math.PI / 2;
        ring.ry = sphere * ring.meridian;
        ring.rr = ring.r + (SPHERE - ring.r) * sphere;
        ring.yy = 0;
      } else {
        ring.rx = sway;
        ring.ry = 0;
        ring.rr = ring.r + (SPHERE * Math.cos(ring.lat) - ring.r) * sphere;
        ring.yy = SPHERE * Math.sin(ring.lat) * sphere;
      }
    }
    textAlpha = labels ? 1 - ease((progress - 0.28) / 0.22) : 0;
    // one camera for everything: the sphere is a window, and pushing in makes the window pass the frame's corners
    const zEnd = stage ? Math.max(2.2, Math.hypot(stage.w, stage.h) / 2 * 1.08 / (R * SPHERE)) : 3;
    const zoom = Math.exp(Math.log(zEnd) * dive);
    root.style.setProperty('--orbit-name', String(1 - ease((progress - 0.22) / 0.22)));
    openInto(stage ? appear : 0, zoom / zEnd, R * SPHERE * zoom, dive, stage, progress > 0.4);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    baseAlpha = 1 - ease((dive - 0.25) / 0.5);
    if (baseAlpha <= 0.003) return;                        // the rings have flown past: nothing left to draw
    ctx.globalAlpha = baseAlpha;
    const keepR = R; R = keepR * zoom;
    ctx.textBaseline = 'middle';
    ctx.lineCap = 'round';

    for (const ring of rings) {
      const spin = ring.phase + clock * ring.speed + ring.dir * progress * 7;   // scrolling winds the circle
      const A = a => a + spin;
      ctx.fillStyle = ink + '.9)'; ctx.strokeStyle = ink + '.85)';

      if (ring.kind === 'months') {
        ctx.lineWidth = 0.6; ctx.strokeStyle = ink + '.35)';
        arc(ring, A(0), A(TAU), -0.035, 220);
        for (const big of [false, true]) {                 // all ticks of one weight in one path
          ctx.lineWidth = big ? 1.1 : 0.6; ctx.strokeStyle = ink + (big ? '.85)' : '.35)');
          ctx.beginPath();
          for (let m = big ? 0 : 1; m < MONTHS * 4; m += big ? 4 : 1) {
            if (!big && m % 4 === 0) continue;
            const a = A(m / (MONTHS * 4) * TAU);
            const p = project(ring, a, -0.035), q = project(ring, a, big ? -0.07 : -0.05);
            ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]);
          }
          ctx.stroke();
        }
        ctx.font = `500 ${Math.max(9, R * 0.022)}px ${font}`;
        for (let m = 0; m < MONTHS; m++) ringText(ring, A(ang(m) - 0.05), monthNames[m % 12], Math.max(9, R * 0.022), 0.01);
        ctx.font = `600 ${Math.max(12, R * 0.04)}px ${font}`;
        ringText(ring, A(0.04), '2025', Math.max(12, R * 0.04), 0.07);
        ringText(ring, A(Math.PI + 0.04), '2026', Math.max(12, R * 0.04), 0.07);
        continue;
      }
      if (ring.kind === 'dots') {
        const bands = [[], [], [], []];
        for (let i = 0; i < ring.n; i++) {
          const p = project(ring, A(i / ring.n * TAU));
          bands[Math.min(3, Math.floor(depthAlpha(p[2]) / baseAlpha * 4 || 0))].push(p, i % 6 ? 0.9 : 1.8);
        }
        bands.forEach((b, k) => {
          if (!b.length) return;
          ctx.globalAlpha = baseAlpha * Math.max(0.22, (k + 0.5) / 4);
          ctx.beginPath();
          for (let j = 0; j < b.length; j += 2) { const p = b[j], r = b[j + 1] * p[2]; ctx.moveTo(p[0] + r, p[1]); ctx.arc(p[0], p[1], r, 0, TAU); }
          ctx.fill();
        });
        ctx.globalAlpha = baseAlpha;
        continue;
      }
      // data rings
      ctx.lineWidth = 0.5; ctx.strokeStyle = ink + '.18)';
      arc(ring, A(0), A(TAU), 0, 200);
      const size = R * LABEL;
      ctx.font = `500 ${Math.max(9, R * 0.019)}px ${font}`;
      ctx.fillStyle = ink + '.45)';
      ctx.font = `400 ${size}px ${font}`;
      for (const it of ring.laid) {
        if (it.title) {
          if (!it.text) continue;
          ctx.font = `500 ${size}px ${font}`; ctx.fillStyle = ink + '.42)';
          ringText(ring, A(it.at), it.text, size, it.lane);
          ctx.font = `400 ${size}px ${font}`;
          continue;
        }
        ctx.fillStyle = ink + '.92)'; ctx.strokeStyle = ink + '.92)';
        if (ring.kind === 'exp') {
          if (it.a2 > it.a + 0.01) { ctx.lineWidth = 2.4; arc(ring, A(it.a), A(it.a2), -0.02); }
          dot(ring, A(it.a), 2.2, -0.02);
        } else if (ring.kind === 'award') tri(ring, A(it.a), 1, -0.035);
        else dot(ring, A(it.a), 1.8, -0.02);
        ctx.fillStyle = ink + '.78)';
        if (!it.text) continue;
        if (it.at - it.a > 0.02) {                         // a thin leader when the label had to move along
          ctx.lineWidth = 0.5; ctx.strokeStyle = ink + '.3)'; arc(ring, A(it.a), A(it.at), it.lane > 0 ? 0.008 : -0.045);
        }
        ringText(ring, A(it.at + 0.006), it.text, size, it.lane);
      }
    }
    R = keepR;
    ctx.globalAlpha = 1;
  };

  /* ── the showreel sits inside the sphere at its final place; the camera pushes in
        until the sphere's window clears the frame: a copy does this exactly where the real one arrives, then hands over ── */
  let standin = null, standinKey = '', clip = null, slide = null;
  const reel = document.getElementById('reel');
  const realStage = reel && reel.querySelector('.showreel-stage');
  if (window.ResizeObserver) {                              // re-measure only when the layout really moves
    const ro = new ResizeObserver(() => { stageCache = null; stickTop = null; if (canvas.clientWidth !== W || canvas.clientHeight !== H) { resize(); if (W && H) draw(performance.now()); } });
    ro.observe(root); ro.observe(canvas); if (realStage) ro.observe(realStage);
  }
  const stageBox = () => {
    if (!realStage) return null;
    if (stageCache) return stageCache;
    const a = reel.getBoundingClientRect(), b = realStage.getBoundingClientRect();
    if (!b.width) return null;
    const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    return (stageCache = { y: b.top - a.top + navH, w: b.width, h: b.height, r: parseFloat(getComputedStyle(realStage).borderTopLeftRadius) || 0 });
  };
  const openInto = (t, scale, disc, dive, stage, warm) => {
    if (!reel) return;
    if (!warm || !stage) { if (standin) { standin.remove(); standin = null; } return; }   // only in the DOM while it is needed
    const key = (document.getElementById('showreel-count') || {}).textContent || '';
    if (!standin || key !== standinKey) {
      if (standin) standin.remove();
      standin = reel.cloneNode(true);
      standin.removeAttribute('id');
      standin.removeAttribute('aria-labelledby');
      standin.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      standin.querySelectorAll('[data-slide]').forEach(el => el.removeAttribute('data-slide'));
      standin.classList.add('orbit-standin');
      standin.setAttribute('aria-hidden', 'true');
      standin.inert = true;
      canvas.after(standin);
      clip = standin.querySelector('.showreel-stage');
      slide = standin.querySelector('.showreel-slide.is-active');
      standinKey = key;
    }
    // the whole frame sits inside the sphere and the camera moves towards it: transform only, nothing repaints
    clip.style.transform = scale >= 0.999 ? '' : `scale(${scale.toFixed(4)})`;
    standin.style.opacity = t >= 1 ? '' : t.toFixed(3);
    standin.style.setProperty('--reel-ui', String(ease((dive - 0.85) / 0.15)));   // titles only once the frame is in place
    standin.style.visibility = t > 0 ? 'visible' : 'hidden';
  };

  /* ── the copy is only a picture: once its controls are shown, clicks and hovers on it
        go to the same control of the real showreel, which the copy then mirrors ── */
  const realTarget = (x, y) => {
    if (!standin || standin.style.visibility === 'hidden') return null;
    if (parseFloat(standin.style.getPropertyValue('--reel-ui') || '0') < 0.5) return null;
    const copies = [...standin.querySelectorAll('a, button')];
    const reals = [...reel.querySelectorAll('a, button')];
    if (copies.length !== reals.length) return null;
    const inside = el => { const b = el.getBoundingClientRect(); return b.width && x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; };
    let i = copies.findIndex(el => el.tagName === 'BUTTON' && inside(el));
    if (i < 0) i = copies.findIndex(el => el.tagName === 'A' && el.classList.contains('is-active') && inside(el));
    if (i < 0) i = copies.findIndex(el => el.tagName === 'A' && !el.classList.contains('showreel-slide') && inside(el));
    return i < 0 ? null : reals[i];
  };
  if (reel) {
    const stick = canvas.parentElement;
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    let hovered = null;
    stick.addEventListener('click', e => {
      const el = realTarget(e.clientX, e.clientY);
      if (!el) return;
      e.preventDefault();
      el.click();
    });
    stick.addEventListener('pointermove', e => {
      const el = realTarget(e.clientX, e.clientY);
      stick.style.cursor = el ? 'pointer' : '';
      if (el !== hovered) {
        hovered = el;
        if (el && el.tagName === 'BUTTON' && fine.matches) el.dispatchEvent(new PointerEvent('pointerenter'));
      }
    });
    stick.addEventListener('pointerleave', () => { hovered = null; stick.style.cursor = ''; });
  }

  /* ── loop, only while the intro is on screen ───────────── */
  let raf = 0, visible = true;
  let done = false, cost = 0, drawn = 0, slow = 0, lastNow = 0;
  const loop = now => {
    readScroll();
    const end = progress >= 1;
    if (end !== done) {
      done = end; root.classList.toggle('is-done', end);
      if (end && standin) { standin.remove(); standin = null; }   // the real showreel is in place now
    }
    hideNav(!end && progress < 0.93 && root.getClientRects().length > 0);
    if (!end) {
      const t0 = performance.now(); draw(now);
      // a device that cannot keep up gets a 1x canvas once, for good
      cost = cost * 0.9 + (performance.now() - t0) * 0.1; drawn++;
      if (dprCap > 1 && drawn > 40 && (cost > 9 || (lastNow && now - lastNow > 26 && ++slow > 20))) { dprCap = 1; resize(); draw(now); }   // resizing clears the canvas: fill it again in the same frame
      lastNow = now;
    }
    raf = visible ? requestAnimationFrame(loop) : 0;
  };
  // the header steps aside while the orbit owns the screen and returns before the showreel opens
  let navHidden = false;
  const hideNav = on => { if (on !== navHidden) { navHidden = on; document.documentElement.classList.toggle('orbit-nav-hidden', on); } };
  const start = () => { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else hideNav(false); }).observe(root);
  addEventListener('resize', () => { resize(); if (!raf) draw(performance.now()); }, { passive: true });
  if (reduced) addEventListener('scroll', () => { if (!raf) { readScroll(); draw(performance.now()); } }, { passive: true });
  resize();
  // the first frame is rings only; the small labels follow as soon as their font is in (or after a short wait without it)
  const showLabels = () => { if (!labels) { layout(); labels = true; if (!raf) draw(performance.now()); } };
  requestAnimationFrame(() => setTimeout(() => {
    const own = document.fonts && [...document.fonts].some(f => f.family.includes('YK Intro'));
    if (!own) {                                            // without the intro subset, redraw glyphs as the web fonts arrive
      if (document.fonts) document.fonts.addEventListener('loadingdone', () => { glyphs.clear(); if (labels) layout(); });
      showLabels(); return;
    }
    document.fonts.load('400 16px "YK Intro"').then(showLabels, showLabels);
    setTimeout(showLabels, 600);
  }));
  start();
}
