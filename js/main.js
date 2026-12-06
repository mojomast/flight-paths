/* FLIGHT PATHS — interactions. No dependencies. Honours prefers-reduced-motion. */
import { LOOP, METHODS, LANES, CARDS, SHIPPED, REPLAY, RULES } from './data.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sleep = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
const COLORS = { honey: '#F0B86E', mint: '#54D3A1', red: '#F2706B' };

/* ---------------- Hive canvas: hex lattice + bees on flight paths ---------------- */
function hive() {
  const c = $('#hive'), ctx = c.getContext('2d');
  let w, h, dpr, hexes = [], bees = [], mouse = { x: -999, y: -999 }, raf = 0, t0 = performance.now();
  const R = 34;
  function layout() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = c.width = Math.floor(innerWidth * dpr); h = c.height = Math.floor(innerHeight * dpr);
    hexes = [];
    const r = R * dpr, dx = r * Math.sqrt(3), dy = r * 1.5;
    for (let row = -1, y = 0; y < h + r * 2; row++, y = row * dy) for (let col = -1; col * dx < w + dx; col++) hexes.push([col * dx + (row % 2 ? dx / 2 : 0), y]);
    const n = Math.round(Math.min(46, (innerWidth * innerHeight) / 32000));
    bees = Array.from({ length: n }, () => spawn());
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function spawn() {
    const a = hexes[(Math.random() * hexes.length) | 0], b = hexes[(Math.random() * hexes.length) | 0];
    const mx = (a[0] + b[0]) / 2 + rnd(-200, 200) * dpr, my = (a[1] + b[1]) / 2 + rnd(-200, 200) * dpr;
    return { a, b, m: [mx, my], t: Math.random(), s: rnd(0.0008, 0.0022), col: Math.random() < 0.78 ? '240,184,110' : '84,211,161', trail: [] };
  }
  const q = (p, t) => { const u = 1 - t; return [u * u * p.a[0] + 2 * u * t * p.m[0] + t * t * p.b[0], u * u * p.a[1] + 2 * u * t * p.m[1] + t * t * p.b[1]]; };
  function hexPath(x, y, r) { ctx.beginPath(); for (let i = 0; i < 6; i++) { const ang = Math.PI / 3 * i + Math.PI / 6; ctx[i ? 'lineTo' : 'moveTo'](x + r * Math.cos(ang), y + r * Math.sin(ang)); } ctx.closePath(); }
  function frame(now) {
    const dt = Math.min(50, now - t0); t0 = now;
    ctx.clearRect(0, 0, w, h);
    const r = R * dpr, scrollShift = (scrollY * 0.15 * dpr) % (r * 3);
    ctx.lineWidth = 1 * dpr;
    for (const [x, y0] of hexes) {
      const y = y0 - scrollShift;
      const d = Math.hypot(x - mouse.x, y - mouse.y), glow = Math.max(0, 1 - d / (220 * dpr));
      hexPath(x, y, r - 2 * dpr);
      ctx.strokeStyle = glow > 0 ? `rgba(240,184,110,${0.05 + glow * 0.35})` : 'rgba(36,50,66,0.35)';
      ctx.stroke();
      if (glow > 0.55) { ctx.fillStyle = `rgba(240,184,110,${(glow - 0.55) * 0.12})`; ctx.fill(); }
    }
    for (const b of bees) {
      b.t += b.s * dt; if (b.t >= 1) Object.assign(b, spawn(), { t: 0, trail: [] });
      const p = q(b, b.t); b.trail.push(p); if (b.trail.length > 26) b.trail.shift();
      for (let i = 1; i < b.trail.length; i++) {
        ctx.strokeStyle = `rgba(${b.col},${(i / b.trail.length) * 0.45})`; ctx.lineWidth = (i / b.trail.length) * 2 * dpr;
        ctx.beginPath(); ctx.moveTo(b.trail[i - 1][0], b.trail[i - 1][1] - scrollShift); ctx.lineTo(b.trail[i][0], b.trail[i][1] - scrollShift); ctx.stroke();
      }
      const flick = 0.6 + 0.4 * Math.sin(now / 40 + b.t * 50);
      ctx.fillStyle = `rgba(${b.col},0.95)`; ctx.shadowColor = `rgba(${b.col},1)`; ctx.shadowBlur = 10 * dpr;
      ctx.beginPath(); ctx.arc(p[0], p[1] - scrollShift, 2.2 * dpr, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = `rgba(230,237,245,${0.35 * flick})`;
      ctx.beginPath(); ctx.ellipse(p[0] - 2 * dpr, p[1] - scrollShift - 2.5 * dpr, 2.6 * dpr, 1.2 * dpr, -0.6, 0, Math.PI * 2); ctx.ellipse(p[0] + 2 * dpr, p[1] - scrollShift - 2.5 * dpr, 2.6 * dpr, 1.2 * dpr, 0.6, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduced && !document.hidden) raf = requestAnimationFrame(frame);
  }
  layout();
  addEventListener('resize', () => { cancelAnimationFrame(raf); layout(); raf = requestAnimationFrame(frame); });
  addEventListener('pointermove', (e) => { mouse = { x: e.clientX * dpr, y: e.clientY * dpr }; });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !reduced) { t0 = performance.now(); raf = requestAnimationFrame(frame); } });
  raf = requestAnimationFrame(frame);
}

