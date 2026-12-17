{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const small = () => innerWidth <= 720;

/* Typed headings: the text is always in the page, letters are only hidden until typed */
const heads = $$('[data-type]').map(el => {
  el.setAttribute('aria-label', el.textContent);
  const ls = [];
  const split = text => text.split(/(\s+)/).map(word => {
    if (!word.trim()) return word;
    const s = document.createElement('span');
    s.style.whiteSpace = 'nowrap';
    s.setAttribute('aria-hidden', 'true');
    for (const ch of word) {
      const i = document.createElement('i');
      i.textContent = ch;
      if (!calm) i.className = 'off';
      s.append(i); ls.push(i);
    }
    return s;
  });
  const walk = n => { for (const c of [...n.childNodes]) c.nodeType === 3 ? c.replaceWith(...split(c.textContent)) : walk(c); };
  walk(el);
  return { el, ls };
});
const type = ({ ls }) => {
  let k = 0;
  const t = setInterval(() => {
    ls[k - 1]?.classList.remove('cur');
    if (k === ls.length) return clearInterval(t);
    ls[k++].className = 'cur';
  }, 48);
};
const typeIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { typeIO.unobserve(e.target); type(heads.find(h => h.el === e.target)); }
}), { threshold: .3 });

/* Run a frame loop only while its section is on screen */
const loop = (el, fn) => {
  let on = false, id = 0, last = 0;
  const f = t => { if (!on) return; fn(clamp(t - last, 0, 50)); last = t; id = requestAnimationFrame(f); };
  const visIO = new IntersectionObserver(es => {
    const now = es[es.length - 1].isIntersecting;
    if (now === on) return;
    on = now; cancelAnimationFrame(id);
    if (on) { last = performance.now(); id = requestAnimationFrame(f); }
  });
  visIO.observe(el);
};

/* Falling light in the background */
{
  const c = $('#sky'), g = c.getContext('2d');
  let W, H, p, w0 = 0;
  const paint = dt => {
    g.clearRect(0, 0, W, H);
    for (const s of p) {
      const k = s.dot ? s.v * .05 : s.v * .28;
      s.y += k * dt; if (!s.dot) s.x -= k * dt * .4;
      if (s.y > H + 40) { s.y = -40; s.x = Math.random() * W * 1.2; }
      if (s.dot) { g.fillStyle = `rgba(160,215,255,${.25 + s.v * .7})`; g.fillRect(s.x, s.y, 2, 2); }
      else { g.strokeStyle = `rgba(86,194,255,${.12 + s.v * .4})`; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x + s.l * .4, s.y - s.l); g.stroke(); }
    }
  };
  const size = () => {
    if (innerWidth === w0 && innerHeight <= H) return;
    w0 = W = c.width = innerWidth; H = c.height = innerHeight;
    p = Array.from({ length: Math.round(clamp(W * H / 15000, 24, 80)) }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, v: .15 + Math.random() * .5, dot: i % 4 > 0, l: 14 + Math.random() * 26 }));
    paint(0);
  };
  size(); addEventListener('resize', size);
  if (!calm) loop(document.body, paint);
}

