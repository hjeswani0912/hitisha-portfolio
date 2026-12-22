/* Renders the page from content.js. Edit words there, not here. */
{
  const S = window.SITE, $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const put = (id, list, fn) => { $(id).innerHTML = list.map(fn).join(''); };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ext = (h) => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
  const A = S.about, X = S.experience, C = S.contact;
  const open = (slug) => { location.hash = slug; };

  /* ---------- plain content ---------- */
  $('motto').textContent = A.motto;
  put('bio', A.bio, (p) => `<p>${esc(p)}</p>`);
  $('nproj').textContent = S.tech.length + S.lab.cases.filter((c) => !c.slug).length;
  put('projects', S.tech, (t) => `<li><button data-open="${esc(t.slug)}"><strong>${esc(t.title)}</strong><span>${esc(t.oneLiner)}</span><span>${esc(t.stack.join(', '))}</span><i aria-hidden="true">→</i></button></li>`);
  put('reel', S.design, (d) => `<button data-open="${esc(d.slug)}"><img src="${esc(d.image)}" alt="${esc(d.title)} poster" loading="lazy"><strong>${esc(d.title)}</strong><span>${esc(d.subtitle)}</span></button>`);
  put('pieces', S.writing, (w) => `<li><button data-open="${esc(w.slug)}"><em>${esc(w.type)}</em><strong>${esc(w.title)}</strong><span>${esc(w.meaning.split('. ')[0].replace(/\.$/, ''))}.</span></button></li>`);
  put('roles', X.leadership, (r) => `<li><strong>${esc(r.role)}</strong><b>${esc(r.org)}</b><p>${esc(r.note)}</p></li>`);
  put('sponsors', X.sponsors, (s) => `<li><strong>${esc(s.brand)}</strong><span>for ${esc(s.event)}</span></li>`);
  put('hacks', X.hackathons, (h) => `<li><b>${esc(h.name)}</b><span>${esc(h.what)}</span></li>`);
  put('wins', X.achievements.concat('Model UN delegate, including UNHRC: position papers and an opinion piece on UN reform'), (a) => `<li>${esc(a)}</li>`);
  put('journey', S.journey, (j) => `<li><b>${esc(j.when)}</b><em>${esc(j.title)}</em><ul>${j.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></li>`);
  put('people', S.peopleSkills, (p) => `<div><dt>${esc(p.name)}</dt><dd>${esc(p.what)}</dd></div>`);
  put('links', [
    ['Email', 'mailto:' + C.email, C.email], ['Call or WhatsApp', C.phoneHref, C.phone],
    ['LinkedIn', C.linkedin, 'hitisha-jeswani'], ['GitHub', C.github, C.github && C.github.replace('https://', '')],
    ['Instagram', C.instagram, C.instagramHandle]
  ].filter((l) => l[1]), ([n, h, t]) => `<li><a href="${esc(h)}"${ext(h)}><b>${esc(n)}</b><span>${esc(t)}</span></a></li>`);
  $('replay').onclick = () => { try { sessionStorage.removeItem('introSeen'); } catch { /* private mode */ } history.replaceState(null, '', location.pathname + location.search); scrollTo(0, 0); location.reload(); };
  $('yr').textContent = new Date().getFullYear();

  /* ---------- hero: handwriting + swinging card ---------- */
  if (!calm) {
    const words = ['designer', 'developer', 'poet', 'researcher', 'foodie', 'organiser', 'overthinker']; let w = 0, hold = '';
    const swap = () => { const el = $('scrawl'), next = hold || words[w = (w + 1) % words.length]; if (el.textContent === next) return; el.classList.add('gone'); setTimeout(() => { el.textContent = next; el.classList.remove('gone'); }, 580); };
    setInterval(swap, 2800); window.swapScrawl = (h) => { hold = h; swap(); };
    const card = $('lanyard'); let ang = 11, vel = 0, drag = null, seen = true, raf = 0;
    const tick = () => {
      if (drag === null) { vel += -ang * .012; vel *= .985; ang += vel; }
      card.style.transform = `rotate(${ang.toFixed(2)}deg)`;
      raf = seen && (drag !== null || Math.abs(ang) + Math.abs(vel) > .05) ? requestAnimationFrame(tick) : 0;
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    card.addEventListener('pointerdown', (e) => { drag = e.clientX + ang * 5; go(); });
    addEventListener('pointermove', (e) => { if (drag !== null) { const n = Math.max(-38, Math.min(38, (drag - e.clientX) / 5)); vel = (n - ang) * .4; ang = n; } });
    for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => { drag = null; });
    const cardIO = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go(); }); cardIO.observe(card);
  }

  { const f = $('flip'), turn = () => f.setAttribute('aria-pressed', f.classList.toggle('over')); let x0 = 0;
    f.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); f.addEventListener('click', (e) => { if (Math.abs(e.clientX - x0) < 6 || !e.detail) turn(); });
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turn(); } }); }

  /* ---------- laptop showcase ---------- */
  const ring = (cx, cy, r, n, f) => Array.from({ length: n }, (_, i) => f(cx + r * Math.cos(i / n * 6.283 - 1.57), cy + r * Math.sin(i / n * 6.283 - 1.57), i)).join('');
  const svg = (inner) => `<svg viewBox="0 0 160 100" width="100%" height="100%" style="inset:0" aria-hidden="true">${inner}</svg>`;
  const feats = [
    { slug: 'cyra-app', css: 'background:#F9D9E3;color:#4A1F3D', art: svg(`<path d="M0 74 C 30 40 52 44 76 66 S 126 92 160 48" fill="none" stroke="#D94F7C" stroke-width="2.4"/><circle cx="116" cy="46" r="29" fill="#FFF5F8" stroke="#F29CB7" stroke-width="6"/><path d="M116 17 A29 29 0 0 1 143 57" fill="none" stroke="#D94F7C" stroke-width="6" stroke-linecap="round"/><circle cx="143" cy="57" r="4.6" fill="#FFF5F8" stroke="#D94F7C" stroke-width="2"/><path d="M116 60 c-13 -9 -13 -21 -5.500 -21 c4 0 5.500 3 5.500 5 c0 -2 1.500 -5 5.500 -5 c7.500 0 7.500 12 -5.500 21z" fill="#D94F7C"/>`), t: 'CYRA', s: 'Hormonal health that explains instead of scaring' },
    { slug: 'pragati', css: 'background:#F3A712;color:#2A1503', art: svg(`<circle cx="118" cy="52" r="26" fill="#D9481C"/><path d="M62 100 C 84 74 104 72 124 78 S 150 84 160 76 V100Z" fill="#7A3A12"/><path d="M84 100 C 104 84 130 84 160 90 V100Z" fill="#4C2208"/><g fill="#FFF3D6"><rect x="96" y="66" width="38" height="20"/><path d="M92 66 L97 55 H133 L138 66Z" fill="#2433C9"/><rect x="101" y="71" width="12" height="15" fill="#7A3A12"/><rect x="118" y="71" width="11" height="8" fill="#F3A712"/></g><text x="6" y="46" font-family="Rozha One,serif" font-size="20" fill="#2A1503">प्रगति</text>`), t: 'Pragati', s: 'An AI business advisor for rural entrepreneurs' },
    { slug: 'federated-learning', css: 'background:#1B2BD6;color:#F6EDE0', art: svg(ring(118, 54, 34, 7, (x, y) => `<path d="M118 54 L${x} ${y}" stroke="#8D98FF" stroke-width=".9" stroke-dasharray="2 2"/>`) + ring(118, 54, 34, 7, (x, y, i) => `<rect x="${x - 5}" y="${y - 8}" width="10" height="16" rx="2" fill="#F6EDE0"/><rect x="${x - 3.5}" y="${y - 5.5}" width="7" height="9" fill="${i % 3 ? '#1B2BD6' : '#FF5C93'}"/>`) + `<circle cx="118" cy="54" r="11" fill="#FF5C93"/><path d="M113.500 53 v-3 a4.500 4.500 0 0 1 9 0 v3" fill="none" stroke="#fff" stroke-width="1.800"/><rect x="112" y="53" width="12" height="8" rx="1.500" fill="#fff"/>`), t: 'Data<br>stays<br>home.', s: 'Federated learning research: models travel, private data doesn\'t' },
    { slug: 'certaintyiq', css: 'background:#F4F1EA;color:#14121C', art: svg(`<path d="M0 74 L18 66 34 72 52 58 70 64 88 52 L160 14 V84 L88 52Z" fill="#8FD9B6" opacity=".55"/><path d="M88 52 L160 30 V66Z" fill="#2E9E73" opacity=".6"/><path d="M0 74 L18 66 34 72 52 58 70 64 88 52" fill="none" stroke="#14121C" stroke-width="1.800"/><path d="M88 52 L160 48" stroke="#14121C" stroke-width="1.800" stroke-dasharray="3 3"/><circle cx="88" cy="52" r="3" fill="#D81B5A"/>`), t: 'CertaintyIQ', s: 'Honest demand ranges, not false certainty' },
    { slug: 'roadsos', css: 'background:#D92B1F;color:#fff', art: svg(`<circle cx="114" cy="54" r="42" fill="#fff" opacity=".12"/><circle cx="114" cy="54" r="32" fill="#fff" opacity=".18"/><circle cx="114" cy="54" r="22" fill="#fff"/><text x="114" y="60" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="16" fill="#D92B1F">SOS</text>`), t: 'RoadSoS', s: 'Help is one button away' },
    { slug: 'phishing-detection', css: 'background:#0E1512;color:#D8FFE9', art: svg(`<g font-family="JetBrains Mono,monospace" font-size="4.600" fill="#8FD9B6"><rect x="58" y="45" width="96" height="42" rx="3" fill="#1B2A23"/><text x="63" y="54">http://secure-<tspan fill="#FF6B6B">l0gin</tspan>.example</text><path d="M63 60 H149" stroke="#35503F"/><text x="63" y="68">features</text><text x="100" y="68">40</text><text x="63" y="75">models</text><text x="100" y="75">6</text><text x="63" y="82" fill="#FF6B6B">verdict</text><text x="100" y="82" fill="#FF6B6B">don\'t click</text></g>`), t: 'Phishing<br>detection', s: 'Spotting bad URLs before the click' }
  ];
  window.ART = feats; // reused by the lab's title previews
  $('screen').innerHTML = feats.map((f) => `<div class="sl" style="${f.css}">${f.art}<b>${f.t}</b><small>${esc(f.s)}</small></div>`).join('');
  $('dots').innerHTML = feats.map((f, i) => `<button data-i="${i}" aria-label="${esc(S.tech.find((t) => t.slug === f.slug).title)}"></button>`).join('');
  const show = $('work'); let cur = -1;
  const setFeat = (i) => {
    if (i === cur) return; cur = i;
    [...$('screen').children].forEach((s, k) => s.classList.toggle('on', k === i));
    [...$('dots').children].forEach((d, k) => d.setAttribute('aria-pressed', k === i));
    const t = S.tech.find((q) => q.slug === feats[i].slug);
    $('cap').innerHTML = `<h3>${esc(t.title)}</h3><p>${esc([t.status, t.stack.join(', ')].filter(Boolean).join('. '))}</p><button class="link" data-open="${esc(t.slug)}">Read the story</button>`;
  };
  const span = () => show.offsetHeight - show.firstElementChild.offsetHeight;
  const onScroll = () => { const p = -show.getBoundingClientRect().top / span(); setFeat(Math.max(0, Math.min(feats.length - 1, Math.floor(p * feats.length)))); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('dots').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) scrollTo({ top: show.offsetTop + span() * (+b.dataset.i + .5) / feats.length }); });

  /* ---------- skills keyboard ---------- */
  const title = (slug) => S.tech.find((t) => t.slug === slug).title;
  $('kb').innerHTML = S.skills.map((g) => `<div class="krow"><span class="key mod">${esc(g.group)}</span>${g.keys.map((k) => `<button class="key" data-k="${esc(k)}" data-g="${esc(g.group)}">${esc(k)}</button>`).join('')}</div>`).join('') + '<div class="krow"><button class="key space" data-k="Snacks">space bar: press for snacks</button></div>';
  const keys = [...$('kb').querySelectorAll('button')];
  const press = (b) => {
    keys.forEach((k) => k.classList.toggle('on', k === b));
    const k = b.dataset.k, used = S.usedIn[k] || [];
    $('readout').innerHTML = k === 'Snacks' ? '<h3>Snacks</h3><p>A little food before a little brilliance, please. Required by every other key on this board.</p>'
      : `<h3>${esc(k)}</h3><p>${esc(b.dataset.g)}${used.length ? '. You can see it in:' : '. Part of the everyday toolkit.'}</p>${used.length ? `<div class="btns">${used.map((s) => `<button class="chip" data-open="${s}">${esc(title(s))}</button>`).join('')}</div>` : ''}`;
  };
  $('kb').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) press(b); });
  if (matchMedia('(hover:hover)').matches) $('kb').addEventListener('mouseover', (e) => { const b = e.target.closest('button'); if (b && !b.classList.contains('on')) press(b); });
  let kbSeen = false; const kbIO = new IntersectionObserver(([e]) => { kbSeen = e.isIntersecting; }, { threshold: .4 }); kbIO.observe($('kb'));
  addEventListener('keydown', (e) => { // typing a letter presses the next key that starts with it
    if (!kbSeen || $('dlg').open || e.ctrlKey || e.metaKey || e.altKey || !/^[a-z]$/i.test(e.key)) return;
    const m = keys.filter((k) => k.dataset.k[0].toLowerCase() === e.key.toLowerCase()); if (m.length) press(m[(m.findIndex((k) => k.classList.contains('on')) + 1) % m.length]);
  });
  press(keys.find((k) => k.dataset.k === 'Python'));

  /* ---------- posters ---------- */
  const reel = $('reel'), step = (d) => reel.scrollBy({ left: d * (reel.firstElementChild.offsetWidth + 24), behavior: calm ? 'auto' : 'smooth' });
  $('pprev').onclick = () => step(-1); $('pnext').onclick = () => step(1);
  reel.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); } });

  /* ---------- detail sheet, one hash per item ---------- */
  const dlg = $('dlg'); let from = 'work';
  const tags = (l) => `<ul class="tags">${l.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`;
  const views = [
    ['work', S.tech, (t) => `<h2 id="dlg-h">${esc(t.title)}</h2><p class="sub">${esc([t.category, t.status].filter(Boolean).join(', '))}</p><p class="quote">${esc(t.why)}</p><h4>What it does</h4><p>${esc(t.overview)}</p><h4>Built with</h4>${tags(t.stack)}${t.links.length ? `<p class="btns" style="margin-top:28px">${t.links.map((l) => `<a class="btn" href="${esc(l.href)}"${ext(l.href)}>${esc(l.label)}</a>`).join('')}</p>` : ''}`],
    ['design', S.design, (d) => `<div class="case"><img src="${esc(d.image)}" alt="${esc(d.title)} poster"><div><h2 id="dlg-h">${esc(d.title)}</h2><p class="sub">${esc(d.subtitle)}</p><p style="margin-top:8px">${esc(d.style)}. ${esc(d.status)}.</p><p class="quote">${esc(d.meaning)}</p><h4>The concept</h4><p>${esc(d.concept)}</p><h4>Colours</h4><div class="pal">${d.palette.map((c) => `<div><i style="background:${esc(c.hex)}"></i><span>${esc(c.name)}<br>${esc(c.hex)}</span></div>`).join('')}</div><h4>Type</h4>${tags(d.fonts)}</div></div>`],
    ['writing', S.writing, (w) => `<h2 id="dlg-h">${esc(w.title)}</h2>${w.subtitle ? `<p class="sub">${esc(w.subtitle)}</p>` : ''}<p class="why">${esc(w.meaning)}</p>${w.body ? `<div class="poem">${esc(w.body)}</div>` : `<div class="prose">${w.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`}<p class="sub" style="margin-top:32px">— hitisha</p>`]
  ];
  window.openSheet = (html) => { from = 'top'; $('dlgb').innerHTML = html; dlg.classList.remove('paper'); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; };
  $('dlgb').addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a && document.querySelector(a.getAttribute('href'))) { e.preventDefault(); dlg.close(); document.querySelector(a.getAttribute('href')).scrollIntoView(); } });
  const route = () => {
    const slug = location.hash.replace(/^#/, '').split('/').pop(); // also catches old #/design/saanjh links
    for (const [sec, list, view] of views) {
      const it = list.find((i) => i.slug === slug); if (!it) continue;
      from = sec; $('dlgb').innerHTML = view(it); dlg.classList.toggle('paper', sec === 'writing');
      if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; return;
    }
    if (dlg.open) dlg.close();
    if (location.hash.startsWith('#/')) ($({ tech: 'work' }[slug] || slug) || $('top')).scrollIntoView();
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) open(b.dataset.open); });
  $('dlgx').onclick = () => dlg.close();
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (views.some(([, l]) => l.some((i) => location.hash.endsWith(i.slug)))) try { history.replaceState(null, '', '#' + from); } catch { /* sandboxed viewer */ } });
  addEventListener('hashchange', route); route();

  /* ---------- contact: falling tags build a message ---------- */
  const asks = [['Hackathon team', 'a hackathon team'], ['Web app', 'a web app'], ['ML project', 'an ML project'], ['Research', 'research'], ['Internship', 'an internship'], ['Sponsorship', 'a sponsorship'], ['Event', 'an event'], ['Poster design', 'a poster'], ['Writing', 'something to write'], ['Poetry', 'poetry'], ['Food plans', 'food plans']];
  const pit = $('pit'), sel = new Set();
  put('pit', asks, ([n], i) => `<button data-i="${i}" aria-pressed="false">${esc(n)}</button>`);
  const msg = () => { const l = [...sel].map((i) => asks[i][1]); const j = l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0]; return `Hi Hitisha, I'd love to talk about ${j}.`; };
  const brief = () => { const any = sel.size > 0; $('brief').textContent = any ? msg() : ''; $('copy').hidden = !any; $('mail').textContent = any ? 'Email me this' : 'Email me'; $('mail').href = `mailto:${C.email}` + (any ? `?subject=${encodeURIComponent('Hi from your portfolio')}&body=${encodeURIComponent(msg())}` : ''); $('copy').textContent = 'Copy message'; };
  let hop = () => {};
  pit.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); b.setAttribute('aria-pressed', sel.has(i)); hop(i); brief(); });
  $('copy').onclick = async () => { try { await navigator.clipboard.writeText(msg()); $('copy').textContent = 'Copied'; } catch { $('copy').textContent = 'Select the text to copy'; } };
  brief();
  if (window.Matter && !calm) {
    const { Engine, Bodies, Body, Composite } = Matter, btns = [...pit.children];
    let eng, bodies, run = false, raf = 0, W = 0;
    const build = () => {
      pit.classList.add('phys'); W = pit.clientWidth; const H = pit.clientHeight; eng = Engine.create();
      const o = { isStatic: true };
      Composite.add(eng.world, [Bodies.rectangle(W / 2, H + 40, W * 2, 80, o), Bodies.rectangle(-40, H / 2 - 500, 80, H + 1400, o), Bodies.rectangle(W + 40, H / 2 - 500, 80, H + 1400, o)]);
      bodies = btns.map((b, i) => { const w = b.offsetWidth, h = b.offsetHeight, x = Math.max(w / 2, Math.min(W - w / 2, W * ((i * .37 + .16) % 1)));
        const q = Bodies.rectangle(x, -60 - i * 75, w, h, { chamfer: { radius: h / 2 - 1 }, restitution: .35, friction: .3, angle: ((i % 5) - 2) * .22 }); q.w = w; q.h = h; return q; });
      Composite.add(eng.world, bodies);
    };
    const loop = () => { Engine.update(eng, 1000 / 60); bodies.forEach((b, i) => { btns[i].style.transform = `translate(${b.position.x - b.w / 2}px,${b.position.y - b.h / 2}px) rotate(${b.angle}rad)`; }); raf = run ? requestAnimationFrame(loop) : 0; };
    hop = (i) => { const b = bodies && bodies[i]; if (b) { Body.setVelocity(b, { x: (i % 2 ? 1 : -1) * 2, y: -9 }); Body.setAngularVelocity(b, .06); } };
    const pitIO = new IntersectionObserver(([e]) => { run = e.isIntersecting; if (run) { if (!eng) build(); if (!raf) loop(); } }, { threshold: .15 }); pitIO.observe(pit);
    addEventListener('resize', () => { if (eng && Math.abs(pit.clientWidth - W) > 4) build(); });
  }
}
