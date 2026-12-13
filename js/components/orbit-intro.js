/* ════════════════════════════════════════════════════════════
   Orbit intro — the portfolio timeline as tilted rings that turn
   on their own axes. Scrolling spins them flat like a magic circle,
   folds them into one sphere, and the sphere opens into the showreel.
   One turn = 2025.01 → 2026.12 (24 months).
   ════════════════════════════════════════════════════════════ */
export function createOrbitIntro() {
  const root = document.getElementById('orbit');
  const canvas = root && root.querySelector('.orbit-canvas');
  if (!canvas || !canvas.getContext) return;
  const D = window.PORTFOLIO;
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU = Math.PI * 2;
  const font = getComputedStyle(document.body).fontFamily;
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
  let W = 0, H = 0, R = 0, dpr = 1, cx = 0, cy = 0, dprCap = 1.5;   // 1.5x is plenty for thin lines; drops to 1x on a slow device
  const cam = 3.2;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, dprCap);   // thin lines gain nothing past 1.5x, and it saves half the pixels
    stickTop = null; stageCache = null;
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    R = W > H ? Math.min(W * 0.56, H * 0.95) : Math.min(H * 0.46, W * 1.15);
    cx = W / 2; cy = H / 2;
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
  let baseAlpha = 1, textAlpha = 1;
  const depthAlpha = k => baseAlpha * Math.min(1, Math.max(0.22, (k - 0.72) * 1.6));

  // text written on the ring plane, flowing along the circle
  const ringText = (ring, a, str, size, dr = 0) => {
    if (textAlpha <= 0.01) return;
    const rad = R * (ring.rr + dr);
    let at = a;
    for (const ch of str) {
      const p = project(ring, at, dr), t = project(ring, at + 0.002, dr), o = project(ring, at, dr + 0.002);
      const tx = (t[0] - p[0]) / (0.002 * rad), ty = (t[1] - p[1]) / (0.002 * rad);
      const ox = (o[0] - p[0]) / (0.002 * R), oy = (o[1] - p[1]) / (0.002 * R);
      ctx.setTransform(dpr * tx, dpr * ty, -dpr * ox, -dpr * oy, dpr * p[0], dpr * p[1]);
      ctx.globalAlpha = depthAlpha(p[2]) * textAlpha;
      if (p[0] > -40 && p[0] < W + 40 && p[1] > -40 && p[1] < H + 40) ctx.fillText(ch, 0, 0);   // skip glyphs off screen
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
    const dive = Math.min(1, Math.max(0, (progress - 0.52) / 0.44));  // then the view falls through it
    const portal = ease((dive - 0.22) / 0.78);                         // and the showreel opens from its core
    const stage = progress > 0.15 ? stageBox() : null;
    cy = H / 2 + (stage ? (stage.y + stage.h / 2 - H / 2) * sphere : 0);   // the sphere settles on the reel's own centre
    const free = 1 - magic;
    state.tilt = (0.48 + (Math.PI / 2 - 0.48) * magic) * (1 - sphere) + 0.3 * sphere;
    state.lift = Math.cos(state.tilt) * (1 - sphere);
    state.yaw = Math.sin(clock * 0.09) * 0.5 * free + sphere * (clock * 0.35 + progress * 4) + dive * dive * 5;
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
    textAlpha = 1 - ease((progress - 0.28) / 0.22);
    const zoom = Math.exp(Math.pow(dive, 1.7) * Math.log(16));  // the camera falls in: rings rush out past the edges
    root.style.setProperty('--orbit-name', String(1 - ease((progress - 0.22) / 0.22)));
    openInto(stage ? portal : 0, stage, progress > 0.4);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    warp(dive);
    baseAlpha = 1 - ease((dive - 0.3) / 0.5);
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

  /* ── falling through: light streaks race outwards from a dark core, like moving
        down a tunnel in spacetime ── */
  const motes = Array.from({ length: 140 }, (_, i) => ({ a: (i * 2.399963) % TAU, r: 0.55 + ((i * 7919) % 97) / 97 * 0.4, z: ((i * 0.7548777) % 1) * 26 + ((i * 3571) % 13) / 13 }));
  const DEPTH = 26;
  const warp = d => {
    const on = ease(d / 0.3) * (1 - ease((d - 0.72) / 0.28));
    if (on <= 0.01) return;
    const S = Math.min(W, H) * 0.5;
    const zc = clock * 0.6 + Math.pow(d, 1.4) * 42;          // the camera travels down the tunnel, faster and faster
    const vel = 0.6 + 59 * Math.pow(d, 0.4) * 0.5;
    const bend = 1 - ease((d - 0.3) / 0.45);                 // the tunnel curves, then straightens onto the reel
    const ox = z => bend * (0.7 * Math.sin(z * 0.21 + 1.3) + 0.25 * Math.sin(z * 0.53));
    const oy = z => bend * (0.45 * Math.cos(z * 0.17) + 0.2 * Math.sin(z * 0.41 + 2));
    const bx = ox(zc), by = oy(zc);
    // a point on the tunnel wall: ring plane tilted along the tunnel so every ring is a true 3D circle
    const wall = (a, rad, z) => {
      const c = Math.cos(a), n = Math.sin(a);
      const tx = (ox(z + 0.05) - ox(z)) / 0.05, ty = (oy(z + 0.05) - oy(z)) / 0.05;
      const dz = z - zc - (c * tx + n * ty) * rad;
      if (dz < 0.12) return null;
      return [cx + (ox(z) - bx + c * rad) * S / dz, cy + (oy(z) - by + n * rad) * S / dz, dz];
    };
    const fog = dz => Math.pow(Math.max(0, 1 - dz / DEPTH), 1.3) * Math.min(1, (dz - 0.12) / 0.8);

    // the far end: a dark core at the vanishing point
    const vz = zc + DEPTH, vx = cx + (ox(vz) - bx) * S / DEPTH, vy = cy + (oy(vz) - by) * S / DEPTH, vr = S * 0.42 / DEPTH * 4;
    const core = ctx.createRadialGradient(vx, vy, 0, vx, vy, vr * 3);
    core.addColorStop(0, `rgba(10,10,10,${(0.95 * on).toFixed(3)})`);
    core.addColorStop(0.35, `rgba(10,10,10,${(0.6 * on).toFixed(3)})`);
    core.addColorStop(1, 'rgba(10,10,10,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = core;
    ctx.beginPath(); ctx.arc(vx, vy, vr * 3, 0, TAU); ctx.fill();

    ctx.strokeStyle = ink + '1)'; ctx.lineCap = 'round';
    const first = Math.floor(zc) + 1;
    for (let k = DEPTH - 1; k >= 0; k--) {                   // far to near, one path per ring
      const z = first + k, dz0 = z - zc, f = fog(dz0) * on;
      if (f < 0.01) continue;
      const segs = dz0 > 10 ? 20 : dz0 > 4 ? 32 : 56;
      ctx.globalAlpha = f * 0.75; ctx.lineWidth = Math.min(2.4, 0.35 + 4 / dz0);
      ctx.beginPath(); let pen = false;
      for (let s2 = 0; s2 <= segs; s2++) {
        const q = wall(s2 / segs * TAU, 1, z);
        if (!q) { pen = false; continue; }
        pen ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); pen = true;
      }
      if (z % 3 === 0) {                                     // every third ring carries dial ticks, in the same path
        for (let t = 0; t < 36; t++) {
          const a = t / 36 * TAU, p1 = wall(a, 1, z), p2 = wall(a, t % 3 ? 0.95 : 0.88, z);
          if (p1 && p2) { ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); }
        }
      }
      ctx.stroke();
    }
    // rails along the tunnel, drawn in four depth bands
    ctx.lineWidth = 0.6;
    for (let band = 0; band < 4; band++) {
      const k0 = band * DEPTH / 4, k1 = k0 + DEPTH / 4;
      ctx.globalAlpha = fog(k0 + DEPTH / 8 + 0.3) * on * 0.4;
      ctx.beginPath();
      for (let r2 = 0; r2 < 12; r2++) {
        const a = r2 / 12 * TAU + 0.13;
        let prev = null;
        for (let k = k0; k <= k1 + 0.01; k += 1) {
          const q = wall(a, 1, zc + 0.3 + k);
          if (q && prev) { ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); }
          prev = q;
        }
      }
      ctx.stroke();
    }
    // motes stretched by the speed of the fall, grouped by depth
    const mb = [[], [], [], []];
    for (const m of motes) {
      const dz = ((m.z - zc) % DEPTH + DEPTH) % DEPTH, z = zc + dz;
      const head = wall(m.a, m.r, z), tail = wall(m.a, m.r, z + Math.min(3, vel * 0.03));
      if (head && tail) mb[Math.min(3, Math.floor(dz / DEPTH * 4))].push(head, tail);
    }
    mb.forEach((b, k) => {
      if (!b.length) return;
      const dz = (k + 0.5) * DEPTH / 4;
      ctx.globalAlpha = fog(dz) * on * 0.9; ctx.lineWidth = Math.min(3, 0.5 + 3 / Math.max(1, k * DEPTH / 4));
      ctx.beginPath();
      for (let j = 0; j < b.length; j += 2) { ctx.moveTo(b[j][0], b[j][1]); ctx.lineTo(b[j + 1][0], b[j + 1][1]); }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  };

  /* ── the showreel opens from the core as a widening portal and settles into its
        own frame: a copy does this exactly where the real one arrives, then hands over ── */
  let standin = null, standinKey = '', clip = null, slide = null;
  const reel = document.getElementById('reel');
  const realStage = reel && reel.querySelector('.showreel-stage');
  if (window.ResizeObserver) {                              // re-measure only when the layout really moves
    const ro = new ResizeObserver(() => { stageCache = null; stickTop = null; });
    ro.observe(root); if (realStage) ro.observe(realStage);
  }
  const stageBox = () => {
    if (!realStage) return null;
    if (stageCache) return stageCache;
    const a = reel.getBoundingClientRect(), b = realStage.getBoundingClientRect();
    if (!b.width) return null;
    const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    return (stageCache = { y: b.top - a.top + navH, w: b.width, h: b.height, r: parseFloat(getComputedStyle(realStage).borderTopLeftRadius) || 0 });
  };
  const openInto = (t, stage, warm) => {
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
    const full = Math.hypot(stage.w, stage.h) / 2 + 2;
    clip.style.clipPath = t >= 1 ? 'none' : `circle(${(full * Math.pow(t, 1.5)).toFixed(1)}px at 50% 50%)`;
    if (slide) {                                            // the picture rushes up out of the depth and comes to rest
      slide.style.scale = String(1 + 0.6 * Math.pow(1 - t, 2));
    }
    const tilt = Math.pow(1 - t, 2);                        // the portal swings round to face the viewer as it lands
    clip.style.transform = t >= 1 ? '' : `perspective(${Math.round(stage.w * 1.4)}px) rotateX(${(28 * tilt).toFixed(2)}deg) rotateY(${(-22 * tilt).toFixed(2)}deg)`;
    standin.style.setProperty('--reel-ui', String(ease((t - 0.8) / 0.2)));   // titles only once the frame is in place
    standin.style.visibility = t > 0 ? 'visible' : 'hidden';
  };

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
      if (dprCap > 1 && drawn > 40 && (cost > 9 || (lastNow && now - lastNow > 26 && ++slow > 20))) { dprCap = 1; resize(); }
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
  layout();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { layout(); start(); });
  start();
}