/* ID card on a lanyard: a small rope simulation. Drag the card to throw it. */
const badge = (() => {
  const st = $('#stage'), card = $('#card'), N = 7;
  let ch, seg, pts, drag = null, acc = 0, live = false;
  const solve = () => {
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i], vx = (p.x - p.ox) * .988, vy = (p.y - p.oy) * .988;
      p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + .55;
    }
    for (let k = 0; k < 24; k++) {
      if (drag) { pts[N + 1].x = drag.x; pts[N + 1].y = drag.y; }
      for (let i = 0; i <= N; i++) {
        const a = pts[i], b = pts[i + 1], stiff = i === N, L = stiff ? ch : seg;
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
        if (!stiff && d < L) continue;
        const m = (d - L) / d, wa = i === 0 ? 0 : stiff ? .3 : .5;
        a.x += dx * m * wa; a.y += dy * m * wa; b.x -= dx * m * (1 - wa); b.y -= dy * m * (1 - wa);
      }
    }
  };
  const draw = () => {
    const a = pts[N], b = pts[N + 1];
    let d = `M${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < N; i++) d += `Q${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i + 1].x) / 2} ${(pts[i].y + pts[i + 1].y) / 2}`;
    d += `L${a.x} ${a.y}`;
    $('#strap').setAttribute('d', d); $('#strapEdge').setAttribute('d', d);
    card.style.transform = `translate(${a.x - card.offsetWidth / 2}px,${a.y}px) rotate(${-Math.atan2(b.x - a.x, b.y - a.y)}rad)`;
  };
  const reset = kick => {
    const W = st.clientWidth, H = st.clientHeight;
    ch = card.offsetHeight * .55;
    const len = Math.max(110, (H - card.offsetHeight) * (small() ? .8 : .5)), a = kick ? .7 : 0, x = W * (small() ? .5 : .46);
    seg = len / N;
    pts = Array.from({ length: N + 2 }, (_, i) => {
      const l = i > N ? len + ch : i * seg, px = x + Math.sin(a) * l, py = -10 + Math.cos(a) * l;
      return { x: px, y: py, ox: px, oy: py };
    });
    draw();
  };
  const at = e => { const b = st.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  card.addEventListener('pointerdown', e => { card.setPointerCapture(e.pointerId); const p = at(e), t = pts[N + 1]; drag = { x: t.x, y: t.y, gx: t.x - p.x, gy: t.y - p.y }; });
  card.addEventListener('pointermove', e => { if (!drag) return; const p = at(e); drag.x = p.x + drag.gx; drag.y = p.y + drag.gy; });
  for (const n of ['pointerup', 'pointercancel']) card.addEventListener(n, () => { drag = null; });
  reset(false);
  let pw = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== pw) { pw = innerWidth; reset(false); } });
  loop(st, dt => { if (!live) return; acc += dt; while (acc > 16) { solve(); acc -= 16; } draw(); });
  return { drop() { reset(!calm); live = true; } };
})();

/* Viewer */
const box = $('#box');
let list = WORKS, cur = 0;
const show = i => {
  cur = (i + list.length) % list.length;
  const w = list[cur], m = $('#bi');
  m.width = w.w; m.height = w.h;
  m.style.background = `center/cover url(images/${w.id}-s.webp)`;
  m.src = `images/${w.id}.webp`; m.alt = w.title; $('#bc').textContent = w.title;
};
const open = (id, from) => { list = from; show(list.findIndex(w => w.id === id)); box.showModal(); };
$('#bx').onclick = () => box.close();
$('#bp').onclick = () => show(cur - 1);
$('#bn').onclick = () => show(cur + 1);
box.addEventListener('click', e => { if (e.target === box || e.target.tagName === 'FIGURE') box.close(); });
box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });

/* Sideways drag that does not also count as a click */
const dragX = (el, move, end) => {
  let x = null, far = 0;
  el.addEventListener('pointerdown', e => { x = e.clientX; far = 0; });
  addEventListener('pointermove', e => { if (x === null) return; const d = e.clientX - x; x = e.clientX; far += d; move?.(d); });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { if (x === null) return; x = null; end?.(far); });
  el.addEventListener('click', e => { if (Math.abs(far) > 8 && e.detail) { e.stopPropagation(); e.preventDefault(); } }, true);
};

/* Featured slider */
{
  const F = WORKS.filter(w => w.featured), flow = $('#flow');
  let at = 0;
  flow.innerHTML = F.map(w => `<button type="button" style="aspect-ratio:${w.w}/${w.h}" aria-label="${w.title}"><img src="images/${w.id}-s.webp" alt="" draggable="false"></button>`).join('');
  $('#dots').innerHTML = F.map(() => '<i></i>').join('');
  const cards = [...flow.children], dots = [...$('#dots').children];
  const go = i => {
    at = (i + F.length) % F.length;
    const step = Math.min(flow.clientWidth * .34, flow.clientHeight * .74);
    cards.forEach((c, j) => {
      let o = j - at;
      if (o > F.length / 2) o -= F.length;
      if (o < -F.length / 2) o += F.length;
      const a = Math.abs(o), s = Math.sign(o);
      c.style.transform = `translateX(-50%) translateX(${s * (a ? step + (a - 1) * step * .62 : 0)}px) translateZ(${-a * 170}px) rotateY(${-s * 28}deg)`;
      c.style.zIndex = 9 - a;
      c.style.opacity = a > 2 ? 0 : 1;
      c.style.pointerEvents = a > 2 ? 'none' : '';
      c.tabIndex = a ? -1 : 0;
      c.classList.toggle('on', !a); dots[j].classList.toggle('on', !a);
    });
    $('#capT').textContent = F[at].title; $('#capD').textContent = F[at].text;
  };
  cards.forEach((c, j) => { c.onclick = () => j === at ? open(F[j].id, F) : go(j); });
  $('#prev').onclick = () => go(at - 1);
  $('#next').onclick = () => go(at + 1);
  flow.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { go(at + d); cards[at].focus({ preventScroll: true }); } });
  dragX(flow, null, far => { if (Math.abs(far) > 40) go(at - Math.sign(far)); });
  addEventListener('resize', () => go(at));
  go(0);
}

/* Gallery */
{
  const f = $('#filters'), grid = $('#grid');
  let set = WORKS;
  const of = k => k === 'all' ? WORKS : WORKS.filter(w => w.cat === k);
  f.innerHTML = [['all', 'Everything'], ...Object.entries(CATS)].map(([k, v]) => `<button type="button" data-k="${k}">${v}<span>${of(k).length}</span></button>`).join('');
  const pick = k => {
    set = of(k);
    f.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    grid.innerHTML = set.map(w => `<button type="button" data-id="${w.id}" style="--r:${(w.w / w.h).toFixed(3)}"><img loading="lazy" src="images/${w.id}-s.webp" alt="${w.title}"><span aria-hidden="true">${w.title}</span></button>`).join('');
  };
  f.onclick = e => { const b = e.target.closest('button'); if (b) pick(b.dataset.k); };
  grid.onclick = e => { const b = e.target.closest('button'); if (b) open(b.dataset.id, set); };
  pick('all');
}

/* YummyGo screens: a sideways scroller */
{
  const s = $('#screens');
  s.innerHTML = SCREENS.map(c => `<button type="button" data-id="${c.id}"><img loading="lazy" src="images/${c.id}.webp" alt="" width="${c.w}" height="${c.h}" draggable="false"><b>${c.title}</b><span>${c.text}</span></button>`).join('');
  s.onclick = e => { const b = e.target.closest('button'); if (b) open(b.dataset.id, SCREENS); };
  const by = d => s.scrollBy({ left: d * (s.firstChild.offsetWidth + 28) * Math.max(1, Math.floor(s.clientWidth / 400)), behavior: calm ? 'auto' : 'smooth' });
  $('#sp').onclick = () => by(-1); $('#sn').onclick = () => by(1);
}

/* Certificates */
$('#certs').innerHTML = CERTS.map(c => `<button type="button" data-id="${c.id}"><img loading="lazy" src="images/${c.id}-s.webp" alt="" width="${c.w}" height="${c.h}"><b>${c.title}</b><span>${c.text}</span></button>`).join('');
$('#certs').onclick = e => { const b = e.target.closest('button'); if (b) open(b.dataset.id, CERTS); };

/* Orbiting apps */
{
  const o = $('#orbit'), el = o.querySelector('ellipse');
  let a = .4, held = false, spin = 0;
  const list = o.querySelector('ul');
  const bs = APPS.map(([name, art, bg, ink]) => {
    const b = document.createElement('li');
    b.innerHTML = `<svg viewBox="0 0 92 92" aria-hidden="true">${bg ? `<rect x="2" y="2" width="88" height="88" rx="20" fill="${bg}" stroke="${ink}" stroke-width="3"/><text x="46" y="60" text-anchor="middle" fill="${ink}">${art}</text>` : art}</svg>${name}`;
    list.append(b); return b;
  });
  const place = () => {
    const W = o.clientWidth, H = o.clientHeight, sm = W < 620, rx = W / 2 - (sm ? 62 : 90), ry = H / 2 - (sm ? 74 : 110), tilt = sm ? 0 : -.08;
    for (const [k, v] of Object.entries({ cx: W / 2, cy: H / 2, rx, ry, transform: `rotate(${tilt * 57.3} ${W / 2} ${H / 2})` })) el.setAttribute(k, v);
    bs.forEach((b, i) => {
      const u = a + i / bs.length * Math.PI * 2, t = u + (sm ? -.14 : .24) * Math.sin(2 * u), x = Math.cos(t) * rx, y = Math.sin(t) * ry, d = (Math.sin(t) + 1) / 2;
      b.style.transform = `translate(${W / 2 + x * Math.cos(tilt) - y * Math.sin(tilt)}px,${H / 2 + x * Math.sin(tilt) + y * Math.cos(tilt)}px) scale(${.76 + d * .36})`;
      b.style.zIndex = Math.round(d * 10);
    });
  };
  o.addEventListener('pointerdown', () => { held = true; });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { held = false; });
  dragX(o, d => { spin = -d / o.clientWidth * 2.4; a += spin; place(); });
  place(); addEventListener('resize', place);
  if (!calm) loop(o, dt => { if (held) return; spin *= .95; a += spin * .5 + dt * .00016; place(); });
}

/* Navigation */
{
  const m = $('#menu'), l = $('#links'), as = [...l.children];
  const set = v => { l.classList.toggle('open', v); m.setAttribute('aria-expanded', v); };
  m.onclick = () => set(!l.classList.contains('open'));
  l.onclick = () => set(false);
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  const navIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) as.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50%' });
  $$('main section').forEach(s => navIO.observe(s));
}

/* The form opens WhatsApp or the mail app with the message filled in */
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const v = i => $(i).value.trim(), kind = v('#f-kind');
  const text = `Hello Vuthy, I'm ${v('#f-name')}.\nI need: ${kind}\n\n${v('#f-msg')}`;
  if (e.submitter?.value === 'mail') location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Design request: ' + kind)}&body=${encodeURIComponent(text)}`;
  else window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