/* ---------------- Hero letters, reveal, progress, spy, tilt ---------------- */
function chrome() {
  $$('.hero-title .split').forEach((el, k) => { el.innerHTML = [...el.textContent].map((ch, i) => `<span style="--i:${i + k * 6}" aria-hidden="true">${ch}</span>`).join(''); });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  $$('.reveal').forEach((el) => io.observe(el));
  const bar = $('.progress span');
  const onScroll = () => bar.style.setProperty('--p', (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4));
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const id = e.target.dataset.section;
    $$('[data-spy]').forEach((a) => a.classList.toggle('on', a.dataset.spy === id));
    $$('.topnav a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${id}`));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('[data-section]').forEach((s) => spy.observe(s));
  if (!reduced && matchMedia('(pointer: fine)').matches) $$('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; el.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`; });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

/* ---------------- The loop graph ---------------- */
function loop() {
  const svg = $('#loop-graph'), NS = 'http://www.w3.org/2000/svg';
  const hexPts = (x, y, r) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * 0.92 * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const edges = LOOP.map((n, i) => { const m = LOOP[(i + 1) % LOOP.length]; const cx = (n.x + m.x) / 2 + (m.y - n.y) * 0.18, cy = (n.y + m.y) / 2 - (m.x - n.x) * 0.18; return `M${n.x} ${n.y} Q${cx} ${cy} ${m.x} ${m.y}`; });
  svg.innerHTML = `<defs><linearGradient id="edgeGrad" x1="0" x2="1"><stop offset="0" stop-color="#F0B86E"/><stop offset="1" stop-color="#54D3A1"/></linearGradient></defs>
    ${edges.map((d, i) => `<path class="edge" d="${d}"/><path class="edge-glow" id="e${i}" d="${d}"/>`).join('')}
    <text x="370" y="215" text-anchor="middle" style="font:600 11px 'Geist Mono',monospace;fill:#93A4B8;letter-spacing:.2em">EVERY CARD · EVERY TIME</text>
    ${LOOP.map((n) => `<g class="node" tabindex="0" role="button" data-id="${n.id}" style="--c:${COLORS[n.color]}" aria-label="${esc(n.label)}: ${esc(n.role)}"><polygon class="hex" points="${hexPts(n.x, n.y, 62)}"/><text x="${n.x}" y="${n.y + 2}" text-anchor="middle">${esc(n.label)}</text><text class="role" x="${n.x}" y="${n.y + 20}" text-anchor="middle">${esc(n.role)}</text></g>`).join('')}
    <circle class="packet" r="7" cx="-50" cy="-50"/>`;
  const show = (id) => { const n = LOOP.find((x) => x.id === id); $$('.node', svg).forEach((g) => g.classList.toggle('on', g.dataset.id === id)); $('#ld-role').textContent = n.role; $('#ld-name').textContent = n.label; $('#ld-text').textContent = n.text; };
  $$('.node', svg).forEach((g) => { g.addEventListener('click', () => show(g.dataset.id)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(g.dataset.id); } }); g.addEventListener('mouseenter', () => show(g.dataset.id)); });
  show('kyle');
  const packet = $('.packet', svg); let running = false;
  $('#loop-run').addEventListener('click', async () => {
    if (running) return; running = true;
    for (let i = 0; i < LOOP.length; i++) {
      const g = $(`.node[data-id="${LOOP[i].id}"]`, svg); show(LOOP[i].id); g.classList.add('lit'); await sleep(700); g.classList.remove('lit');
      const path = $(`#e${i}`, svg), len = path.getTotalLength();
      if (reduced) continue;
      await new Promise((res) => { const st = performance.now(); const step = (now) => { const k = Math.min(1, (now - st) / 650); const p = path.getPointAtLength(len * k); packet.setAttribute('cx', p.x); packet.setAttribute('cy', p.y); k < 1 ? requestAnimationFrame(step) : res(); }; requestAnimationFrame(step); });
    }
    packet.setAttribute('cx', -50); show('ship'); running = false;
  });
}

/* ---------------- Methods scrollytelling ---------------- */
function methods() {
  const stage = $('#stage'), steps = $('#method-steps');
  stage.innerHTML = METHODS.map((m, i) => `<img src="./img/${m.img}.webp" alt="" width="1152" height="864" loading="${i ? 'lazy' : 'eager'}" data-m="${m.id}"${i ? '' : ' class="on"'}/>`).join('');
  steps.innerHTML = METHODS.map((m) => `<article class="step" data-m="${m.id}" data-n="${m.n}">
    <div class="step-img"><img src="./img/${m.img}.webp" alt="" width="1152" height="864" loading="lazy"/></div>
    <p class="num">METHOD ${m.n}</p><h3>${esc(m.title)}</h3><p class="rule">${esc(m.rule)}</p><p class="body">${esc(m.body)}</p>
    <p class="proof-label">From the record</p><ul class="proof">${m.proof.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></article>`).join('');
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const id = e.target.dataset.m;
    $$('.step', steps).forEach((s) => s.classList.toggle('on', s === e.target));
    $$('img', stage).forEach((im) => im.classList.toggle('on', im.dataset.m === id));
    $('#stage-n').textContent = e.target.dataset.n;
  }), { rootMargin: '-40% 0px -45% 0px' });
  $$('.step', steps).forEach((s) => io.observe(s));
  $('.step', steps).classList.add('on');
}

