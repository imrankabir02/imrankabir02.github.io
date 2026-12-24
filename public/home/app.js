{
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const powered = () => root.dataset.power !== 'off';
const seen = (el, fn, opt) => { const io = new IntersectionObserver(es => es.forEach(e => fn(e.isIntersecting, e)), opt); io.observe(el); return io; };
const onPower = [];

/* ---------- The switch: load shedding ---------- */
const switches = $$('[data-power-switch]');
const label = () => switches.forEach(b => b.setAttribute(b.getAttribute('role') === 'switch' ? 'aria-checked' : 'aria-pressed', String(powered())));
let turning = false, goal = powered();
function setPower(on, from) {
  if (on === goal) return;
  goal = on;
  const apply = () => { if (goal === powered()) return; root.dataset.power = goal ? 'on' : 'off'; label(); onPower.forEach(f => f(goal)); };
  // A second press while the light is still spreading switches at once, inside the spreading circle.
  // Restarting or skipping a running transition can crash the tab.
  if (turning || !from || calm.matches || !document.startViewTransition) return apply();
  const b = from.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
  const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(apply), over = () => { turning = false; };
  turning = true;
  vt.finished.then(over, over);
  vt.ready.then(() => root.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
    { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
}
let chosen = false; try { chosen = !!localStorage.getItem('kabir-power'); } catch {}
// A dark device only sets the colours. The current is cut when the visitor cuts it.
const live = () => powered() || !chosen;
switches.forEach(b => b.addEventListener('click', () => {
  const on = !goal; chosen = true; setPower(on, b);
  try { localStorage.setItem('kabir-power', on ? 'on' : 'off'); } catch {}
}));
const themeWatch = new MutationObserver(() => { const t = root.dataset.theme; if (t && !chosen) setPower(t !== 'dark'); });
themeWatch.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
label();

/* ---------- Branches light up as the wire's head passes ---------- */
{
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('lit'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -36% 0px' });
  $$('.node,.branch').forEach(n => io.observe(n));
}

/* ---------- Hero wires, current and crows ---------- */
{
  const hero = $('.hero'), svg = $('.lines'), w1 = $('.w1'), w2 = $('.w2');
  const pulses = $$('.pulse'), crows = $$('.crow'), spots = [.3, .37, .66];
  let runs = [], places = [];
  const lay = () => {
    const h = hero.getBoundingClientRect(), p = $('.polebox').getBoundingClientRect(), b = $('.board').getBoundingClientRect();
    if (!p.width) return;
    const k = p.width / 120, ax = p.left - h.left, ay = p.top - h.top;
    svg.setAttribute('viewBox', `0 0 ${h.width} ${h.height}`);
    const S = [ax + 100 * k, ay + 16 * k], E = [b.left - h.left + 2, b.top - h.top + b.height * .3];
    const drop = Math.min(110, (E[0] - S[0]) * .16);
    w1.setAttribute('d', `M${S}Q${(S[0] + E[0]) / 2} ${(S[1] + E[1]) / 2 + drop} ${E}`);
    w2.setAttribute('d', `M${ax + 60 * k} ${ay + 16 * k}Q${ax - 40} ${ay + 40} ${-60} ${ay - 20}`);
    const len = w1.getTotalLength(), at = t => w1.getPointAtLength(len * t);
    places = spots.map(at);
    crows.forEach((c, i) => c.style.transform = `translate(${places[i].x}px,${places[i].y}px) scaleX(${i === 1 ? -1 : 1})`);
    runs.forEach(a => a.cancel()); runs = [];
    if (calm.matches) { pulses.forEach(q => q.style.visibility = 'hidden'); return; }
    // The current is precomputed into transforms, so the compositor can run it alone.
    const frames = Array.from({ length: 25 }, (_, i) => { const q = at(1 - i / 24); return { transform: `translate(${q.x}px,${q.y}px)` }; });
    runs = pulses.map((q, i) => q.animate(frames, { duration: 2600, iterations: Infinity, delay: i * -1300 }));
  };
  const ro = new ResizeObserver(lay); ro.observe(hero);
  document.fonts?.ready.then(lay);
  seen(hero, v => runs.forEach(a => v ? a.play() : a.pause()));
  onPower.push(() => {
    // Birds on the wire take off. Birds already in the air fly on: the switch changes the light, not their way.
    if (calm.matches || scrollY > innerHeight || crows.some(c => c.classList.contains('up'))) return;
    crows.forEach((c, i) => {
      const p = places[i]; if (!p) return;
      const s = i === 1 ? -1 : 1, here = `translate(${p.x}px,${p.y}px) scaleX(${s})`;
      const away = `translate(${p.x + 160 + i * 90}px,${p.y - 330 - i * 60}px) scaleX(1)`;
      c.classList.add('up');
      const a = c.animate([{ transform: here }, { transform: `translate(${p.x + 40 + i * 20}px,${p.y - 90}px) scaleX(1)`, offset: .3 }, { transform: away, offset: .62 }, { transform: `translate(${p.x - 60}px,${p.y - 120}px) scaleX(1)`, offset: .85 }, { transform: here }],
        { duration: 3600 + i * 500, delay: i * 90, easing: 'ease-in-out' });
      a.onfinish = () => c.classList.remove('up');
    });
  });
}

/* ---------- Phones: keep each app's engineering notes one tap away ---------- */
if (matchMedia('(max-width: 860px)').matches) $$('.more').forEach(d => d.open = false);

/* ---------- Work index: open a project row when its link is used ---------- */
{
  const open = () => {
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') { el.open = true; }
  };
  addEventListener('hashchange', open); open();
  $$('a[href^="#p-"]').forEach(a => a.addEventListener('click', () => { const el = $(a.getAttribute('href')); if (el?.tagName === 'DETAILS') el.open = true; }));
}

/* ---------- CloudHR: one workday, two companies, one database ---------- */
{
  // Minutes after midnight. Breaks are unpaid; offline time is still on duty.
  const T0 = 510, T1 = 1110, OFF = [655, 677];
  const ROADS = { 1: [[95, 218], [200, 218], [200, 112], [285, 112]], 2: [[425, 218], [500, 218], [500, 112], [545, 112]] };
  const FOLK = [
    { n: 'Shirin', co: 1, in: 544, out: 1066, brk: [790, 830], rate: 240, at: [22, 4], trip: [[630, 0], [700, 1], [900, 1], [950, 0]] },
    { n: 'Dipu', co: 1, in: 540, out: 1060, brk: [780, 810], rate: 240, at: [-25, 16] },
    { n: 'Mita', co: 1, in: 560, out: 1040, brk: [800, 830], rate: 300, at: [-14, -24], trip: [[850, 0], [905, 1], [965, 1], [1015, 0]] },
    { n: 'Anis', co: 2, in: 530, out: 1040, brk: [780, 810], rate: 300, at: [-22, 6] },
    { n: 'Kona', co: 2, in: 575, out: 1060, brk: [790, 820], rate: 300, at: [20, -4], trip: [[660, 0], [715, 1], [930, 1], [985, 0]] },
  ];
  const S = FOLK[0], town = $('#town'), map = $('.map', town), folk = $('.folk', town), range = $('#hrr'), lit = $('.lit24'), play = $('#hrplay'), lift = $('#lift');
  const hm = m => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`, clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  const within = (t, a, b) => Math.max(0, Math.min(t, b) - a), set = (el, v) => { if (el.textContent !== v) el.textContent = v; };
  FOLK.forEach(p => {
    p.dot = document.createElement('i'); p.dot.className = 'pp c' + p.co; p.dot.textContent = p.n[0]; folk.append(p.dot);
    p.tile = document.createElement('li'); p.tile.innerHTML = `<b>${p.n}</b><span></span><strong></strong><i><u></u></i>`; $(p.co === 1 ? '#mine' : '#theirs').append(p.tile);
    [p.h, p.pay, p.fill] = [$('span', p.tile), $('strong', p.tile), $('u', p.tile)];
    const r = ROADS[p.co]; p.seg = [0, 1, 2].map(i => Math.hypot(r[i + 1][0] - r[i][0], r[i + 1][1] - r[i][1])); p.len = p.seg[0] + p.seg[1] + p.seg[2];
  });
  const place = (p, t) => {
    let f = 0; (p.trip || []).forEach(([a, x], i, l) => { const nx = l[i + 1]; if (nx && t >= a) f = x + (nx[1] - x) * Math.min(1, (t - a) / (nx[0] - a)); });
    const r = ROADS[p.co]; let d = f * p.len, i = 0; while (i < 2 && d > p.seg[i]) d -= p.seg[i++];
    const k = d / p.seg[i], [x, y] = r[i], [u, v] = r[i + 1], o = Math.max(1 - f * 6, 0); // beside each other at the office, on the road outside it
    return [x + (u - x) * k + p.at[0] * o, y + (v - y) * k + p.at[1] * o];
  };
  const pct = m => ((m - T0) / (T1 - T0) * 100).toFixed(2) + '%';
  const bars = [[S.in, S.out, 'on'], [...OFF, 'gap'], [...S.brk, 'brk']].map(([a, b, c]) => `<i class="${c}" style="left:${pct(a)};width:${((b - a) / (T1 - T0) * 100).toFixed(2)}%"></i>`).join('');
  $$('.segs').forEach(s => { s.innerHTML = bars; });
  let scale = 1, t = S.out, raf = 0, open = false, timers = [], due = !calm.matches;
  function show(m, playing) {
    t = m = Math.round(m);
    const write = !playing || m % 4 === 0 || m === S.out; // while it plays, the figures tick every four minutes
    FOLK.forEach(p => {
      const duty = m >= p.in && m < p.out, gone = p === S && m >= OFF[0] && m < OFF[1], rest = m >= p.brk[0] && m < p.brk[1];
      const state = !duty ? 'off' : gone ? 'gone' : rest ? 'rest' : 'on';
      if (p.dot.dataset.s !== state) p.dot.dataset.s = state;
      const [x, y] = place(p, gone ? OFF[0] : m); p.dot.style.transform = `translate(${(x * scale).toFixed(1)}px,${(y * scale).toFixed(1)}px)`;
      if (!write) return;
      const work = within(m, p.in, p.out) - within(m, ...p.brk);
      set(p.h, hm(work)); set(p.pay, '৳' + Math.round(work * p.rate / 60).toLocaleString('en-US')); p.fill.style.transform = `scaleX(${(work / 490).toFixed(3)})`;
    });
    town.classList.toggle('busy', m >= 530 && m < 1066);
    const off = within(m, ...OFF), brk = within(m, ...S.brk), work = within(m, S.in, S.out) - brk;
    set($('#hrt'), clock(m)); set($('#s1'), hm(work - off)); set($('#s2'), hm(off)); set($('#s3'), hm(brk));
    set($('#hrs'), m < S.in ? 'Shirin is not at work yet, so no location is collected.' : m >= S.out ? 'Shirin has clocked out, and location stops with the shift.'
      : m >= OFF[0] && m < OFF[1] ? 'Shirin\'s phone lost its signal. The map keeps the last known place.' : m >= S.brk[0] && m < S.brk[1] ? 'Shirin is on a break. The paid hours wait.'
      : m < 630 ? 'Shirin has clocked in at the office.' : m < 700 ? 'Shirin is on the road to a client.' : m < 900 ? 'Shirin is with the client.' : m < 950 ? 'Shirin is on the way back.' : 'Shirin is back at the office.');
    if (+range.value !== m) range.value = m;
    range.setAttribute('aria-valuetext', clock(m));
    lit.style.clipPath = `inset(0 ${(100 - (m - T0) / (T1 - T0) * 100).toFixed(2)}% 0 0)`;
  }
  const shutter = v => {
    open = v; town.classList.toggle('open', v); $('#theirs').setAttribute('aria-hidden', String(!v));
    set(lift, v ? 'Bring it down' : 'Lift the shutter');
    set($('#rsay'), v ? 'A leak. Kingfisher Tea can now see where Paper Boats\' people are, and what they earn.' : 'Both companies fill one database, and Kingfisher Tea sees only its own people.');
  };
  const quiet = () => { timers.forEach(clearTimeout); timers = []; due = false; };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; set(play, 'Play the day'); };
  // The first showing ends by lifting the shutter for a moment, so the whole story plays by itself.
  const go = tour => {
    quiet();
    if (calm.matches) return show([S.in, OFF[0], OFF[1], 700, S.brk[0], S.brk[1], 950, S.out].find(x => x > t) ?? T0);
    due = !!tour; let at = t >= S.out ? T0 : t, last = 0; set(play, 'Pause');
    const step = now => {
      at += last ? Math.min(50, now - last) * .046 : 0; last = now; const m = Math.min(at, S.out); if (Math.round(m) !== t) show(m, true);
      if (at < S.out) { raf = requestAnimationFrame(step); return; }
      stop(); due = false; if (tour && !open) timers = [setTimeout(() => shutter(true), 900), setTimeout(() => shutter(false), 5400)];
    };
    raf = requestAnimationFrame(step);
  };
  play.addEventListener('click', () => { if (raf) { stop(); quiet(); } else go(); });
  if (calm.matches) play.textContent = 'Next event';
  range.addEventListener('input', () => { if (raf) stop(); quiet(); show(+range.value); });
  $$('#day [data-t]').forEach(b => b.addEventListener('click', () => { if (raf) stop(); quiet(); show(+b.dataset.t); }));
  lift.addEventListener('click', () => { quiet(); shutter(!open); });
  new ResizeObserver(() => { scale = map.clientWidth / 600; show(t); }).observe(map);
  scale = map.clientWidth / 600; show(t); shutter(false);
  // Scrolled away in the middle, the first showing goes on when the scene is back in view.
  seen(town, v => { town.classList.toggle('seen', v); if (v && due && !raf) go(true); else if (!v && raf) stop(); }, { threshold: .6 });
}

/* ---------- The import queue ---------- */
{
  const ROWS = 50, JOBS = 12, TRIES = 3, WORK = 2300;
  const floor = $('#floor'), layer = $('.chips', floor), queueEl = $('.queue', floor), wEls = $$('.worker', floor);
  const say = t => { $('#say').textContent = t; };
  const begin = t => { start(); say(live() ? t : `Load shedding. All ${JOBS} jobs are safe in the queue. Restore the power to start.`); };
  let jobs, queue, ok, errs, done, over, epoch = 0, visible = false, badNext = 0, geo;
  const workers = wEls.map(el => ({ el, on: true, job: null, bar: null, pg: $('.pg i', el), ws: $('.ws', el) }));

  const measure = () => {
    const f = floor.getBoundingClientRect(), mid = el => { const r = el.getBoundingClientRect(); return [r.left - f.left + r.width / 2, r.top - f.top + r.height / 2]; };
    const q = queueEl.getBoundingClientRect(), c = parseFloat(getComputedStyle(floor).getPropertyValue('--c'));
    const cols = Math.max(6, Math.min(12, Math.floor((q.width - 24) / (c + 8))));
    geo = { slot: i => [14 + c / 2 + (i % cols) * (c + 8), 44 + c / 2 + Math.floor(i / cols) * (c + 6)],
      bay: workers.map(w => mid($('.bay', w.el))), b1: mid($('.b1', floor))[1], b2: mid($('.b2', floor))[1], ok: mid($('.tb.ok', floor)), er: mid($('.tb.er', floor)), out: f.width / 2 };
  };
  const tr = ([x, y]) => `translate(${x}px,${y}px)`;
  function move(el, pts, ms, ease = 'cubic-bezier(.45,0,.3,1)') {
    const to = tr(pts[pts.length - 1]);
    el.style.transform = to;
    if (calm.matches) return Promise.resolve();
    let L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const T = L[L.length - 1] || 1;
    return el.animate(pts.map((p, i) => ({ transform: tr(p), offset: L[i] / T })), { duration: ms, easing: ease }).finished.catch(() => {});
  }
  const paint = () => {
    const n = queue.length;
    floor.classList.toggle('dead', !live());
    $('#qn').textContent = over ? (over === 'done' ? 'Empty' : 'Stopped') : `${n} job${n === 1 ? '' : 's'} waiting`;
    $('#ok').textContent = ok; $('#er').textContent = errs.length;
    $('#erm').textContent = errs.length ? `row ${errs[errs.length - 1]}: name is required` : 'nothing yet';
    workers.forEach(w => { w.el.setAttribute('aria-pressed', String(w.on)); w.ws.textContent = !live() ? 'No power' : !w.on ? 'Unplugged. Tap to restore' : w.job ? `Job ${w.job.id}, try ${w.job.tries} of ${TRIES}` : 'Idle'; });
  };
  const line = () => queue.forEach((j, i) => { if (j.slot !== i) { j.slot = i; move(j.el, [j.at, geo.slot(i)], 380); j.at = geo.slot(i); } });

  function start() {
    epoch++; layer.textContent = ''; ok = 0; errs = []; done = 0; over = null;
    workers.forEach(w => { w.bar?.cancel(); w.job = null; });
    jobs = Array.from({ length: JOBS }, (_, i) => {
      const el = document.createElement('div'); el.className = 'chip'; el.textContent = i + 1;
      const j = { id: i + 1, el, tries: 0, bad: 0, slot: i, at: geo.slot(i) };
      el.style.transform = tr(j.at); layer.append(el); return j;
    });
    queue = jobs.slice();
    paint(); tick();
  }
  function tick() {
    if (!visible || over || !live()) return;
    for (const w of workers) if (w.on && !w.job && queue.length) run(w, queue.shift());
    line(); paint();
  }
  async function run(w, j) {
    const my = epoch, n = ++j.tries, k = workers.indexOf(w), bay = geo.bay[k];
    w.job = j; j.slot = -1;
    if (badNext && !j.bad) { j.bad = (j.id - 1) * ROWS + 7 + badNext * 11 % 40; badNext = 0; j.el.classList.add('bad'); }
    const from = j.at; j.at = bay;
    await move(j.el, [from, [geo.out, geo.slot(12)[1]], [geo.out, geo.b1], [bay[0], geo.b1], bay], 620);
    if (my !== epoch || w.job !== j || j.tries !== n) return;
    w.bar = w.pg.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: WORK * (.8 + ((j.id * 7) % 5) / 10), fill: 'forwards' });
    try { await w.bar.finished; } catch { return; }
    if (my !== epoch || w.job !== j) return;
    w.bar.cancel(); w.job = null; done++;
    const b2 = [bay[0], geo.b2];
    if (j.bad) {
      errs.push(j.bad);
      const d = document.createElement('i'); d.className = 'dot'; layer.append(d);
      move(d, [bay, b2, [geo.er[0], geo.b2], geo.er], 560).then(() => d.remove());
      say(`Row ${j.bad} has no name. It is kept for the corrected file and the other 49 rows are saved.`);
    }
    ok += ROWS - (j.bad ? 1 : 0);
    move(j.el, [bay, b2, [geo.ok[0], geo.b2], geo.ok], 560).then(() => j.el.remove());
    if (done === JOBS) {
      over = 'done'; say(errs.length ? `Import finished: ${ok} rows saved, ${errs.length} in the error file, none lost.` : `Import finished: all ${ok} rows saved.`);
      setTimeout(() => { if (my === epoch) again(); }, 6500);
    }
    tick(); paint();
  }
  const again = () => { if (visible) begin('A new file came in. The import is running.'); else over = 'stale'; };
  // Work in hand is never lost: it goes back to the front of the line.
  function release(w) {
    const j = w.job; if (!j) return null;
    w.job = null; w.bar?.cancel();
    if (j.tries >= TRIES) return j;
    j.el.classList.add('re'); queue.unshift(j); queue.forEach((x, i) => { if (x !== j) x.slot = -2; }); j.slot = 0;
    const cur = new DOMMatrix(getComputedStyle(j.el).transform); j.el.getAnimations().forEach(a => a.cancel());
    const here = [cur.m41, cur.m42]; j.at = geo.slot(0);
    move(j.el, here[1] < geo.b1 ? [here, geo.slot(0)] : [here, [here[0], geo.b1], [geo.out, geo.b1], [geo.out, geo.slot(12)[1]], geo.slot(0)], 620);
    return null;
  }
  workers.forEach((w, i) => w.el.addEventListener('click', () => {
    if (!live()) return say('Load shedding: restore the main switch first. The queue is safe.');
    w.on = !w.on;
    if (!w.on) {
      const j = w.job, dead = release(w);
      if (dead) {
        over = 'failed'; epoch++; workers.forEach(x => { x.bar?.cancel(); x.job = null; });
        say(`Job ${dead.id} died on its third try, so the import stops and says so instead of failing quietly.`);
      } else if (!workers.some(x => x.on)) say(`Nobody is working, and nothing is lost: ${queue.length} jobs wait in the queue.`);
      else say(j ? `Worker ${i + 1} died holding job ${j.id}. The job is back at the front of the queue.` : `Worker ${i + 1} is unplugged. The others carry on.`);
    } else say(`Worker ${i + 1} is back.`);
    tick(); paint();
  }));
  $('#badrow').addEventListener('click', () => {
    if (over) again();
    badNext = (badNext || errs.length) + 1; say(live() ? 'A row with no name is hidden in the next job.' : 'A row with no name waits in the next job. Restore the power to see what happens to it.'); });
  $('#restart').addEventListener('click', () => { workers.forEach(w => w.on = true); badNext = 0; begin('The import is running.'); });
  onPower.push(on => {
    if (!jobs) return;
    if (live() !== floor.classList.contains('dead')) return; // the queue never stopped, only the light changed
    if (!on) { workers.forEach(w => { const d = release(w); if (d) { d.tries--; queue.unshift(d); } }); queue.sort((a, b) => a.id - b.id); if (!over) say(`Load shedding. All ${queue.length} unfinished jobs are safe in the queue.`); }
    else if (!over) say('Power is back. The queue picks up where it stopped.');
    line(); paint(); setTimeout(tick, 500);
  });
  measure(); begin('The import is running.');
  const ro = new ResizeObserver(() => { measure(); queue.forEach((j, i) => { j.at = geo.slot(i); j.slot = i; j.el.style.transform = tr(j.at); }); workers.forEach((w, i) => { if (w.job) { w.job.at = geo.bay[i]; w.job.el.style.transform = tr(geo.bay[i]); } }); });
  ro.observe(floor);
  seen(floor, v => { visible = v; if (v) { if (over === 'stale') again(); else tick(); } }, { rootMargin: '80px' });
}

/* ---------- BIFPCL services: one sign in, six routes ---------- */
{
  // Invented people and simplified routes. In this scene the requests travel side by side, a long stay
  // adds one approval, and a complaint closes when the person who made it says so.
  const ICON = { pass: 'M4 3h16v18H4zM9 1h6v4H9zM9 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0M7 18q0-4 5-4t5 4z', bed: 'M2 5h3v8h17v7h-3v-3H5v3H2zM7 8h6v4H7zM14 8h8v4h-8z', car: 'M2 17v-5l3-1 3-5h9l3 5 2 1v5h-2a2.500 2.500 0 0 1-5 0H9a2.500 2.500 0 0 1-5 0zM9 8l-2 3h5V8zM14 8v3h4l-2-3z', seat: 'M4 3h16v15h-2v3h-3v-3H9v3H6v-3H4zM6 6v6h5V6zM13 6v6h5V6z', fix: 'M21 7a5.500 5.500 0 0 1-7 6l-7 8-4-4 8-7a5.500 5.500 0 0 1 6-7l-3 4 1 2 2 1z', box: 'M2 7l10-5 10 5v11l-10 5-10-5zM11 12v8l2 0v-8l6-3-1-2-6 3-6-3-1 2z' };
  const L = [['Pass', 'pass', '#c41523', ['Manager', 'Security'], .8], ['Room', 'bed', '#1d62a8', ['Guest house', 'One more yes'], .95], ['Car', 'car', '#0c6b45', ['Manager', 'Driver'], .7], ['Seat', 'seat', '#a8480b', ['Seat picked'], .6], ['Repair', 'fix', '#6d42a8', ['Assigned', 'Fixed', 'Confirmed'], .8], ['Box', 'box', '#0b6c74', ['Office', 'Security'], .8]];
  const ROOM = 1, FIX = 4, BOX = 5;
  const box = $('#sv'), room = $('.sv-room', box), rows = $('.sv-rows', box), range = $('#svstay'), A = $('#sva'), Z = $('#svb'), play = $('#svplay');
  // Where a request is: -1 not sent, 0.. at that stop, the number of stops when it is ready.
  const NEW = days => ({ ph: 'home', days, p: L.map(() => -1), day: 1, car: 0, man: 0, fan: 0, pack: 0 });
  let S = NEW(5), auto = false, visible = false, due = !calm.matches, timer = 0, job = null, at = -1;
  const el = L.map(([name, ic, c, stops, t]) => {
    const li = document.createElement('li'); li.style.cssText = `--c:${c};--t:${t}s`;
    li.innerHTML = `<i class="sv-ln"></i>${stops.map(s => `<span class="sv-s">${s}</span>`).join('')}<i class="sv-tr"></i><b class="sv-t"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${ICON[ic]}"/></svg>${name}</b>`;
    rows.append(li); return { li, s: [...li.querySelectorAll('.sv-s')], tr: $('.sv-tr', li) };
  });
  const text = (e, v) => { if (e.textContent !== v) e.textContent = v; }, say = t => text($('#svsay'), t);
  const count = i => i === ROOM && S.days <= 7 ? 1 : L[i][3].length, ready = i => S.p[i] >= count(i), flag = (e, k, v) => v ? e.dataset[k] = 1 : delete e.dataset[k];
  const out = i => i < FIX ? S.ph !== 'home' : i === FIX ? S.p[FIX] >= 0 || S.ph === 'broken' : S.p[BOX] >= 0 || S.ph === 'leaving';
  let a0 = 0, a1 = 0;

  function draw() {
    el.forEach(({ li, s, tr }, i) => {
      const n = count(i), p = S.p[i], x = j => a0 + (a1 - a0) * (j + .5) / n, done = ready(i);
      if (done && !li.dataset.done && S.ph !== 'home') { li.classList.remove('hit'); void li.offsetWidth; li.classList.add('hit'); }
      flag(li, 'on', out(i) || S.ph === 'home' && i < FIX); flag(li, 'done', done); flag(li, 'run', out(i) && !done);
      s.forEach((e, j) => { const off = j >= n; e.classList.toggle('gone', off); e.classList.toggle('x', i === ROOM && j === 1 && !off); off ? e.setAttribute('aria-hidden', 'true') : e.removeAttribute('aria-hidden'); e.style.transform = `translateX(${(off ? a1 - 12 : x(j)).toFixed(1)}px)`; e.dataset.s = p > j ? 'ok' : p === j ? 'now' : ''; });
      tr.style.transform = `translateX(${(p < 0 ? a0 : done ? a1 + 18 : x(p)).toFixed(1)}px)`;
    });
    Object.assign(box.dataset, { car: S.car, man: S.man, fan: S.fan, box: S.pack });
    text($('#svd'), `Day ${S.day}`); text($('#svn'), `${S.days} days`); range.value = S.days; range.setAttribute('aria-valuetext', `${S.days} days, the room needs ${S.days > 7 ? 'one more approval' : 'the guest house only'}`);
    const [t, on] = { home: ['Send all four', 1], sent: ['On the way', 0], stay: ['The fan breaks', 1], broken: ['On the way', 0], ask: ['It works now', 1], last: ['Pack a box', 1], leaving: ['On the way', 0], done: ['Start again', 1] }[S.ph];
    text(A, t); A.setAttribute('aria-disabled', String(!on)); Z.classList.toggle('off', S.ph !== 'ask');
    text(play, calm.matches ? 'Next step' : auto ? 'Stop' : 'Play it for me');
  }
  const set = (s, t) => { S = { ...S, ...s }; draw(); if (t) say(t); };
  const put = (i, v) => S.p.map((p, j) => j === i ? v : p);

  const stay = (d, t) => set(NEW(d), t || (d > 7 ? `${d} days. Over 7 days the room needs one more yes, so a stop appears on its route.` : `${d} days. The guest house can say yes to this by itself.`));
  const send = () => set({ ph: 'sent' }, 'Four requests leave together. Nobody has to know who to ask next.');
  // One move for every request that is under way.
  function tick() {
    if (S.ph === 'sent') {
      const p = S.p.map((v, i) => i < FIX && v < count(i) ? v + 1 : v); set({ p });
      if ([0, 1, 2, 3].every(ready)) return set({ ph: 'stay', car: 1, man: 1, fan: 1 }, `Pass, room, car and seat are ready${S.days > 7 ? ', the extra yes included' : ''}. No request had to wait for another.`);
      if (ready(3)) say(p[ROOM] === 1 && S.days > 7 ? 'The bus seat is booked already. The room is on its way to the extra yes.' : 'The bus seat is booked already. The others are still with their own people.');
    } else if (S.ph === 'broken') {
      const v = S.p[FIX] + 1; set({ p: put(FIX, v) }, v ? '' : 'The repair goes to the right team, and somebody is given the job.');
      if (v === 1) set({ ph: 'ask' }, 'The job is marked as fixed, but the complaint stays open. Only Rumana can say that the fan really turns.');
    } else if (S.ph === 'leaving') {
      const v = S.p[BOX] + 1; set({ p: put(BOX, v) });
      if (ready(BOX)) set({ ph: 'done', man: 2, car: 2, fan: 0 }, 'The box may leave, and so does the guest. Six requests, one sign in. Now set the stay yourself.');
    }
  }
  const snap = () => set({ ph: 'broken', day: Math.min(3, S.days), fan: 0 }, `Day ${Math.min(3, S.days)}. The ceiling fan stops. The complaint starts from the same place as everything else.`);
  const nope = () => set({ ph: 'broken', p: put(FIX, -1) }, 'Still not turning. The complaint goes back and is given out again.');
  const good = () => set({ ph: 'last', p: put(FIX, 3), fan: 1 }, 'Now it turns. Rumana confirms, and only then does the complaint close.');
  const pack = () => set({ ph: 'leaving', day: S.days, pack: 1 }, 'The last day. The guest takes a box along, and the box needs a pass of its own.');

  const SHOW = [
    [() => stay(5, 'A stay of 5 days. The coloured lines show who has to say yes to what.'), 3400], [() => stay(6, ' '), 260], [() => stay(7, ' '), 260], [() => stay(8), 700], [() => stay(9, 0), 300], [() => stay(10), 3600],
    [send, 1500], [tick, 1500], [tick, 2100], [tick, 3900], [snap, 2600], [tick, 2000], [tick, 3900], [nope, 2300], [tick, 1700], [tick, 2200], [good, 3600], [pack, 2300], [tick, 1300], [tick, 1300], [tick, 0],
  ];
  // One clock for the show and for a visitor's own run; it waits while the scene is off the screen.
  const later = (f, ms) => { clearTimeout(timer); job = f; timer = setTimeout(() => { if (visible) { job = null; f(); } }, ms); };
  const drop = () => { clearTimeout(timer); job = null; };
  function step() {
    at = (at + 1) % SHOW.length; const [f, ms] = SHOW[at]; f();
    if (!auto) return; if (ms) later(step, ms); else { auto = false; draw(); }
  }
  const moving = () => ['sent', 'broken', 'leaving'].includes(S.ph), roll = () => { if (moving()) later(() => { tick(); roll(); }, 1150); };
  const mine = f => () => { due = false; auto = false; at = -1; drop(); f(); draw(); roll(); }; // a press takes over from the show
  play.addEventListener('click', () => { due = false; drop(); if (calm.matches) step(); else if (auto) { auto = false; draw(); roll(); } else { auto = true; at = -1; step(); } });
  A.addEventListener('click', mine(() => ({ home: send, stay: snap, ask: good, last: pack, done: () => stay(S.days, 'A new guest. Set the length of the stay, then send the requests.') })[S.ph]?.()));
  Z.addEventListener('click', mine(() => S.ph === 'ask' && nope()));
  range.addEventListener('input', mine(() => stay(+range.value)));

  const still = f => { box.classList.add('still'); f(); void box.offsetWidth; if (!calm.matches) box.classList.remove('still'); };
  const measure = () => still(() => { const li = el[0].li, w = li.clientWidth, cs = getComputedStyle(li), px = v => parseFloat(cs.getPropertyValue(v)); a0 = px('--hub') + 4; a1 = w - px('--tile') - 4; box.style.setProperty('--k', room.clientWidth / 600); draw(); });
  measure(); say('Move the stay past 7 days and watch the room’s route, or send the requests.');
  let w0 = room.clientWidth; new ResizeObserver(() => { if (room.clientWidth !== w0) { w0 = room.clientWidth; measure(); } }).observe(room);
  seen(box, v => { visible = v; box.classList.toggle('idle', !v); if (!v) return; if (due) { due = false; auto = true; at = -1; step(); } else if (job) later(job, 500); }, { threshold: .55 });
}

/* ---------- Gatepass: does the gate open today? ---------- */
{
  // Four invented desks and an invented 90 days. In this scene a refusal starts the round again, the last desk
  // sets the date, a pass runs out by itself, and a blocked one stops at once.
  const DESK = [['Contract', 'the contract number is wrong'], ['Health', 'the medical paper is missing'], ['Safety', 'the safety training is not done'], ['Final', 'one paper is out of date']], RUN = 90, WARN = 15;
  const box = $('#gp'), card = $('#gpcard'), desks = $('.gp-desks', box), lamp = $('.gp-lamp', box), boom = $('.gp-boom', box), man = $('.gp-man', box), road = $('.gp-road', box), cal = $('.gp-cal', box), range = $('#gpday'), A = $('#gpa'), Z = $('#gpb'), play = $('#gpplay');
  const NEW = () => ({ n: 0, no: -1, day: 1, end: RUN, off: false });
  let S = NEW(), k = 1, auto = false, still = true, visible = false, due = !calm.matches, timer = 0, job = null, at = -1, an = null, walks = 0;
  const li = DESK.map(([w]) => { const e = document.createElement('li'); e.innerHTML = `${w}<i></i>`; desks.append(e); return e; });
  const text = (s, v) => { const e = typeof s === 'string' ? $(s) : s; if (e.textContent !== v) e.textContent = v; }, say = t => text('#gpsay', t);
  const given = () => S.n === DESK.length, left = () => S.end - S.day, live = () => given() && !S.off && left() >= 0;
  const days = n => `${n} day${n === 1 ? '' : 's'}`;

  function draw() {
    const g = given(), l = left(), [st, note, col] = !g ? (S.no >= 0 ? [`Sent back by ${DESK[S.no][0]}`, '', '#c41523'] : [`Waiting at ${DESK[S.n][0]}`, `${S.n} of ${DESK.length}`, '#8a9995'])
      : S.off ? ['Blocked', '', '#c41523'] : l < 0 ? ['Expired', `ended on day ${S.end}`, '#c41523'] : l <= WARN ? ['About to expire', `${days(l)} left`, '#e08a00'] : ['Valid', `${days(l)} left`, '#0c8a55'];
    li.forEach((e, i) => { const s = i === S.no ? 'no' : i < S.n ? 'ok' : i === S.n && S.no < 0 ? 'now' : ''; if (e.dataset.s !== s) { e.dataset.s = s; e.classList.toggle('hit', !still && (s === 'ok' || s === 'no')); } text(e.lastChild, s === 'no' ? 'no' : s === 'ok' ? 'yes' : s === 'now' ? 'looking' : 'later'); });
    text('#gpst', st); text('#gpleft', note); card.style.setProperty('--pc', col); card.dataset.q = g ? 1 : 0;
    range.value = S.day; range.disabled = !g; cal.classList.toggle('off', !g); text('#gpd', `Day ${S.day}`); range.setAttribute('aria-valuetext', `Day ${S.day}, ${st}`);
    const p = d => (d / 200 * 100).toFixed(1) + '%'; cal.style.setProperty('--bar', `linear-gradient(90deg,#35d07f ${p(S.end - WARN)},#f5c62c ${p(S.end - WARN)} ${p(S.end)},#ff6a5c ${p(S.end)})`);
    text(A, !g ? (S.no >= 0 ? 'Fix and resend' : 'Approve') : S.end > RUN && l < 0 ? 'Start again' : 'Renew'); text(Z, !g ? 'Send back' : S.off ? 'Restore' : 'Block the pass');
    A.setAttribute('aria-disabled', String(g && S.off)); Z.setAttribute('aria-disabled', String(!g && S.no >= 0));
    text(play, calm.matches ? 'Next step' : auto ? 'Stop' : 'Play it for me');
  }
  const set = (s, t) => { S = { ...S, ...s }; draw(); if (t) say(t); };

  // The walk to the gate. The answer is worked out once, at the scan, from the pass as it is then.
  const at2 = x => `translate(${(x * k).toFixed(1)}px,${(112 * k).toFixed(1)}px)`, HOME = 44, STOP = 326, IN = 640;
  const move = (a, b, ms) => { an?.cancel(); man.style.transform = at2(b); if (still) return Promise.resolve(); an = man.animate([{ transform: at2(a) }, { transform: at2(b) }], { duration: ms, easing: 'ease-in-out' }); return an.finished.catch(() => 0); };
  const settle = () => { walks++; an?.cancel(); lamp.className = 'gp-lamp'; boom.classList.remove('up'); man.style.transform = at2(HOME); };
  const why = () => !given() ? (S.no >= 0 ? `The gate stays shut. ${DESK[S.no][0]} sent the pass back, and nobody has corrected it yet.` : `The gate stays shut. ${DESK[S.n][0]} has not approved the pass, so there is no code to scan.`)
    : S.off ? 'The gate stays shut. The pass is blocked, whatever its date says.' : left() < 0 ? `The gate stays shut. The pass ended on day ${S.end}, and today is day ${S.day}.` : `The guard scans the code, and the gate opens. ${left() ? `The pass is good for ${days(left())} more.` : 'This is its last day.'}`;
  async function knock(t) {
    settle(); const me = walks; await move(HOME, STOP, 900); if (me !== walks) return;
    const ok = live(); lamp.classList.add(ok ? 'ok' : 'no'); say(t || why());
    if (still) return;
    if (!ok) { man.animate([0, -7, 5, -4, 0].map(d => ({ transform: at2(STOP + d) })), 420); setTimeout(() => { if (me === walks) move(STOP, HOME, 1100).then(() => me === walks && (lamp.className = 'gp-lamp')); }, 1300); return; }
    boom.classList.add('up'); await new Promise(r => setTimeout(r, 480)); if (me !== walks) return;
    await move(STOP, IN, 1200); if (me === walks) { boom.classList.remove('up'); lamp.className = 'gp-lamp'; man.style.transform = at2(HOME); man.animate([{ opacity: 0 }, { opacity: 1 }], 400); }
  }

  const yes = () => { const i = S.n; set({ n: i + 1 }, i + 1 < DESK.length ? `${DESK[i][0]} approves. The pass moves on to the next desk.` : `The last desk approves and sets the date. Only now does the pass get its code, good for ${RUN} days.`); };
  const no = () => { settle(); set({ no: S.n }, `${DESK[S.n][0]} sends it back: ${DESK[S.n][1]}. The agency has to correct it.`); };
  const fix = () => set({ n: 0, no: -1 }, 'The agency corrects it and sends it again. The approvals so far do not count: it starts at the first desk.');
  const renew = () => { li.forEach((e, i) => { if (still) return; e.classList.remove('hit'); setTimeout(() => e.classList.add('hit'), 60 + i * 130); }); settle(); set({ end: S.end + RUN }, `The agency asks for more time, the renewal goes past the desks, and the pass now runs to day ${S.end + RUN}.`); };
  const block = () => { settle(); set({ off: true }, 'An administrator blocks the pass. It stops working at once, with days still on it.'); };
  const free = () => { settle(); set({ off: false }, 'The administrator restores the pass, and its old date counts again.'); };
  const date = (d, t) => { settle(); set({ day: d }, t); };

  const SHOW = [
    [() => { settle(); S = NEW(); set({}, 'An agency asks for a pass for Habib. No desk has looked at it yet.'); }, 2600], [() => knock('Habib tries anyway. There is no code to scan, so the gate stays shut.'), 3900],
    [yes, 1700], [no, 3300], [fix, 3500], [yes, 1300], [yes, 1300], [yes, 1300], [yes, 3300], [() => knock(), 4200],
    [() => date(75, 'Day 75. With 15 days left, the system warns that the pass is about to expire.'), 3200], [() => date(91, 'Nobody renews it. On day 91 it expires by itself.'), 2200], [() => knock(), 3800],
    [renew, 3400], [() => knock('Same worker, same pass, and the gate opens again.'), 4000], [block, 2200], [() => knock(), 3800], [() => { free(); say('The matter is cleared up, and an administrator restores the pass. Now try it yourself.'); }, 0],
  ];
  // One clock for the show; it waits while the scene is off the screen.
  const later = (f, ms) => { clearTimeout(timer); job = f; timer = setTimeout(() => { if (visible) { job = null; f(); } }, ms); };
  const drop = () => { clearTimeout(timer); job = null; };
  function step() {
    at = (at + 1) % SHOW.length; const [f, ms] = SHOW[at]; f();
    if (!auto) return; if (ms) later(step, ms); else { auto = false; draw(); }
  }
  const mine = f => () => { due = false; auto = false; at = -1; drop(); f(); draw(); }; // a press takes over from the show
  play.addEventListener('click', () => { due = false; drop(); if (calm.matches) step(); else if (auto) { auto = false; draw(); } else { auto = true; at = -1; step(); } });
  $('#gptry').addEventListener('click', mine(() => knock()));
  A.addEventListener('click', mine(() => {
    if (!given()) return settle(), S.no >= 0 ? fix() : yes();
    if (S.off) return say('A blocked pass cannot be renewed. Restore it first.');
    if (S.end > RUN && left() < 0) { settle(); S = NEW(); return say('A new application. The pass is back at the first desk.'); }
    if (left() > WARN) return say(`There are still ${days(left())} on the pass. Move the calendar closer to the end first.`);
    if (S.end > RUN) return say(`This story renews once. Move the calendar past day ${S.end} to see it end.`);
    renew();
  }));
  Z.addEventListener('click', mine(() => { if (!given()) return S.no >= 0 ? say('It is already back with the agency. Correct it and send it again.') : no(); S.off ? free() : block(); }));
  range.addEventListener('input', mine(() => { const d = +range.value; date(d); say(S.off ? `Day ${d}. The pass is still blocked.` : left() < 0 ? `Day ${d}. The pass has expired by itself.` : left() <= WARN ? `Day ${d}. About to expire: time to renew.` : `Day ${d}. The pass is valid.`); }));

  const measure = () => { k = road.clientWidth / 600; road.style.setProperty('--k', k); settle(); };
  // Opens on a working pass, before the first showing.
  S = { n: 4, no: -1, day: 41, end: 2 * RUN, off: false }; measure(); draw(); say('The pass is valid today. Try the gate, or move the calendar.'); still = calm.matches;
  let w0 = road.clientWidth; new ResizeObserver(() => { if (road.clientWidth !== w0) { w0 = road.clientWidth; measure(); } }).observe(road);
  seen(box, v => { visible = v; if (!v) return; if (due) { due = false; auto = true; at = -1; step(); } else if (job) later(job, 500); }, { threshold: .55 });
}

/* ---------- Hospital: one patient, one ID ---------- */
{
  // Rahela, the ID, the results and the medicines are invented. In this scene a patient keeps one ID for every
  // visit, and the notes, the reports, the prescriptions and the pharmacy all hang on it.
  const ID = '20417', ICON = { doc: 'M7 2h3v6a3.500 3.500 0 0 0 7 0V2h3v6a6.500 6.500 0 0 1-5 6.300V16a4 4 0 0 1-8 0v-1.700A2.500 2.500 0 1 1 9 14v2a2 2 0 0 0 4 0v-1.700A6.500 6.500 0 0 1 7 8z', lab: 'M9 2h7v3h-1v5l6 10a1.500 1.500 0 0 1-1.300 2H5.300A1.500 1.500 0 0 1 4 20l6-10V5H9zM10 15h5l-1.700-3h-1.600z', rx: 'M4 2h10l6 6v14H4zM13 4v5h5zM7 12h10v2H7zM7 16h7v2H7z', med: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z', back: 'M12 3a9 9 0 1 1-8.700 6.700l2.900.8A6 6 0 1 0 12 6v3L7 4.500 12 0z' };
  const PAGE = [
    ['doc', 'Doctor', '#24405f', 'tired by noon', '<p>Tired by noon, for two weeks. Blood test ordered.</p><p class="ho-ok">Signed and locked. Later changes are added below it.</p>'],
    ['lab', 'Lab', '#c41523', 'one value low', '<div class="ho-bars"><b>Test A</b><i style="--v:58%"></i><span>fine</span><b>Test B</b><i style="--v:44%"></i><span>fine</span><b>Test C</b><i style="--v:17%"></i><span>low</span></div><p class="ho-ok">Sent to the doctor by itself.</p>'],
    ['rx', 'Prescription', '#1d62a8', 'in Bangla', '<div class="ho-rx" lang="bn"><h5><span>নাম: রাহেলা</span><span>আইডি: ২০৪১৭</span></h5><ol><li>১.<b>শিউলি সিরাপ</b><span>রাতে খাওয়ার পরে</span></li><li>২.<b>কদম বড়ি</b><span>সকালে নাশতার পরে</span></li></ol><p>কাগজ হারালেও আইডি বললেই হবে।</p></div>'],
    ['med', 'Pharmacy', '#0c6b45', 'medicine given', '<p>Received from the doctor, under the same ID.</p><p><span lang="bn">শিউলি সিরাপ</span> <span class="ho-ok">given</span><br><span lang="bn">কদম বড়ি</span> <span class="ho-ok">given</span></p>'],
    ['back', 'Visit 2', '#6d42a8', 'five months later', '<p>Feeling well. Came with no papers, only the ID, and the doctor read the first visit first.</p><p class="ho-ok">Same ID, same chart.</p>'],
  ];
  const box = $('#ho'), hall = $('.ho-hall', box), chart = $('.ho-chart', box), list = $('.ho-pages', box), pt = $('.ho-pt', box), fly = $('.ho-fly', box), form = $('.ho-find', box), field = $('#hoid'), A = $('#hoa'), play = $('#hoplay');
  // ph: where the story is. n: pages in the chart. open: the page being read. at: where Rahela stands (-1 is outside). found: the chart is on the screen.
  const NEW = () => ({ ph: 'new', n: 0, open: -1, at: -1, id: 0, found: 0, bag: 0, visit: 1 });
  let S = NEW(), auto = false, still = true, visible = false, due = !calm.matches, timer = 0, job = null, at = -1, keys = 0, k = 1;
  const li = PAGE.map(([ic, name, c, sum, html], i) => {
    const e = document.createElement('li'); e.style.cssText = `--c:${c};z-index:${i + 1}`;
    e.innerHTML = `<button type="button" aria-expanded="false" aria-controls="hopg${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${ICON[ic]}"/></svg>${name}<span>${sum}</span></button><div class="ho-pg" id="hopg${i}">${html}</div>`;
    list.append(e); return e;
  });
  const rx = $('.ho-rx', box), text = (e, v) => { if (e.textContent !== v) e.textContent = v; }, say = t => text($('#hosay'), t);
  const flag = (e, key, v) => v ? e.dataset[key] = 1 : delete e.dataset[key];
  const NEXT = { new: 'Give an ID', id: 'Look up 20417', talk: 'Order a blood test', lab: 'At the lab', report: 'Write the prescription', rx: 'Send to the pharmacy', away: 'Five months later', back: 'Look up 20417', done: 'Start again' };

  function draw() {
    const rh = li[0].firstChild.offsetHeight, ph = li[0].lastChild.offsetHeight;
    li.forEach((e, i) => {
      const on = S.found && i < S.n, was = e.dataset.in === '1', open = on && S.open === i, y = i * rh + (S.open >= 0 && i > S.open ? ph : 0);
      e.dataset.in = on ? 1 : 0; e.dataset.open = open ? 1 : 0; e.firstChild.setAttribute('aria-expanded', String(open));
      // Pages unfold from the card downwards, and fold back up from the last one.
      e.style.transitionDelay = on && !was ? `${unroll ? i * 170 : 0}ms` : !on && was ? `${(PAGE.length - 1 - i) * 70}ms` : '0ms';
      e.style.transform = on ? `translateY(${y}px)` : `translateY(${Math.max(0, i - 1) * rh}px) rotateX(-86deg)`;
    });
    flag(chart, 'id', S.found || S.ph === 'id'); flag(chart, 'n', S.found && S.n);
    text($('#hoempty'), S.found ? 'No history yet. The chart is empty.' : S.ph === 'id' ? 'A new ID, with nothing behind it yet.' : S.id ? 'Put away. Only the ID opens it.' : 'No chart is open.');
    text($('#hovis'), !S.found ? 'new' : S.visit === 1 ? '1 visit' : '2 visits');
    box.dataset.at = S.at; box.dataset.bag = S.bag; pt.style.transform = `translateX(${((S.at < 0 ? -60 : 40 + S.at * 142) * k).toFixed(1)}px)`;
    text(A, NEXT[S.ph]); A.setAttribute('aria-disabled', String(S.ph === 'lab')); text(play, calm.matches ? 'Next step' : auto ? 'Stop' : 'Play it for me');
  }
  let unroll = false;
  const set = (s, t) => { S = { ...S, ...s }; draw(); if (t) say(t); };
  const paper = (a, b) => { if (!still) fly.animate([{ transform: `translate(${(60 + a * 142) * k}px,0)`, opacity: 0 }, { opacity: 1, offset: .15 }, { transform: `translate(${(60 + (a + b) / 2 * 142) * k}px,${-16 * k}px)`, offset: .5 }, { opacity: 1, offset: .85 }, { transform: `translate(${(60 + b * 142) * k}px,0)`, opacity: 0 }], { duration: 1100, easing: 'ease-in-out' }); };
  // The digits go in one by one, then the chart opens. A visitor's own typing goes through the same door.
  function type(done) { const me = ++keys; if (still) { field.value = ID; return done(); } let i = 0; field.value = ''; const t = () => { if (me !== keys) return; field.value = ID.slice(0, ++i); i < ID.length ? setTimeout(t, 130) : setTimeout(() => me === keys && done(), 260); }; t(); }

  const card = () => { keys++; field.value = ''; set({ ...NEW(), ph: 'id', id: 1, at: 0 }, 'Rahela’s first visit. The desk gives one ID, 20417, and it stays the same on every later visit.'); };
  const look = () => set({ ph: 'talk', at: 1, found: 1 }, 'The doctor looks up the ID. There is no history yet, so they start by talking.');
  const order = () => { set({ ph: 'lab', at: 2, n: 1, open: 0 }, 'The doctor signs the note, and the test goes to the lab. The first page is in the chart.'); };
  const report = () => { paper(2, 1); set({ ph: 'report', at: 1, n: 2, open: 1 }, 'The report goes back to the doctor by itself, onto the same chart. Rahela carries nothing.'); };
  const write = () => { rx.classList.remove('wr'); void rx.offsetWidth; rx.classList.toggle('wr', !still); set({ ph: 'rx', n: 3, open: 2 }, 'With the history and the report in view, the doctor writes the prescription, in Bangla, so that Rahela can read it.'); };
  const give = () => { paper(1, 3); rx.classList.remove('wr'); set({ ph: 'away', at: 3, n: 4, open: 3, bag: 1 }, 'The pharmacy already has it, and gives the medicine. Four pages, one ID.'); };
  const home = () => { keys++; field.value = ''; unroll = false; set({ ph: 'back', at: -1, found: 0, open: -1, bag: 0 }, 'Five months pass, and the papers are long lost.'); };
  const come = () => set({ at: 1 }, 'Rahela is back, with empty hands. All there is to go by is the ID: 20417.');
  const again = () => { unroll = true; set({ ph: 'done', at: 1, found: 1, open: 2, visit: 2, n: 5 }, 'One ID, and the whole first visit unfolds: the note, the report, the prescription, the pharmacy. Tap any page to read it.'); setTimeout(() => { unroll = false; }, 1000); };
  const leave = () => { home(); if (still) come(); else setTimeout(() => S.ph === 'back' && !S.found && come(), 1700); };
  const find = () => ({ id: look, back: again })[S.ph];

  const SHOW = [[card, 3400], [() => type(look), 3700], [order, 3000], [report, 3900], [write, 5200], [give, 3600], [home, 2400], [come, 2900], [() => type(again), 0]];
  // One clock for the show; it waits while the scene is off the screen.
  const later = (f, ms) => { clearTimeout(timer); job = f; timer = setTimeout(() => { if (visible) { job = null; f(); } }, ms); };
  const drop = () => { clearTimeout(timer); job = null; };
  function step() {
    at = (at + 1) % SHOW.length; const [f, ms] = SHOW[at]; f();
    if (!auto) return; if (ms) later(step, ms); else { auto = false; draw(); }
  }
  const lab = () => { if (S.ph === 'lab') later(report, 2400); };
  const mine = f => () => { due = false; auto = false; at = -1; drop(); f(); draw(); lab(); }; // a press takes over from the show
  play.addEventListener('click', () => { due = false; drop(); if (calm.matches) step(); else if (auto) { auto = false; draw(); lab(); } else { auto = true; at = -1; step(); } });
  A.addEventListener('click', mine(() => { if (S.ph === 'back' && S.at < 0) come(); ({ new: card, id: () => type(look), talk: order, report: write, rx: give, away: leave, back: () => type(again), done: card })[S.ph]?.(); }));
  li.forEach((e, i) => e.firstChild.addEventListener('click', mine(() => { rx.classList.remove('wr'); set({ open: S.open === i ? -1 : i }); })));
  form.addEventListener('submit', e => { e.preventDefault(); mine(() => {
    keys++; const v = field.value.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).trim();
    if (!v) return say('Type the five digits first. Rahela’s ID is 20417.');
    if (v !== ID) return say(`No patient has the ID ${v.slice(0, 5)}. Rahela’s is 20417.`);
    if (!S.id) return say('Nobody has this ID yet. Give Rahela an ID first.');
    find() ? find()() : S.found ? say('This is the chart of 20417, and there is only one.') : again();
  })(); });
  field.addEventListener('focus', () => { due = false; if (auto) { auto = false; drop(); draw(); } keys++; });

  const measure = () => { const s = still; still = true; box.classList.add('still'); k = hall.clientWidth / 600; box.style.setProperty('--k', k); draw(); void box.offsetWidth; still = s; box.classList.toggle('still', s); };
  // Opens on a full chart, before the first showing.
  S = { ph: 'done', n: 5, open: 2, at: 1, id: 1, found: 1, bag: 0, visit: 2 }; field.value = ID; measure(); say('Everything about Rahela is behind one ID. Tap a page to read it.'); still = calm.matches; box.classList.toggle('still', still);
  let w0 = hall.clientWidth; new ResizeObserver(() => { if (hall.clientWidth !== w0) { w0 = hall.clientWidth; measure(); } }).observe(hall);
  seen(box, v => { visible = v; if (!v) return; if (due) { due = false; auto = true; at = -1; step(); } else if (job) later(job, 500); }, { threshold: .55 });
}

/* ---------- MoneyOS: where did the month go? ---------- */
{
  const IC = {
    sms: '<path d="M3 3h24v14H13l-6 5v-5H3z" fill="#d12a72"/><path d="M8 8h14v2H8zm0 4h9v2H8z" fill="#fff"/>',
    lend: '<path d="M4 5h22v11H4z" fill="#6c4a8f"/><path d="M12 10.500a3 3 0 1 0 6 0 3 3 0 1 0-6 0" fill="#fff"/><path d="M4 20h17l-4-3m4 3-4 3" fill="none" stroke="#14211f" stroke-width="2"/>',
    back: '<path d="M4 5h22v11H4z" fill="#6c4a8f"/><path d="M12 10.500a3 3 0 1 0 6 0 3 3 0 1 0-6 0" fill="#fff"/><path d="M26 20H9l4-3m-4 3 4 3" fill="none" stroke="#14211f" stroke-width="2"/>',
    bill: '<path d="M7 2h16v20l-3-2-2.500 2-2.500-2-2.500 2-2.500-2L7 22z" fill="#1c5f94"/><path d="M10 7h10v2H10zm0 5h10v2H10z" fill="#fff"/>',
    bag: '<path d="M5 8h20l-2 14H7z" fill="#0f7a53"/><path d="M10 11V6q5-6 10 0v5" fill="none" stroke="#14211f" stroke-width="2"/>',
    pot: '<path d="M4 19a11 11 0 0 1 22 0" fill="none" stroke="#a8480b" stroke-width="4"/><path d="M15 19l7-8" stroke="#d61f2c" stroke-width="3"/><circle cx="15" cy="19" r="3" fill="#14211f"/>',
    scale: '<path d="M15 3v17M8 21h14M5 7h20" fill="none" stroke="#14211f" stroke-width="2"/><path d="M1 13h8q-1 4-4 4t-4-4zm20 0h8q-1 4-4 4t-4-4z" fill="#b5651d"/><path d="M5 7 2 13m3-6 3 6M25 7l-3 6m3-6 3 6" stroke="#14211f"/>',
    rick: '<path d="M4 17a4 4 0 1 0 8 0 4 4 0 1 0-8 0m14 0a4 4 0 1 0 8 0 4 4 0 1 0-8 0" fill="none" stroke="#14211f" stroke-width="2"/><path d="M12 5q8-4 13 3l-1 6H12z" fill="#d61f2c"/><path d="M8 17 5 8H2m10 6H8" fill="none" stroke="#14211f" stroke-width="2"/>',
    rice: '<path d="M2 13h26q-2 9-9 9h-8q-7 0-9-9z" fill="#1c5f94"/><path d="M6 13q2-8 9-8t9 8z" fill="#e9dfcb"/><path d="M16 8l6-3 1 5z" fill="#d61f2c"/>',
    tea: '<path d="M7 6h15l-2 15H9z" fill="#b5651d"/><path d="M22 9q6 0 5 5-1 4-6 3" fill="none" stroke="#14211f" stroke-width="2"/><path d="M12 1v3m5-3v3" stroke="#14211f" stroke-width="2"/>',
  };
  const svg = i => `<svg viewBox="0 0 30 24" aria-hidden="true">${IC[i]}</svg>`;
  const DAYS = [[1, 'sms', 'Money in'], [3, 'lend', 'Lend'], [8, 'bill', 'Bill'], [12, 'bag', 'Shop tab'], [20, 'pot', 'Budget'], [25, 'back', 'Paid back'], [30, 'scale', 'Tally up']];
  // Things on the cloth, in the order they arrive. `miss` is the category of what nobody wrote down, `note` the note it cost.
  const THINGS = [{ n: 'Tea', a: 50, ic: 'tea', note: 6, miss: 'Food & Dining' }, { n: 'Groceries', a: 600, ic: 'bag' }, { n: 'Rickshaw', a: 100, ic: 'rick', note: 4, miss: 'Transportation' }, { n: 'Lunch', a: 200, ic: 'rice', note: 2, miss: 'Food & Dining' }];
  const NOTES = [1000, 500, 200, 100, 100, 50, 50], INK = { 1000: '#6c4a8f', 500: '#2f7a5c', 200: '#a5661a', 100: '#2b66a0', 50: '#a3473a' }, GAP = 350;
  // The words are the app's own, from its English and Bangla text files.
  const T = {
    en: { rows: ['Cash', 'bKash', 'Shop tab', 'They owe me'], got: x => `Received ${x}`, lent: 'Lent money', remind: 'You will be reminded the day before and on the day.', net: 'Internet', due: 'Internet is due in 2 days', pay: x => `${x}. Open Bills to pay it.`, paid: 'Paid', tab: 'Shop tab', owe: x => `You owe ${x}`, over: 'Budget exceeded: Food & Dining', spent: (a, b, p) => `You have spent ${a} of your ${b} budget (${p}%).`, today: 'Rimi repayment is due today', still: x => `${x} is still owed to you.`, back: 'Repayment', exp: x => `Expense ${x}`,
      left: x => `${x} left to account for`, found: (a, b) => `You found ${a} of ${b}`, done: 'Tallied up. The balance matches.', un: x => `Tallied up. ${x} is in Uncategorized for now.`, open: 'Restore a backup', pass: 'Passphrase', ok: 'Backup restored' },
    bn: { rows: ['নগদ', 'bKash', 'বাকির খাতা', 'আমার পাওনা'], got: x => `${x} পেয়েছেন`, lent: 'ধার দিলাম', remind: 'আপনাকে আগের দিন এবং সেদিন মনে করিয়ে দেওয়া হবে।', net: 'ইন্টারনেট', due: 'ইন্টারনেট-এর শেষ তারিখ ২ দিন পরে', pay: x => `${x}। পরিশোধ করতে বিল খুলুন।`, paid: 'দিয়েছেন', tab: 'বাকির খাতা', owe: x => `বাকি ${x}`, over: 'বাজেট ছাড়িয়েছে: খাওয়া-দাওয়া', spent: (a, b, p) => `আপনার ${b} বাজেটের মধ্যে ${a} খরচ করেছেন (${p}%)।`, today: 'রিমি-এর ফেরত দেওয়ার দিন আজ', still: x => `${x} এখনো আপনার পাওনা।`, back: 'ফেরত', exp: x => `খরচ ${x}`,
      left: x => `${x}-এর হিসাব বাকি`, found: (a, b) => `${b}-এর মধ্যে ${a} পাওয়া গেছে`, done: 'হিসাব মিলেছে। ব্যালেন্স এখন ঠিক আছে।', un: x => `হিসাব মিলেছে। ${x} আপাতত ক্যাটাগরি ছাড়া আছে।`, open: 'ব্যাকআপ রিস্টোর করুন', pass: 'পাসফ্রেজ', ok: 'ব্যাকআপ রিস্টোর হয়েছে' },
  };
  const box = $('#mo'), scr = $('#mscr'), card = $('#mcard'), ph = $('.mo-ph', box), play = $('#mplay'), rest = $('#mrest'), lang = $('#lang'), rows = $$('p', scr);
  const en = x => '৳' + x.toLocaleString('en-US'), sum = l => l.reduce((a, i) => a + THINGS[i].a, 0);

  // The month as beats. d: day tile, t: things on the cloth, k: the phone's card. The rest is worked out from them.
  const B = [
    { d: 0, t: 0, k: 'sms', ms: 3600, s: 'Day 1. bKash sends an SMS. You paste it in, and the phone reads it by itself: ৳15,000 in.' },
    { d: 1, t: 0, k: 'lent', ms: 3800, s: 'Day 3. Rimi borrows ৳1,000 until the 25th. The app keeps who, how much and when.' },
    { d: 1, t: 1, k: 'lent', ms: 2300, s: 'Tea with friends, ৳50 in cash. Nobody writes it down.' },
    { d: 2, t: 1, k: 'due', ms: 3300, s: 'Day 8. The internet bill is due in two days, and the app says so in time.' },
    { d: 2, t: 1, k: 'paid', ms: 2500, s: 'You pay it and mark it paid. ৳800 leaves bKash.' },
    { d: 3, t: 2, k: 'tab', ms: 3500, s: 'Day 12. Groceries go on the shop tab, the বাকির খাতা. The cash is not touched.' },
    { d: 3, t: 3, k: 'tab', ms: 2300, s: 'A rickshaw in the rain, ৳100. Nobody writes that down either.' },
    { d: 4, t: 3, k: 'over', ms: 4200, s: 'Day 20. A family dinner takes food past its ৳1,500 budget. The app cannot stop you, but it tells you at once.' },
    { d: 4, t: 4, k: 'over', ms: 2300, s: 'Lunch on the road, ৳200 in cash. Forgotten too.' },
    { d: 5, t: 4, k: 'today', ms: 3500, s: 'Day 25. You forgot, the app did not: Rimi’s ৳1,000 is due back today.' },
    { d: 5, t: 4, k: 'back', ms: 2900, s: 'Rimi pays it back. The same note returns to the wallet, and nobody owes you now.' },
    { d: 6, t: 4, k: 'gap', ms: 4400, s: 'Day 30. You count ৳1,650, but the app says ৳2,000. Where did ৳350 go? Below, tap what nobody wrote down.' },
  ], LAST = B.length - 1, ORDER = ['sms', 'lent', 'due', 'paid', 'tab', 'over', 'today', 'back', 'gap'];
  let bn = false, S = { b: 0, f: [] }, auto = false, still = true, visible = false, due = !calm.matches, timer = 0, job = null, at = -1;
  const money = x => bn ? '৳' + x.toLocaleString('bn-BD') : en(x);

  const cal = $('.mo-cal', box), day = $('.mo-day', box), notes = $('.mo-notes', box);
  const button = (cls, html, f, to) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.innerHTML = html; b.addEventListener('click', f); to.append(b); return b; };
  const tiles = DAYS.map(([n, ic, w], i) => { const b = button('mo-d', `<b>${n}</b>${svg(ic)}<span>${w}</span>`, () => jump(i), cal); b.setAttribute('aria-label', `Day ${n}: ${w}`); return b; });
  const things = THINGS.map((e, i) => button('mo-t', `${svg(e.ic)}<span>${e.n}</span><b>${en(e.a)}</b><i></i>`, () => tap(i), day));
  const bills = NOTES.map(v => { const d = document.createElement('div'); d.className = 'mo-n'; d.style.background = INK[v]; d.textContent = v; notes.append(d); return d; });

  const put = (el, v) => { if (el.textContent === v) return; el.textContent = v; if (still) return; el.classList.remove('mo-hit'); void el.offsetWidth; el.classList.add('mo-hit'); };
  const say = t => { const el = $('#msay'); if (el.textContent !== t) el.textContent = t; };
  const CARD = w => ({
    sms: ['new', 'bKash', w.got(money(15000))], lent: ['new', w.lent, w.remind], due: ['bell', w.due, w.pay(money(800))], paid: ['ok', w.net, w.paid], tab: ['new', w.tab, w.owe(money(600))],
    over: ['bell', w.over, w.spent(money(1650), money(1500), bn ? '১১০' : '110')], today: ['bell', w.today, w.still(money(1000))], back: ['ok', w.back, money(1000)],
  });
  // Everything on the table follows from one small state: the beat, what was found, whether the tally is saved.
  function draw() {
    const { b, f, saved, phone } = S, { d, t, k } = B[b], w = T[bn ? 'bn' : 'en'], past = x => ORDER.indexOf(k) >= ORDER.indexOf(x), end = k === 'gap', left = GAP - sum(f), lent = past('lent') && !past('back');
    const out = THINGS.slice(0, t).flatMap(e => e.miss ? [e.note] : []); if (lent) out.push(0); let j = 0;
    for (let i = bills.length - 1; i >= 0; i--) { const g = out.includes(i); bills[i].classList.toggle('gone', g); bills[i].style.setProperty('--j', g ? 0 : j++); }
    put($('#mwal'), en(2000 - out.reduce((a, i) => a + NOTES[i], 0)));
    tiles.forEach((e, i) => { e.dataset.s = i === d ? 'now' : i < d ? 'done' : 'next'; i === d ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current'); });
    things.forEach((e, i) => {
      const { miss } = THINGS[i], known = !miss || f.includes(i); e.dataset.s = i >= t ? 'next' : known ? 'in' : 'out'; e.tabIndex = i >= t ? -1 : 0; e.toggleAttribute('aria-hidden', i >= t);
      e.lastChild.textContent = !miss ? 'on tab' : known ? 'noted' : saved ? 'no name' : 'missed';
    });
    const v = [2000 - (lent ? 1000 : 0) - (saved ? GAP : 0), 15800 - (past('paid') ? 800 : 0) - (past('over') ? 1650 : 0), past('tab') ? 600 : 0, lent ? 1000 : 0];
    ['#mcash', '#mbk', '#mtab', '#mdue'].forEach((id, i) => { put($(id), phone ? '–' : (i === 2 && v[2] ? '−' : '') + money(v[i])); rows[i].firstChild.textContent = w.rows[i]; if (i > 1) $(id).classList.toggle('owe', !phone && v[i] > 0); });
    const spent = w.exp(money(3050 + (saved ? GAP : 0)));
    const [kind, a, c] = phone ? ['new', w.open, w.pass + ' ••••••'] : S.back ? ['ok', w.ok, ''] : saved ? ['ok', left ? w.un(money(left)) : w.done, spent] : end ? ['gap', w.left(money(left)), w.found(money(GAP - left), money(GAP))] : CARD(w)[k];
    if (kind === 'bell' && card.firstChild.textContent !== a && !still) { ph.classList.remove('buzz'); void ph.offsetWidth; ph.classList.add('buzz'); }
    card.dataset.k = kind; card.firstChild.textContent = a; card.lastChild.textContent = c; $('.mo-bar i', card).style.transform = `scaleX(${(GAP - left) / GAP})`;
    ph.classList.toggle('lost', phone === 1); scr.lang = bn ? 'bn' : 'en';
    rest.textContent = saved ? 'Undo the tally' : 'Leave the rest'; rest.setAttribute('aria-disabled', String(!end || !!phone));
    play.textContent = calm.matches ? 'Next step' : auto ? 'Stop' : 'Play the month';
  }
  const set = (n, t) => { S = n; draw(); say(t); };
  // What gets written down flies to the phone.
  function fly(el, x) {
    if (still) return;
    const o = box.getBoundingClientRect(), a = el.getBoundingClientRect(), b = card.getBoundingClientRect(), t = document.createElement('span');
    t.className = 'mo-fly'; t.textContent = en(x); box.append(t);
    const p = (r, y) => `translate(${r.left - o.left + r.width / 2 - 26}px,${r.top - o.top + y}px)`;
    t.animate([{ transform: p(a, 24) }, { transform: p(b, 24), opacity: 1, offset: .85 }, { transform: p(b, 24), opacity: 0 }], { duration: 750, easing: 'cubic-bezier(.4,0,.2,1)' }).finished.finally(() => t.remove());
  }
  const FIND = ['The tea', '', 'The rickshaw', 'The lunch'];
  function find(i) {
    const f = [...S.f, i], left = GAP - sum(f); fly(things[i], THINGS[i].a);
    set({ b: LAST, f, saved: !left }, left ? `${FIND[i]}, ${en(THINGS[i].a)}, goes under ${THINGS[i].miss}. ${en(left)} left to account for.` : `${FIND[i]} was the last one. The app and the wallet both say ৳1,650, and all of it has a name.`);
  }
  const beat = i => { set({ b: i, f: [] }, B[i].s); const x = { sms: 15000, lent: 1000, tab: 600 }[B[i].k]; if (x && !(i && B[i - 1].k === B[i].k)) fly(tiles[B[i].d], x); };
  const SHOW = [...B.map((x, i) => [() => beat(i), x.ms]), [() => find(3), 2300], [() => find(2), 2300], [() => find(0), 0]];

  // One clock for the show and the lost phone; it waits while the scene is off the screen.
  const later = (f, ms) => { clearTimeout(timer); job = f; timer = setTimeout(() => { if (visible) { job = null; f(); } }, ms); };
  const drop = () => { clearTimeout(timer); job = null; };
  function step() {
    at = (at + 1) % SHOW.length; const [f, ms] = SHOW[at]; f();
    if (!auto) return; if (ms) later(step, ms); else { auto = false; draw(); }
  }
  // A press takes over from the show, and settles a phone that is still on its way back.
  const mine = f => () => { due = false; auto = false; at = -1; drop(); if (S.phone) S = { ...S, phone: 0 }; f(); };
  // A tapped day plays through to its own end, then waits.
  const jump = i => mine(() => { let b = B.findIndex(x => x.d === i); at = b; beat(b); const on = () => { if (b < LAST && B[b + 1].d === i) later(() => { at = ++b; beat(b); on(); }, B[b].ms - 700); }; if (!calm.matches) on(); })();
  const evening = () => beat(LAST);
  const tap = i => mine(() => {
    if (B[S.b].k !== 'gap') evening();
    if (!THINGS[i].miss) return draw(), say('The groceries are on the shop tab already. No cash left the wallet for them.');
    if (S.f.includes(i)) return draw(), say(`${FIND[i]} is in the app already.`);
    if (S.saved) return draw(), say(`${FIND[i]} is part of what was left as Uncategorized. Undo the tally to name it.`);
    find(i);
  })();
  play.addEventListener('click', () => {
    due = false; drop();
    if (calm.matches) step(); else if (auto) { auto = false; draw(); } else { auto = true; at = -1; step(); }
  });
  $('#mturn').addEventListener('click', mine(evening));
  rest.addEventListener('click', mine(() => {
    if (B[S.b].k !== 'gap') return draw(), say('Not yet. The tally is for the last day: press Your turn.');
    if (S.saved) return set({ b: LAST, f: [] }, 'The tally is undone, with everything it added. ৳350 is open again.');
    const left = GAP - sum(S.f); set({ ...S, saved: true }, `${en(left)} is kept as Uncategorized, to sort out another day. The app and the wallet agree again.`);
  }));
  $('#mlost').addEventListener('click', mine(() => {
    set({ ...S, phone: 1 }, 'The phone is lost. The backup was already locked with a passphrase before it left the phone.');
    later(() => { set({ ...S, phone: 2 }, 'On a new phone, the passphrase opens the backup.'); later(() => set({ ...S, phone: 0, back: true }, 'Everything is back: the accounts, the shop tab and every expense. No server ever had them.'), 2600); }, 2800);
  }));
  lang.addEventListener('click', () => { bn = !bn; lang.setAttribute('aria-pressed', String(bn)); lang.innerHTML = bn ? 'The app in English' : 'The app in&nbsp;<span lang="bn">বাংলা</span>'; const s = still; still = true; draw(); still = s; });

  // Opens on the settled last day, before the first showing.
  S = { b: LAST, f: [3, 2] }; find(0); still = calm.matches;
  seen(box, v => { visible = v; if (!v) return; if (due) { due = false; auto = true; at = -1; step(); } else if (job) later(job, 500); }, { threshold: .55 });
}

/* ---------- TripTrack: a bus nears your stop ---------- */
{
  const r = $('.route'), bus = $('.busw'), ping = $('.ping');
  if (calm.matches) { bus.style.transform = 'translateX(58%)'; ping.classList.add('on'); }
  else {
    const a = bus.animate([[0, 0], [.09, .24], [.13, .24], [.28, .5], [.32, .5], [.52, .76], [.6, .76], [.8, 1], [1, 1]].map(([o, x]) => ({ offset: o, transform: `translateX(${x * 100}%)`, easing: 'ease-in-out' })), { duration: 15000, iterations: Infinity });
    a.pause(); let t;
    const look = () => { const p = (a.currentTime || 0) % 15000 / 15000; ping.classList.toggle('on', p > .4 && p < .62); };
    const run = v => { clearInterval(t); if (v) { a.play(); t = setInterval(look, 250); } else a.pause(); };
    seen(r, run);
  }
}

/* ---------- Chess: only legal moves ---------- */
{
  const P = {
    p: 'M22.5 9a5.5 5.5 0 0 0-3.6 9.6C15.500 20.500 14 23.500 14 26.500c0 1.700.500 3 1.500 4.200C12 32.500 10 35.500 10 39h25c0-3.500-2-6.500-5.500-8.300 1-1.200 1.500-2.500 1.500-4.200 0-3-1.500-6-4.900-7.900A5.500 5.500 0 0 0 22.500 9Z',
    r: 'M10 39h25v-4.500l-3.500-2.500-1-14 3.500-3V8h-5v3.500h-4V8h-5v3.500h-4V8h-5v7l3.500 3-1 14L10 34.500Z',
    n: 'M12 39h22c1-12 0-23-9-27.500L23.500 7l-4 4.500C14 14 10.500 20 8.500 25.500c-.5 2 .5 4 2.500 4.500 2 .4 3.500-.6 5-2.200 2-.3 4-.8 5.500-2.300-1 5-9 6-9.500 13.500Z',
    b: 'M10 39h25c-.5-3-3-4-6.500-4.500l-1-3.500c4-3 5-8 2.500-12L25 25l-2-1.500 4.500-8c-1.200-1.500-2.500-2.700-3.500-3.500a3.200 3.200 0 1 0-3 0c-5 4-11 13-3.500 19l-1 3.500C13 35 10.500 36 10 39Z',
    q: 'M11 39h23l-1-5 5.500-17-7 6L30 11l-5 10.500L22.500 9 20 21.500 15 11l-1.500 12-7-6L12 34Z',
    k: 'M11 39h23l-1-5.500c6-4 7.500-14-1-15-4-.4-7 1.500-7.500 4.500V13.500H28v-4h-3.500V6h-4v3.500H17v4h3.500V23c-.5-3-3.500-4.900-7.500-4.500-8.500 1-7 11-1 15Z' };
  const FULL = { p: 'pawn', r: 'rook', n: 'knight', b: 'bishop', q: 'queen', k: 'king' };
  const FEN = '5rk1/p4ppp/8/1b1pP3/1b6/2N5/PP3PPP/R3K2R w KQ d6 0 1';
  const bd = $('#board'), out = $('#chsay'); let pos, past, sel, opts, last;
  const cells = [];
  for (let r = 7; r >= 0; r--) for (let f = 0; f < 8; f++) {
    const b = document.createElement('button'), s = r * 8 + f; b.type = 'button'; b.className = 'sq' + ((r + f) % 2 ? '' : ' dk');
    b.addEventListener('click', () => tap(s)); b.addEventListener('keydown', e => {
      const d = { ArrowUp: 8, ArrowDown: -8, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d) return; e.preventDefault();
      const t = s + d; if (t >= 0 && t < 64 && (Math.abs(d) === 8 || (t >> 3) === r)) cells[t].focus(); });
    b.tabIndex = s === 4 ? 0 : -1; b.addEventListener('focus', () => cells.forEach(c => c.tabIndex = c === b ? 0 : -1));
    cells[s] = b; bd.append(b);
  }
  const draw = () => cells.forEach((b, s) => {
    const p = pos.sq[s], w = p && p === p.toUpperCase(), to = opts.some(m => m.to === s);
    if (b.dataset.p !== (p || '')) { b.dataset.p = p || ''; b.innerHTML = p ? `<svg viewBox="0 0 45 45"><path d="${P[p.toLowerCase()]}" fill="${w ? '#fff' : '#0e211f'}" stroke="${w ? '#0e211f' : '#cfe9f3'}" stroke-width="1.6" stroke-linejoin="round"/></svg>` : ''; }
    b.classList.toggle('sel', s === sel); b.classList.toggle('to', to); b.classList.toggle('cap', to && !!p); b.classList.toggle('last', !!last && (s === last.from || s === last.to));
    b.setAttribute('aria-label', `${Chess.name(s)}${p ? `, ${w ? 'white' : 'black'} ${FULL[p.toLowerCase()]}` : ''}${to ? ', legal move' : ''}`);
  });
  const why = s => {
    const p = pos.sq[s], n = FULL[p.toLowerCase()], raw = Chess.pseudo(pos, s), list = [...new Set(opts.map(m => Chess.name(m.to)))], chk = Chess.inCheck(pos, pos.w);
    if (n === 'king') {
      const lost = raw.filter(m => m.rook && !opts.some(o => o.to === m.to)), can = opts.filter(m => m.rook), side = m => m.to > m.from ? 'kingside' : 'queenside';
      if (lost.length) return `The king may not castle ${lost.map(side).join(' or ')}: ${chk ? 'it is in check' : 'it would pass over or land on an attacked square'}.${can.length ? ` It can still castle ${can.map(side).join(' or ')}.` : ''}`;
    }
    if (!list.length) return !raw.length ? `That ${n} is blocked in.` : chk ? `Moving that ${n} does not answer the check.` : `That ${n} is pinned. If it moves, its own king is in check, so it has no legal move.`;
    const ep = opts.find(m => m.ep !== undefined);
    if (ep) return `En passant: the black pawn has just moved two squares, so this pawn may take it by moving to ${Chess.name(ep.to)}, for this one move only.`;
    return `The ${n} can go to ${list.join(', ')}.`;
  };
  const turn = () => { const n = Chess.all(pos).length, c = Chess.inCheck(pos, pos.w), side = pos.w ? 'White' : 'Black'; return n ? `${side} to move${c ? ', and in check' : ''}.` : c ? `Checkmate. ${pos.w ? 'Black' : 'White'} wins.` : 'Stalemate, a draw.'; };
  const pick = s => { sel = s; opts = Chess.moves(pos, s); out.textContent = why(s); draw(); };
  function tap(s) {
    const m = opts.find(o => o.to === s), p = pos.sq[s];
    if (m) { past.push([pos, last]); pos = Chess.play(pos, m); last = m; sel = -1; opts = []; out.textContent = turn(); return draw(); }
    if (p && (p === p.toUpperCase()) === pos.w) return s === sel ? clear() : pick(s);
    if (sel >= 0) { out.textContent = `That is not a legal square for this ${FULL[pos.sq[sel].toLowerCase()]}.`; return; }
    out.textContent = p ? `It is ${pos.w ? 'White' : 'Black'}'s turn.` : turn();
  }
  const clear = () => { sel = -1; opts = []; out.textContent = turn(); draw(); };
  const reset = () => { pos = Chess.parse(FEN); past = []; last = null; clear(); };
  $('#chreset').addEventListener('click', reset);
  $('#chundo').addEventListener('click', () => { if (past.length) { [pos, last] = past.pop(); clear(); } else out.textContent = 'Nothing to take back yet.'; });
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => { reset(); pick(+b.dataset.pick); }));
  reset(); pick(18);
}

/* ---------- CSEKUAS: one evening at the door ---------- */
{
  // An ID reads batch, discipline, roll. Imran's is real and here with Imran's own word; the others are invented,
  // with rolls far past the size of a class so that they are nobody's ID.
  const P = [
    { n: 'Imran', full: 'Imran Kabir', id: '180202', c: '#d61f2c', real: true, room: 'directory', then: 'Every room opens, and the directory now lists Imran under batch 18.' },
    { n: 'Shihab', full: 'Shihab Arnob', id: '050291', c: '#0f7a53', real: true, room: 'jobs', then: 'Shihab, from batch 05, puts a job on the board and offers a referral with it.' },
    { n: 'Riyad', full: 'Riyad Sourov', id: '310207', c: '#1c5f94', real: false, room: 'gallery', why: 'batch 31 has not started yet' },
    { n: 'Farhana', full: 'Farhana Mitul', id: '120295', c: '#7a4fb0', real: true, room: 'directory', then: 'Farhana asks a senior in the directory to be a mentor. They can write to each other only if the senior accepts.' },
  ];
  const GY = 264, UP = 162, STAIR = 315, ROOM = { directory: [200, UP], forums: [352, UP], gallery: [480, UP], jobs: [352, GY - 2], events: [480, GY - 2], profile: [194, GY - 2] };
  const gate = $('#gate'), house = $('.house', gate), ppl = $('.ppl', gate), lock = $('.lock', gate), stamp = $('#gst'), yes = $('#gyes'), no = $('#gno'), play = $('#gplay');
  const set = (s, v) => { const el = $(s); if (el.textContent !== v) el.textContent = v; }, say = t => set('#gsay', t);
  const batch = id => { const y = +id.slice(0, 2); return y >= 91 ? 1900 + y : 2000 + y; }; // the portal's own rule: the first two digits, from 1991 on
  let k = 1, cur = -1, at = 0, log = [], auto = false, still = calm.matches, visible = false, due = !calm.matches, timer = 0, job = null;

  P.forEach(p => {
    p.el = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); p.el.setAttribute('viewBox', '0 0 26 56');
    p.el.innerHTML = `<path class="coat" style="fill:${p.c}" d="M3 55V27a10 10 0 0 1 20 0V55h-8V41h-4v14z"/><circle class="hd" cx="13" cy="9" r="7.500"/>`;
    ppl.append(p.el);
  });
  const css = ([x, y]) => `translate(${((x - 13) * k).toFixed(1)}px,${((y - 56) * k).toFixed(1)}px)`;
  function walk(p, pts, speed = 150) {
    let from = p.xy;
    if (p.an?.playState === 'running') { const m = new DOMMatrix(getComputedStyle(p.el).transform); from = [m.m41 / k + 13, m.m42 / k + 56]; }
    p.an?.cancel(); p.xy = pts[pts.length - 1]; p.el.style.transform = css(p.xy);
    if (still || !from) return 0;
    const all = [from, ...pts], L = [0];
    for (let i = 1; i < all.length; i++) L.push(L[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
    const len = L[L.length - 1] || 1, ms = Math.max(300, len / speed * 1000);
    p.an = p.el.animate(all.map((q, i) => ({ transform: css(q), offset: L[i] / len })), { duration: ms, easing: 'ease-in-out' });
    return ms;
  }
  const to = (p, room) => { // rooms upstairs are reached by the stairs behind the lock
    const slot = P.filter(q => q !== p && q.in === room).length, [x, y] = ROOM[room], end = [x + slot * 27, y], up = p.xy[1] < 200;
    p.in = room; if (room !== 'profile') open();
    return walk(p, room === 'profile' ? [end] : y === UP ? (up ? [end] : [[STAIR, GY - 2], [STAIR, UP], end]) : up ? [[STAIR, UP], [STAIR, y], end] : [end], 190);
  };
  const light = room => { $(`.rm[data-r=${room}]`, house).classList.add('on'); [...house.querySelectorAll('.rl')].find(e => e.textContent.toLowerCase() === room).classList.add('on'); };

  // The first approval wakes the whole house, room by room: a member may use all of it.
  const open = () => Object.keys(ROOM).forEach((r, i) => { const g = $(`.rm[data-r=${r}]`, house); g.style.transitionDelay = still ? '' : i * .16 + 's'; light(r); });
  // One clock for the whole evening; it waits while the scene is off the screen.
  const later = (f, ms) => { clearTimeout(timer); job = f; timer = setTimeout(() => { if (visible) { job = null; f(); } }, ms); };
  const drop = () => { clearTimeout(timer); job = null; };
  const labels = () => { set('#gplay', calm.matches ? 'Next step' : auto ? 'Stop' : 'Play it for me'); [yes, no, $('#gtry')].forEach(b => b.setAttribute('aria-disabled', String(cur < 0))); set('#gleft', at < P.length ? `${P.length - at} waiting to be checked` : 'Nobody is waiting'); };

  function papers(p) {
    stamp.className = ''; $('#gapp').style.setProperty('--pc', p.c);
    const y = batch(p.id), b = p.id.slice(0, 2);
    set('#ga1', p.full); $('#ga2').innerHTML = [[b, 'batch'], [p.id.slice(2, 4), 'CSE'], [p.id.slice(4), 'roll']].map(([d, l]) => `<i><b>${d}</b>${l}</i>`).join('');
    set('#ga3', `Batch ${b} ${y <= 2026 ? 'joined' : 'will join'} in ${y}`);
    set('#gr1', p.real ? p.full : 'Nobody'); set('#gr2', 'ID ' + p.id); set('#gr3', p.real ? `Admitted in ${y}` : 'No student has this ID');
  }
  function reset() {
    drop(); cur = -1; at = 0; log = []; lock.classList.remove('up');
    $$('.rm.on,.rl.on', house).forEach(e => e.classList.remove('on')); light('profile');
    P.forEach((p, i) => { p.an?.cancel(); p.in = null; p.ok = null; p.el.classList.remove('out'); p.xy = [126 - i * 30, GY + 4]; p.el.style.transform = css(p.xy); });
    set('#glog', 'Nothing yet');
  }
  function call() {
    const p = P[at]; cur = at; lock.classList.remove('up');
    P.slice(at + 1).forEach((q, i) => walk(q, [[126 - i * 30, GY + 4]], 60));
    to(p, 'profile'); papers(p); labels();
    say(`${p.n} has registered and can open one room, ${p.n}'s own profile. Is the ID right, and does it match the record?`);
    if (auto) later(at ? judge : knock, at ? 3200 : 2800);
  }
  function knock() {
    if (cur < 0) return say('Nobody is waiting at the door. Start a new queue.');
    const p = P[cur]; lock.classList.remove('hit'); void lock.getBoundingClientRect(); lock.classList.add('hit');
    const home = p.xy; walk(p, [[286, GY - 2], [286, GY - 2], home], 120);
    say(`Locked. The portal answers 403: “Your account is awaiting verification by an administrator.”`);
    if (auto) later(judge, 3600);
  }
  const judge = () => decide(P[cur].real);
  function decide(ok) {
    if (cur < 0) return say('Nobody is waiting at the door. Start a new queue.');
    const p = P[cur], right = p.real; p.ok = ok; cur = -1; at++;
    stamp.textContent = ok ? 'Verified' : 'Declined'; stamp.className = 'in' + (ok ? '' : ' no'); if (!still) stamp.classList.add('hit');
    const why = p.why || 'the ID could not be confirmed';
    log.push(ok ? `You verified ${p.n}` : `You declined ${p.n}: ${why}`); set('#glog', `${log[log.length - 1]} (entry ${log.length})`);
    if (ok) { lock.classList.add('up'); to(p, p.room); } else p.el.classList.add('out');
    say(ok ? (right ? `${p.n} is in. ${p.then}` : `You let ${p.n} in, though no student has this ID. The log keeps your name beside it.`)
      : right ? `Declined, though ${p.n}'s ID was right. An email gives ${p.n} the reason, and the log keeps your name beside it.`
        : `Declined: ${why}. An email tells ${p.n} why, and the other rooms stay locked.`);
    labels(); later(at < P.length ? call : finish, auto ? 4300 : 3800);
  }
  function finish() {
    const inside = P.filter(p => p.ok), shut = P.filter(p => !p.ok), names = l => l.map(p => p.n).join(' and ').replace(/ and (?=.* and )/g, ', ');
    inside.forEach(p => to(p, 'events')); auto = false; labels();
    say((inside.length ? `The queue is empty. ${names(inside)} can use every room, and ${inside.length > 1 ? 'meet' : 'goes'} at the event.` : 'The queue is empty, and nobody got in.').replace('goes at', 'goes to')
      + (shut.length ? ` ${names(shut)} still ${shut.length > 1 ? 'have only their own profiles' : 'has only a profile'}.` : ''));
  }
  const start = a => { reset(); auto = a; due = false; call(); };
  // A press takes over from the show. A next visitor already on the way still comes.
  const mine = f => () => { due = false; auto = false; if (cur >= 0) drop(); f(); labels(); };
  play.addEventListener('click', () => {
    due = false;
    if (calm.matches) { drop(); if (cur >= 0) judge(), drop(); else if (at >= P.length) { if (P[0].in === 'events' || !P.some(p => p.ok)) { reset(); call(); } else finish(); } else call(); } else if (auto) mine(() => {})(); else start(true);
  });
  $('#gnew').addEventListener('click', () => start(false));
  $('#gtry').addEventListener('click', mine(knock)); yes.addEventListener('click', mine(() => decide(true))); no.addEventListener('click', mine(() => decide(false)));

  const measure = () => { k = house.clientWidth / 600; gate.style.setProperty('--k', k); P.forEach(p => { p.an?.cancel(); p.el.style.transform = css(p.xy); }); };
  // Opens on the end of the evening, before the first showing.
  still = true; k = house.clientWidth / 600; reset(); P.forEach(() => { call(); judge(); }); drop(); finish(); measure(); still = calm.matches;
  let w0 = house.clientWidth; new ResizeObserver(() => { if (house.clientWidth !== w0) { w0 = house.clientWidth; measure(); } }).observe(house);
  seen(gate, v => { visible = v; if (!v) return; if (due) start(true); else if (job) later(job, 500); }, { threshold: .55 });
}

/* ---------- WPOS: 24 fans, two warehouses, one till ---------- */
{
  const PRICE = 3200, PART = 5000, GY = 247, Y0 = 88; // GY: the ground, for a carton's top edge. Y0: the top of the picture
  const depot = $('#depot'), goods = $('.goods', depot), yard = $('.yard', depot), lnEl = $('.ln', depot), lorry = $('.lorry', depot), cust = $('.cust', depot);
  const [play, cutB, signEl] = ['#poplay', '#pocut', '#posign'].map(s => $(s));
  const set = (el, v) => { if (el.textContent !== v) el.textContent = v; }, tk = n => (n < 0 ? '-' : '') + '৳' + Math.abs(n).toLocaleString('en-US'), many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const say = t => set($('#posay'), t);
  const PLACE = {
    w1: { cap: 16, at: i => [109 + i % 4 * 34, 246 - 29 * (i / 4 | 0) - (i > 3 ? 3 : 0)] },
    w2: { cap: 12, at: i => [273 + i % 3 * 34, 246 - 29 * (i / 3 | 0) - (i > 2 ? 3 : 0)] },
    shop: { cap: 9, at: i => [402 + i % 3 * 34, 246 - 29 * (i / 3 | 0) - (i > 2 ? 3 : 0)] },
  };
  const boxes = Array.from({ length: 24 }, () => { const el = document.createElement('i'); el.className = 'bx'; goods.insertBefore(el, cust); return { el, xy: [40, GY] }; });
  let k = 1, y1 = 0, gen = 0, run = 0, still = calm.matches, joined = true, forged = false, visible = false, due = !calm.matches, next = 0, wake = [];
  let held, out, books, wait, slips; // what is where, what has left, what the server knows, what waits on the till
  const css = ([x, y]) => `translate(${(x * k).toFixed(1)}px,${((y - Y0) * k).toFixed(1)}px)`;
  const total = () => held.w1.length + held.w2.length + held.shop.length;

  function go(b, pts, ms, delay = 0) {
    let from = b.xy;
    if (b.an?.playState === 'running') { const m = new DOMMatrix(getComputedStyle(b.el).transform); from = [m.m41 / k, m.m42 / k + Y0]; }
    b.an?.cancel();
    b.xy = pts[pts.length - 1]; b.el.style.transform = css(b.xy); b.el.style.opacity = 1;
    if (still) return Promise.resolve();
    const all = [from, ...pts], L = [0];
    for (let i = 1; i < all.length; i++) L.push(L[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
    const len = L[L.length - 1] || 1;
    b.an = b.el.animate(all.map((p, i) => ({ transform: css(p), offset: L[i] / len })), { duration: ms, delay, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'backwards' });
    return b.an.finished.catch(() => {});
  }
  const ghost = (el, frames, ms) => { if (!still) { el.style.visibility = 'visible'; el.getAnimations().forEach(a => a.cancel()); el.animate(frames, { duration: ms, fill: 'backwards' }).finished.then(() => { el.style.visibility = 'hidden'; }, () => {}); } };
  const put = (b, where) => { const l = held[where]; l.push(b); return PLACE[where].at(l.length - 1); };
  const book = (d, my) => { if (my !== gen) return; for (const i in d) books[i] += d[i]; paint(); };

  function paint() {
    const n = wait.length;
    for (const i of ['w1', 'w2', 'shop']) set($('#b' + i), String(books[i]));
    set($('#bcash'), tk(books.cash)); set($('#bchq'), tk(books.chq)); set($('#bdue'), books.chq ? 'dated 30 January' : 'none');
    set($('#bksay'), n ? `${many(n, 'sale')} behind` : 'up to date');
    set($('#lnsay'), !joined ? (n ? `Line cut. ${many(n, 'sale')} kept on the till.` : 'Line cut. Nothing is waiting yet.') : 'The till and the server are joined.');
    set(cutB, joined ? 'Cut the line' : 'Join the line');
    set(signEl, forged ? 'Closed' : 'Shop');
    depot.classList.toggle('cut', !joined); depot.classList.toggle('late', n > 0); depot.classList.toggle('shut2', forged);
  }
  // Slips are drawn in pixels, because the strip under the picture does not scale.
  const px = (x, y) => `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  const TILL = () => px(532 * k - 8, (210 - Y0) * k), REST = i => px(532 * k - 34 - Math.min(i, 4) * 19, y1 + 13), DOWN = () => px(532 * k - 8, y1 + 48);
  function ring(d, delay) { // one sale or refund, on paper
    const my = gen, el = document.createElement('i'); el.className = 'slip'; goods.append(el);
    if (!joined) {
      const i = wait.length; wait.push({ d, el }); el.style.transform = REST(i);
      if (!still) el.animate([{ transform: TILL(), opacity: 0 }, { transform: TILL(), opacity: 1, offset: .15 }, { transform: REST(i) }], { duration: 650, delay, easing: 'ease-in-out', fill: 'backwards' });
      return paint();
    }
    drop(el, d, my, TILL(), delay);
  }
  function drop(el, d, my, from, delay) {
    el.style.transform = DOWN();
    const end = () => { el.remove(); book(d, my); };
    if (still) return end();
    const mid = px(532 * k - 8, y1 + 4);
    el.getAnimations().forEach(a => a.cancel());
    el.animate([{ transform: from }, { transform: mid, offset: .55 }, { transform: DOWN(), opacity: 1, offset: .92 }, { transform: DOWN(), opacity: 0 }], { duration: 700, delay, easing: 'ease-in', fill: 'backwards' }).finished.then(end, () => {});
  }

  function clear() {
    gen++; joined = true; held = { w1: [], w2: [], shop: [] }; out = []; books = { w1: 0, w2: 0, shop: 0, cash: 0, chq: 0 }; wait = [];
    $$('.slip', goods).forEach(e => e.remove());
    boxes.forEach(b => { b.an?.cancel(); b.xy = [40, GY]; b.el.style.opacity = 0; b.el.style.transform = css(b.xy); });
    paint();
  }
  const NO = () => forged && (say('The software will not start with a changed licence. Put the 3 back first.'), true);
  function deliver(list) {
    const my = gen, n = list.length, first = Math.ceil(n * 14 / 24);
    ghost(lorry, [{ transform: css([-118, 206]) }, { transform: css([-14, 206]), offset: .2 }, { transform: css([-14, 206]), offset: .78 }, { transform: css([-118, 206]) }], 3600);
    list.forEach((b, i) => {
      const w = i < first ? 'w1' : 'w2', to = put(b, w);
      b.an?.cancel(); b.xy = [62, 226];
      go(b, [[96, GY], [to[0], GY], to], 900, 800 + i * 70).then(() => book({ [w]: 1 }, my));
      if (!still) b.el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 800 + i * 70 });
    });
    say(`A lorry brings ${many(n, 'ceiling fan')}. The purchase is booked in: ${first} to warehouse 1 and ${n - first} to warehouse 2.`);
  }
  function restock(from) {
    if (!total() || (!held.w1.length && !held.w2.length)) { const l = out.splice(0); return l.length ? deliver(l.map(o => o.b)) : say('Both warehouses are empty.'); }
    from ??= held.w2.length ? 'w2' : 'w1';
    const n = Math.min(6, PLACE.shop.cap - held.shop.length, held[from].length), my = gen;
    if (!n) return say('The shop shelf is full. Sell something first.');
    for (let i = 0; i < n; i++) {
      const b = held[from].pop(), to = put(b, 'shop');
      go(b, [[b.xy[0], GY], [to[0], GY], to], 1100, i * 110).then(() => book({ [from]: -1, shop: 1 }, my));
    }
    say(`${many(n, 'fan')} ${n === 1 ? 'moves' : 'move'} from warehouse ${from[1]} to the shop. Nothing is bought or sold, so the total is still ${total()}.`);
  }
  const visit = ms => ghost(cust, [{ transform: css([606, 210]) }, { transform: css([570, 210]), offset: .25 }, { transform: css([570, 210]), offset: .7 }, { transform: css([606, 210]) }], ms);
  function sell(n) {
    if (NO()) return;
    const have = held.shop.length;
    if (have < n) return say(have ? `The builder wants four, and the shelf has ${have}. Restock the shop first.` : 'The shelf is empty. Restock the shop first.');
    visit(2000);
    for (let i = 0; i < n; i++) { const b = held.shop.pop(); out.push({ b, cash: n === 1 }); go(b, [[516, 212], [630, 226]], 900, 450 + i * 130); }
    const due = n * PRICE - PART;
    ring(n === 1 ? { shop: -1, cash: PRICE } : { shop: -n, cash: PART, chq: due }, 700);
    say(n === 1
      ? joined ? `One fan sold for ${tk(PRICE)} in cash. Stock and cash change together.` : 'One fan sold with the line cut. The sale is kept on the till.'
      : `A builder takes four: ${tk(PART)} in cash now, and a cheque for ${tk(due)} dated 30 January.${joined ? '' : ' The line is still cut.'}`);
  }
  function back() {
    if (NO()) return;
    const i = out.findLastIndex(o => o.cash);
    if (i < 0) return say('No cash sale to take back yet. Sell a fan first.');
    if (held.shop.length >= PLACE.shop.cap) return say('The shop shelf is full. Sell something first.');
    const { b } = out.splice(i, 1)[0], to = put(b, 'shop');
    visit(2000); go(b, [[516, 212], to], 1000, 450); ring({ shop: 1, cash: -PRICE }, 700);
    say(`A customer brings one back. The fan returns to the shelf, and ${tk(PRICE)} goes back to the customer.`);
  }
  const tell = t => set($('#cutsay'), t);
  function line(on) {
    joined = on; const list = on ? wait.splice(0) : [], my = gen;
    if (on) list.forEach(({ d, el }, i) => drop(el, d, my, REST(i), i * 420));
    paint();
    tell(on ? 'Every sale goes straight to the server.' : 'The till sells on its own. The books on the server fall behind.');
    if (on && list.length) { say(`The line is back, and ${many(list.length, 'waiting sale')} ${list.length === 1 ? 'goes' : 'go'} to the server. The books match the shelf again.`); }
    else say(on ? 'The line is back. Nothing was waiting.' : 'The line to the server is cut. Try selling a fan.');
  }

  // The first showing walks through one day of the shop, then leaves it to the visitor.
  const STORY = [[() => deliver(boxes), 5200], [() => restock('w2'), 3600], [() => sell(1), 3400], [() => line(false), 2300], [() => sell(1), 2900], [() => sell(4), 4300], [() => line(true), 4600], [back, 0]];
  const label = () => set(play, calm.matches ? 'Next step' : run ? 'Stop' : 'Play the story');
  const rest = ms => new Promise(r => setTimeout(() => visible ? r() : wake.push(r), ms));
  let token = 0;
  const halt = () => { token++; run = 0; due = false; label(); };
  async function story() {
    const my = ++token; run = 1; due = false; label(); clear(); if (forged) forge();
    for (const [f, ms] of STORY) { f(); if (ms) await rest(ms); if (my !== token) return; }
    run = 0; label();
  }
  const act = f => () => { halt(); f(); };
  play.addEventListener('click', () => {
    if (calm.matches) { if (next >= STORY.length) next = 0; if (!next) clear(); STORY[next++][0](); } else if (run) halt(); else story();
  });
  $('#pomove').addEventListener('click', act(() => restock()));
  $('#posell').addEventListener('click', act(() => sell(1)));
  $('#pofour').addEventListener('click', act(() => sell(4)));
  $('#poback').addEventListener('click', act(back));
  cutB.addEventListener('click', act(() => line(!joined)));

  /* The signed licence, checked for real */
  const KEY = 'DkOkW1cKiBAQa6M3klid8Wa+hp9h02yhuXHG9C/u028=', SIG = 'QbAhbGWeKKIPYBD5Uh5s64ilVxdyLfvHTVB5gCafJ1QCfsrcRjp7BzfboMFdiwJFvPuwJDGgKn9Z01cSZuGCCg==';
  const stamp = $('#stamp'), raw = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  let key, seq = 0, seats = 3, was = null;
  async function check() {
    const my = ++seq; let good;
    try {
      key ??= await crypto.subtle.importKey('raw', raw(KEY), 'Ed25519', false, ['verify']);
      good = await crypto.subtle.verify('Ed25519', key, raw(SIG), new TextEncoder().encode(`{"customer":"Sample Store","terminals":${seats},"valid_until":"2027-12-31"}`));
    } catch { stamp.textContent = 'This browser cannot check Ed25519 signatures'; return; }
    if (my !== seq) return;
    forged = !good; paint();
    stamp.textContent = good ? 'Signature valid' : 'Forged. It will not start'; stamp.classList.toggle('no', !good);
    if (was !== null && was !== good) { stamp.classList.remove('hit'); void stamp.offsetWidth; stamp.classList.add('hit'); }
    was = good;
  }
  function forge() { seats = seats === 3 ? 30 : 3; $('#licn').textContent = seats; $('#forge').textContent = seats === 3 ? 'Change it to 30' : 'Put the 3 back'; return check(); }
  $('#forge').addEventListener('click', act(() => forge().then(() => say(forged ? 'One changed figure breaks the signature, so the shop stays closed.' : 'The licence is as it was signed, and the shop is open.'))));

  const measure = () => {
    k = yard.clientWidth / 600; y1 = lnEl.offsetTop; depot.style.setProperty('--k', k);
    boxes.forEach(b => { b.an?.finish(); b.el.style.transform = css(b.xy); }); wait.forEach((w, i) => { w.el.style.transform = REST(i); });
  };
  // Opens on the finished day; the story then starts from the lorry.
  still = true; k = yard.clientWidth / 600; y1 = lnEl.offsetTop; clear(); STORY.forEach(([f]) => f()); next = STORY.length; measure(); label();
  Promise.resolve().then(() => { still = calm.matches; });
  tell('Every sale goes straight to the server.'); check();
  let w0 = yard.clientWidth; new ResizeObserver(() => { if (yard.clientWidth !== w0) { w0 = yard.clientWidth; measure(); } }).observe(yard);
  seen(depot, v => { visible = v; if (!v) return; wake.splice(0).forEach(r => r()); if (due) story(); }, { threshold: .55 });
}

/* ---------- Seven years of evening peaks ---------- */
{
  const box = $('#chart'), cv = $('canvas', box), cur = $('.cur', box), dot = $('b', cur), scrub = $('#scrub'), evs = $('#evs');
  const EV = [
    ['2024-05-27', 'Cyclone Remal', 'The lowest evening peak in the data, the day after Cyclone Remal came ashore.'],
    ['2022-10-24', 'Cyclone Sitrang', 'Second lowest: Cyclone Sitrang reached the coast that evening.'],
    ['2020-05-20', 'Cyclone Amphan', 'Third lowest: Cyclone Amphan made landfall.'],
    ['2023-11-17', 'Cyclone Midhili', 'Fourth lowest: Cyclone Midhili made landfall.'],
    ['2022-10-04', 'Grid failure', 'The national grid failed that afternoon and most of the country went dark.'],
    ['2026-06-28', 'Highest peak', 'The highest evening peak in the data.'],
  ];
  const SKIP = '2022-04-03', TOP = 20000, DAY = 864e5, fmt = n => Math.round(n).toLocaleString('en-US');
  const nice = d => new Date(d + 'T00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  let rows = [], t0, N, W, H, base, at = -1, byDay = [];
  const x = i => i / (N - 1) * W, y = v => 22 + (1 - v / TOP) * (base - 22);
  function draw() {
    if (!rows.length) return;
    const dpr = Math.min(devicePixelRatio || 1, 2.5), c = cv.getContext('2d'), css = getComputedStyle(box);
    const ink = css.getPropertyValue('--ink').trim(), area = css.getPropertyValue('--area').trim(), red = css.getPropertyValue('--red').trim(), bg = css.getPropertyValue('--must').trim();
    cv.width = W * dpr; cv.height = H * dpr; c.scale(dpr, dpr); c.clearRect(0, 0, W, H);
    c.fillStyle = area; c.beginPath(); let openAt = null, lastX = 0;
    const shut = () => { if (openAt !== null) { c.lineTo(lastX, base); c.lineTo(openAt, base); c.closePath(); openAt = null; } };
    const step = Math.max(1, W / N);
    for (let i = 0; i < N; i++) { const r = byDay[i]; if (!r || !r.peak) { if (!r || openAt === null || !byDay[i + 1]?.peak) shut(); continue; }
      const X = x(i), Y = y(r.peak); if (openAt === null) { openAt = X; c.moveTo(X, base); } c.lineTo(X, Y); lastX = X + step; }
    shut(); c.fill();
    c.fillStyle = red;
    for (let i = 0; i < N; i++) { const r = byDay[i]; if (r?.shed && r.date !== SKIP) c.fillRect(x(i), base + 4, Math.max(1.2, W / N), r.shed / TOP * (base - 22) * 2.4 > H - base - 26 ? H - base - 26 : r.shed / TOP * (base - 22) * 2.4); }
    c.font = '600 14px "Anek Latin",sans-serif'; c.textBaseline = 'bottom';
    for (const g of [5000, 10000, 15000]) { c.strokeStyle = bg; c.globalAlpha = .4; c.beginPath(); c.moveTo(0, y(g)); c.lineTo(W, y(g)); c.lineWidth = 1; c.stroke(); c.globalAlpha = 1; }
    c.fillStyle = ink; c.fillText('20,000 MW', 0, 18);
    c.fillStyle = bg; for (const g of [5000]) c.fillText(fmt(g) + ' MW', 6, y(g) + 18);
    c.fillStyle = ink; c.textBaseline = 'alphabetic';
    for (let Y = 2020; Y <= 2026; Y++) { const i = (Date.UTC(Y, 0, 1) - t0) / DAY, X = x(i); c.fillRect(X, base, 1.5, 9); if ((W > 520 || Y % 2 === 0) && X + 38 < W) c.fillText(Y, X + 5, H - 3); }
    c.fillStyle = red; EV.forEach(([d]) => { const i = (Date.parse(d) - t0) / DAY, r = byDay[i]; if (!r) return; c.beginPath(); c.arc(x(i), y(r.peak), 5, 0, 7); c.fill(); c.lineWidth = 2; c.strokeStyle = bg; c.stroke(); });
  }
  function go(i) {
    i = Math.max(0, Math.min(N - 1, Math.round(i)));
    for (let k = 0; k < 12; k++) { if (byDay[i + k]?.peak) { i += k; break; } if (byDay[i - k]?.peak) { i -= k; break; } }
    const r = byDay[i]; if (!r || i === at) return; at = i;
    cur.style.transform = `translateX(${x(i)}px)`; dot.style.transform = `translateY(${y(r.peak)}px)`;
    const e = EV.find(v => v[0] === r.date);
    $('#mw').textContent = fmt(r.peak); $('#dt').textContent = nice(r.date); $('#ev').textContent = e ? e[2] : r.date === SKIP ? 'The report prints 6,041 MW of load shedding, but supply met demand.' : '';
    $('#gen').textContent = r.gen ? fmt(r.gen) + ' MW' : 'not given';
    const old = r.date < '2024-12-31'; $('#shl').textContent = old ? 'Load shed' : 'Unserved';
    $('#shed').textContent = old ? (r.shed === null ? 'not given' : fmt(r.shed) + ' MW') : (r.uns === null ? 'not given' : r.uns.toFixed(1) + ' MkWh');
    $('.tmp').hidden = r.t === null; $('#tmp').textContent = r.t + ' °C';
    scrub.value = i; scrub.setAttribute('aria-valuetext', `${nice(r.date)}, ${fmt(r.peak)} megawatts`);
    [...evs.children].forEach((b, k) => b.setAttribute('aria-pressed', String(EV[k][0] === r.date)));
  }
  const size = () => { W = box.clientWidth; H = box.clientHeight; base = H - 78; draw(); const k = at; at = -1; if (k >= 0) go(k); };
  fetch('/home/power.csv').then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => {
    const n = v => v === '' || v === undefined ? null : +v;
    rows = t.trim().split('\n').slice(1).map(l => { const c = l.trim().split(','); return { date: c[0], peak: n(c[1]), gen: n(c[2]), shed: n(c[3]), uns: n(c[4]), t: n(c[5]) }; });
    t0 = Date.parse(rows[0].date); N = (Date.parse(rows[rows.length - 1].date) - t0) / DAY + 1;
    rows.forEach(r => byDay[(Date.parse(r.date) - t0) / DAY] = r); scrub.max = N - 1;
    EV.forEach(([d, name]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = name; b.addEventListener('click', () => go((Date.parse(d) - t0) / DAY)); evs.append(b); });
    size(); go((Date.parse(EV[0][0]) - t0) / DAY);
    const ro = new ResizeObserver(size); ro.observe(box); document.fonts?.ready.then(draw); onPower.push(draw);
    let left = 0, held = false, want = null;
    const drag = e => { if (want === null) requestAnimationFrame(() => { go(want); want = null; }); want = (e.clientX - left) / W * (N - 1); };
    box.addEventListener('pointerdown', e => { left = box.getBoundingClientRect().left; held = true; if (e.pointerType === 'mouse') box.setPointerCapture(e.pointerId); drag(e); });
    box.addEventListener('pointerenter', () => { left = box.getBoundingClientRect().left; });
    box.addEventListener('pointermove', e => { if (held || e.pointerType === 'mouse') drag(e); });
    for (const n of ['pointerup', 'pointercancel']) box.addEventListener(n, () => held = false);
    scrub.addEventListener('input', () => { const v = +scrub.value; go(v); });
  }).catch(() => { box.style.height = 'auto'; box.textContent = 'The chart data did not load. Reload the page to try again.'; });
}

/* ---------- Home: windows light one by one ---------- */
{
  const home = $('.home');
  $$('.win,.dropw', home).forEach(w => { const x = +(w.getAttribute('x') || w.getAttribute('d').match(/M([\d.]+)/)[1]); w.style.transitionDelay = `${100 + x * .72}ms`; });
  seen(home, v => home.classList.toggle('lit', v), { threshold: .82 });
  // The line above the houses runs from the first drop to the last. Where the window cuts the village off in the middle of
  // a house, it runs on to the edge towards that house. The wire from above joins it in between.
  const line = $('.svc', home), drops = $$('.dropw', home).map(d => [+d.getAttribute('d').match(/M([\d.]+)/)[1], +d.dataset.h]);
  const lay = () => {
    const W = home.clientWidth, s = Math.max(W / 1600, home.clientHeight / 400), px = x => (x - 800) * s + W / 2, half = 1.25 * s;
    const shown = drops.filter(([x, h]) => px(x + h) > 0 && px(x - h) < W); if (!shown.length) return;
    const corner = $('.last .wire').offsetLeft + 24, first = px(shown[0][0]), last = px(shown.at(-1)[0]);
    const from = Math.max(0, Math.min(corner - 2, first - half)), to = Math.min(W, Math.max(corner + 2, last + half));
    line.style.cssText = `--a:${from.toFixed(1)}px;--b:${(W - to).toFixed(1)}px;--o:${(corner - from).toFixed(1)}px`;
  };
  new ResizeObserver(lay).observe(home);
  const b = $('#copy'); b.addEventListener('click', () => navigator.clipboard.writeText($('.mail a').textContent).then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Select the address above'; }).then(() => setTimeout(() => b.textContent = 'Copy the address', 2200)));
}
}