/* Loader: counts real image downloads, then says welcome. Shown once per visit. */
{
  const loader = $('#loader');
  const start = () => {
    loader.classList.add('bye'); document.body.classList.remove('busy');
    setTimeout(() => loader.classList.add('gone'), 550);
    if (!calm) heads.forEach(h => typeIO.observe(h.el));
    badge.drop();
  };
  let seen; try { seen = sessionStorage.seen; sessionStorage.seen = 1; } catch {}
  if (calm || seen || location.hash.length > 1) start();
  else {
    document.body.classList.add('busy');
    const urls = ['images/card-vuthy.webp', 'images/nav-vuthy.webp', ...WORKS.filter(w => w.featured).map(w => `images/${w.id}-s.webp`)];
    let done = 0, shown = 0; const t0 = Date.now();
    urls.forEach(u => { const i = new Image; i.onload = i.onerror = () => { done++; }; i.src = u; });
    const t = setInterval(() => {
      shown = Math.min(Date.now() - t0 > 6000 ? 100 : done / urls.length * 100, shown + 3);
      $('#pct').textContent = Math.round(shown); $('#bar').style.transform = `scaleX(${shown / 100})`;
      if (shown >= 100) { clearInterval(t); loader.classList.add('hi'); setTimeout(start, 1300); }
    }, 25);
  }
}
}