/* ---------------- Lanes ---------------- */
function lanes() {
  $('#lane-board').innerHTML = LANES.map((l) => `<div class="lane" data-lane="${l.id}" style="--c:${COLORS[l.color]}"><span class="share">${esc(l.share)}</span><h3>${esc(l.name)}</h3><p class="model">${esc(l.model)}</p><p>${esc(l.desc)}</p><div class="slot"></div></div>`).join('');
  $('#card-deck').innerHTML = CARDS.map((c, i) => `<button type="button" class="deck-card" data-i="${i}">${esc(c.label)}</button>`).join('');
  $$('.deck-card').forEach((b) => b.addEventListener('click', () => {
    const c = CARDS[b.dataset.i];
    $$('.deck-card').forEach((x) => x.classList.toggle('on', x === b));
    $$('.lane').forEach((l) => { const hit = l.dataset.lane === c.lane; l.classList.toggle('hit', hit); $('.slot', l).innerHTML = hit ? `<span class="token">${esc(c.label)}</span>` : ''; });
    $('#lane-why').textContent = c.why;
  }));
}

/* ---------------- Gate simulator ---------------- */
function gate() {
  const log = $('#gate-log'), term = $('#gate .term'), line = $('#gate-line');
  const say = (html) => { log.innerHTML = html; };
  const fail = (msg) => { say(msg); term.classList.remove('shake'); void term.offsetWidth; term.classList.add('shake'); line.className = 'bad'; line.textContent = '✕ typed approval line'; };
  say('<span class="h">waiting:</span> merge needs a typed line from Kyle.');
  $('#gate-click').addEventListener('click', () => fail('<span class="r">refused:</span> a click is never approval.\nOnly a typed yes in chat approves a side effect.'));
  $('#gate-green').addEventListener('click', () => fail('<span class="r">refused:</span> green checks alone are not enough.\nEvery merge needs Kyle’s own typed “Kyle:” line.'));
  $('#gate-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#gate-input').value.trim();
    if (!/^kyle:/i.test(v)) return fail(`<span class="r">refused:</span> “${esc(v || '(empty)')}” is not a Kyle: line.\nThe line has to start with “Kyle:”.`);
    if (/force|--force|-f\b/i.test(v)) return fail('<span class="r">refused:</span> force-pushes are never allowed, even with a yes.');
    if (!/\b(yes|approved?|merge|go|ok)\b/i.test(v)) return fail('<span class="r">held:</span> that line doesn’t say yes. Silence and maybes are a no.');
    line.className = 'ok'; line.textContent = '✓ typed approval line';
    term.classList.add('pass');
    say(`<span class="g">accepted:</span> ${esc(v)}\n→ merging on a normal push (no force)\n→ gitleaks re-run: no leaks\n→ <span class="g">merged.</span> Tag, release and deploy each need their own yes.`);
  });
}

/* ---------------- Replay terminal ---------------- */
function replay() {
  const ol = $('#replay-lines'); let gen = 0;
  async function run() {
    const my = ++gen; ol.innerHTML = '';
    for (const [kind, who, what] of REPLAY) {
      if (my !== gen) return;
      const li = document.createElement('li'); li.className = kind;
      li.innerHTML = `<span class="who">${esc(who)}</span><span class="what"></span>`; ol.append(li);
      const span = $('.what', li);
      if (reduced || kind === 'out' || kind === 'ok') span.textContent = what;
      else for (let i = 1; i <= what.length; i += 2) { if (my !== gen) return; span.innerHTML = esc(what.slice(0, i)) + '<i class="caret"></i>'; await sleep(14); }
      span.textContent = what;
      await sleep(kind === 'user' ? 650 : 320);
    }
    if (my === gen) ol.lastElementChild.querySelector('.what').insertAdjacentHTML('beforeend', ' <i class="caret"></i>');
  }
  let started = false;
  new IntersectionObserver((es) => { if (es[0].isIntersecting && !started) { started = true; run(); } }, { threshold: 0.3 }).observe(ol);
  $('#replay-btn').addEventListener('click', run);
}

/* ---------------- Timeline ---------------- */
function timeline() {
  const tl = $('#timeline');
  const fmt = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  tl.innerHTML = SHIPPED.map((s, i) => `<li class="tl-item${i === SHIPPED.length - 1 ? ' today' : ''}"><span class="tag">${esc(s.tag)}</span><time datetime="${s.date}">${fmt(s.date)}</time><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('');
  const setW = () => tl.style.setProperty('--tlw', tl.scrollWidth + 'px'); setW(); addEventListener('resize', setW);
  const by = (d) => tl.scrollBy({ left: d * Math.min(360, tl.clientWidth * 0.85), behavior: reduced ? 'auto' : 'smooth' });
  $('#tl-prev').addEventListener('click', () => by(-1)); $('#tl-next').addEventListener('click', () => by(1));
  tl.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') by(1); if (e.key === 'ArrowLeft') by(-1); });
  let down = null;
  tl.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = { x: e.clientX, s: tl.scrollLeft }; tl.classList.add('drag'); });
  addEventListener('pointerup', () => { down = null; tl.classList.remove('drag'); });
  tl.addEventListener('pointermove', (e) => { if (down) tl.scrollLeft = down.s - (e.clientX - down.x); });
}

/* ---------------- Comb of rules ---------------- */
function comb() {
  $('#comb').innerHTML = RULES.map(([t, d], i) => `<li class="cell"><button type="button" aria-label="${esc(t)}: ${esc(d)}"><span class="face front"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${esc(t)}</span></span><span class="face back">${esc(d)}</span></button></li>`).join('');
  $$('.cell button').forEach((b) => b.addEventListener('click', () => b.classList.toggle('flip')));
}

hive(); chrome(); loop(); methods(); lanes(); gate(); replay(); timeline(); comb();
