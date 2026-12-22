/* The lab. Words live in content.js under "lab". */
{
  const L = SITE.lab, el = (id) => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const h = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const name = (slug) => SITE.tech.find((t) => t.slug === slug).title;

  /* ticker + typing */
  const run = L.ticker.map((t) => `${h(t)}   /   `).join(''); el('tick').innerHTML = `<span>${run.repeat(3)}</span><span>${run.repeat(3)}</span>`;
  if (still) el('typed').textContent = L.typed[0];
  else {
    let line = 0, n = 0, back = false, on = false;
    const type = () => {
      if (!on) return void setTimeout(type, 500);
      const s = L.typed[line]; n += back ? -2 : 1; if (n < 0) n = 0;
      el('typed').textContent = s.slice(0, n);
      let wait = back ? 18 : 52; if (!back && n >= s.length) { back = true; wait = 2200; } else if (back && n === 0) { back = false; line = (line + 1) % L.typed.length; wait = 400; }
      setTimeout(type, wait);
    };
    const typeIO = new IntersectionObserver(([e]) => { on = e.isIntersecting; }); typeIO.observe(el('typed').parentElement); type();
  }

  /* case text */
  const foot = (c) => `<ul class="tg">${c.stack.map((s) => `<li>${h(s)}</li>`).join('')}</ul><p>${c.slug ? `<button class="more" data-open="${c.slug}">Open the full file</button>` : ''}${c.links.map((l) => `<a class="more" href="${h(l.href)}" target="_blank" rel="noopener">${h(l.label)}</a>`).join('')}</p>`;
  document.querySelectorAll('[data-case]').forEach((d) => {
    const c = L.cases[d.dataset.case], sec = (t, p) => p ? `<section><h4>${t}</h4><p>${h(p)}</p></section>` : '';
    const a = sec('The problem', c.problem) + sec('What I did, and how', c.approach), b = sec('What came out of it', c.outcome);
    d.innerHTML = (c.pending ? `<p>${h(c.pending)}</p>` : '') + (d.dataset.part === 'a' ? a : d.dataset.part === 'b' ? b + foot(c) : `${a}${b}<div class="foot">${foot(c)}</div>`);
  });

  /* 1: fan chart with a ruler that follows the cursor */
  const past = [[0, 250], [70, 226], [130, 262], [200, 210], [270, 236], [340, 178], [410, 214], [480, 190]], T = 480, END = 960;
  const mid = (x) => 190 - (x - T) * .13 + Math.sin((x - T) / 62) * 16, wide = (x, k) => (12 + (x - T) * .27) * k;
  const xs = Array.from({ length: 25 }, (_, i) => T + i * 20), pts = (f) => xs.map((x) => `${x} ${f(x).toFixed(1)}`).join(' L');
  const band = (k, c) => `<path fill="${c}" d="M${pts((x) => mid(x) - wide(x, k))} L${xs.slice().reverse().map((x) => `${x} ${(mid(x) + wide(x, k)).toFixed(1)}`).join(' L')}Z"/>`;
  el('fan').innerHTML = `<g stroke="#4b1d4f18">${[60, 120, 180, 240, 300].map((y) => `<path d="M24 ${y}H976"/>`).join('')}</g><g transform="translate(16 14)">${band(1, '#FBD5E1')}${band(.62, '#F6A6C0')}${band(.28, '#EE6F98')}
    <path d="M${past.map((p) => p.join(' ')).join(' L')}" fill="none" stroke="#4B1D4F" stroke-width="4" stroke-linejoin="round"/>${past.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#FAF3E7" stroke="#4B1D4F" stroke-width="2.5"/>`).join('')}
    <path d="M${pts(mid)}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/><path d="M480 20V330" stroke="#4B1D4F" stroke-dasharray="4 6"/><text x="468" y="36" text-anchor="end">today</text>
    <g class="hov"><text class="h" x="120" y="150">what we know</text><text class="h" x="560" y="44">what we honestly don't</text></g>
    <g id="rul"><path stroke="#2A1230" stroke-width="2.5" id="rl"/><circle r="6" fill="#2A1230" id="ra"/><circle r="6" fill="#2A1230" id="rb"/></g></g>
    <g transform="translate(16 372)"><text x="8" y="30">inventory risk</text>${['Low', 'Medium', 'High'].map((t, i) => `<g class="tier"><rect x="${480 + i * 164}" y="4" width="152" height="40" fill="${['#BFDDF3', '#FFE08A', '#F6A6C0'][i]}" stroke="#2A1230" stroke-width="0"/><text x="${556 + i * 164}" y="30" text-anchor="middle">${t}</text></g>`).join('')}</g>`;
  const tiers = [...el('fan').querySelectorAll('.tier rect')];
  const rule = (x) => { x = Math.max(T, Math.min(END, x)); const lo = mid(x) - wide(x, 1), hi = mid(x) + wide(x, 1); el('rl').setAttribute('d', `M${x} ${lo}V${hi}`); for (const [id, y] of [['ra', lo], ['rb', hi]]) { el(id).setAttribute('cx', x); el(id).setAttribute('cy', y); } const k = Math.min(2, Math.floor((x - T) / 161)); tiers.forEach((t, i) => t.setAttribute('stroke-width', i === k ? 3 : 0)); };
  rule(720); el('fan').addEventListener('pointermove', (e) => { const r = el('fan').getBoundingClientRect(); rule((e.clientX - r.left) / r.width * 1000 - 16); });

  /* 2: ledger */
  el('rules').innerHTML = Array.from({ length: 19 }, (_, i) => `<path d="M0 ${24 * (i + 1)}H420"/>`).join('');
  el('lbars').innerHTML = [150, 96, 184, 122, 70].map((w, i) => `<rect x="84" y="${80 + i * 24}" width="${w}" height="13"/>`).join('') + [118, 176, 64, 140, 92, 158].map((w, i) => `<rect class="n" x="84" y="${296 + i * 24}" width="${w}" height="13"/>`).join('');

  /* 3: thali */
  const bowls = [['menu', 'Menu: everything you could be craving', '#E8A13C'], ['cart', 'Cart: with the GST bill worked out', '#D9532C'], ['calories', 'Calories: tracked as you go', '#7FA650'], ['mood', 'Mood: suggestions for how you feel', '#F08CAB'], ['the week', 'The week: a meal planner', '#F3D26B']];
  el('thali').innerHTML = `<circle cx="260" cy="270" r="238" fill="#2a123022"/><circle cx="260" cy="260" r="240" fill="#C9C6D3"/><circle cx="260" cy="260" r="226" fill="#ECEAF1"/><path d="M62 170 A220 220 0 0 1 236 42" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
    <g><circle cx="260" cy="268" r="62" fill="#D9A25B"/><circle cx="260" cy="264" r="62" fill="#F0C98A"/><g fill="#C98B45"><ellipse cx="238" cy="236" rx="9" ry="6"/><ellipse cx="292" cy="250" rx="7" ry="5"/><ellipse cx="232" cy="290" rx="7" ry="5"/><ellipse cx="284" cy="298" rx="9" ry="6"/></g><text x="260" y="273">Java</text></g>` +
    bowls.map(([t, , c], i) => { const a = i / 5 * 6.283 - 1.571, x = 260 + 148 * Math.cos(a), y = 260 + 148 * Math.sin(a); return `<g class="bowl" tabindex="0" role="button" aria-label="${t}" data-b="${i}"><circle cx="${x}" cy="${y + 5}" r="61" fill="#2a123026"/><circle cx="${x}" cy="${y}" r="60" fill="#B4B0C2"/><circle cx="${x}" cy="${y}" r="53" fill="${c}"/><path d="M${x - 38} ${y - 20} A43 43 0 0 1 ${x + 4} ${y - 43}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><text x="${x}" y="${y + 8}">${t}</text></g>`; }).join('');
  const dish = (e) => { const b = e.target.closest('.bowl'); if (!b) return; el('dish').textContent = bowls[b.dataset.b][1]; el('thali').querySelectorAll('.bowl').forEach((x) => x.classList.toggle('on', x === b)); };
  for (const ev of ['mouseover', 'click', 'focusin']) el('thali').addEventListener(ev, dish);

  /* visuals lean towards the cursor; hovering a title lights up its visual */
  document.querySelectorAll('.viz').forEach((v) => {
    if (!still) v.addEventListener('pointermove', (e) => { const r = v.getBoundingClientRect(); v.style.setProperty('--x', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(2)); v.style.setProperty('--y', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(2)); });
    v.addEventListener('pointerleave', () => { v.style.setProperty('--x', 0); v.style.setProperty('--y', 0); });
  });
  document.querySelectorAll('[data-viz]').forEach((t) => { const v = el(t.dataset.viz); t.addEventListener('mouseenter', () => { v.classList.add('lit'); if (!still) v.style.setProperty('--x', .8); }); t.addEventListener('mouseleave', () => { v.classList.remove('lit'); v.style.setProperty('--x', 0); }); });
  if (!still) { const nums = document.querySelectorAll('.lab .num'), numIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove('wait'); numIO.unobserve(e.target); } }), { threshold: .3 }); nums.forEach((n) => { n.classList.add('wait'); numIO.observe(n); }); }

  /* cabinet: hover a title, see its visual */
  const S2 = (bg, art) => ({ css: `background:${bg}`, art: `<svg viewBox="0 0 160 100" width="100%" height="100%">${art}</svg>` });
  const art = Object.fromEntries(ART.map((a) => [a.slug, a]));
  Object.assign(art, {
    'urban-intelligence': S2('#BFDDF3', '<g fill="#4B1D4F"><path d="M18 88V52h18v36zM42 88V30h22v58zM70 88V44h16v44zM92 88V20h20v68zM118 88V56h24v32z"/></g><g stroke="#D81B5A" stroke-width="1.500" fill="#D81B5A"><path d="M27 46L53 24 78 38 102 14 130 50" fill="none"/><circle cx="27" cy="46" r="3"/><circle cx="53" cy="24" r="3"/><circle cx="78" cy="38" r="3"/><circle cx="102" cy="14" r="3"/><circle cx="130" cy="50" r="3"/></g>'),
    'climate-digital-twin': S2('#FFE08A', '<circle cx="62" cy="44" r="22" fill="#F08A2C"/><path d="M58 66a15 15 0 0 1 4-29 20 20 0 0 1 38-3 16 16 0 0 1 8 32z" fill="#fffdf8" stroke="#4B1D4F" stroke-width="2"/><path d="M68 74l-5 12M84 74l-5 12M100 74l-5 12" stroke="#2B6FB3" stroke-width="3.500" stroke-linecap="round"/>'),
    'intrusion-detection': S2('#4B1D4F', '<path d="M10 58h36l8-22 10 44 9-30 6 8h71" fill="none" stroke="#B7A5D8" stroke-width="2.500"/><circle cx="59" cy="58" r="26" fill="none" stroke="#FF7BA5" stroke-width="4"/><path d="M78 77l16 16" stroke="#FF7BA5" stroke-width="6" stroke-linecap="round"/>'),
    'breathing-numbers': S2('#E4DCF0', '<path d="M56 24c-20 8-28 34-24 54 14 6 30-2 32-14V28zM88 24c20 8 28 34 24 54-14 6-30-2-32-14V28z" fill="#F6A6C0" stroke="#4B1D4F" stroke-width="2"/><path d="M72 12v34" stroke="#4B1D4F" stroke-width="5" stroke-linecap="round"/><g fill="#4B1D4F"><circle cx="126" cy="26" r="2"/><circle cx="138" cy="40" r="3"/><circle cx="18" cy="30" r="3"/><circle cx="142" cy="66" r="2"/><circle cx="14" cy="60" r="2"/></g>'),
    'stayease': S2('#F6BFD1', '<circle cx="54" cy="46" r="22" fill="none" stroke="#4B1D4F" stroke-width="9"/><path d="M76 50h58M118 50v18M132 50v14" stroke="#4B1D4F" stroke-width="9"/><circle cx="54" cy="46" r="6" fill="#D81B5A"/>'),
    'cravecraft': S2('#FFE08A', '<circle cx="80" cy="50" r="38" fill="#ECEAF1" stroke="#B4B0C2" stroke-width="3"/><circle cx="80" cy="28" r="10" fill="#E8A13C"/><circle cx="101" cy="43" r="10" fill="#D9532C"/><circle cx="93" cy="68" r="10" fill="#7FA650"/><circle cx="67" cy="68" r="10" fill="#F08CAB"/><circle cx="59" cy="43" r="10" fill="#F3D26B"/><circle cx="80" cy="50" r="9" fill="#F0C98A"/>'),
    'library-management': S2('#fffdf8', '<g fill="none" stroke="#4B1D4F" stroke-width="2"><path d="M80 20L46 48M80 20l34 28M46 48L28 78M46 48l18 30M114 48l18 30"/></g><g fill="#D81B5A"><rect x="71" y="9" width="18" height="22"/></g><g fill="#4B1D4F"><rect x="38" y="38" width="16" height="20"/><rect x="106" y="38" width="16" height="20"/></g><g fill="#B7A5D8"><rect x="21" y="70" width="14" height="18"/><rect x="57" y="70" width="14" height="18"/><rect x="125" y="70" width="14" height="18"/></g>')
  });
  const peek = el('peek'), host = peek.parentElement;
  el('projects').addEventListener('mouseover', (e) => { const b = e.target.closest('button'), a = b && art[b.dataset.open]; if (a) { peek.style.cssText = `${a.css};left:${peek.style.left};top:${peek.style.top}`; peek.innerHTML = a.art; peek.classList.add('on'); } });
  el('projects').addEventListener('mousemove', (e) => { const r = host.getBoundingClientRect(), left = e.clientX > r.width * .6 ? e.clientX - 330 : e.clientX + 36; peek.style.left = left + 'px'; peek.style.top = e.clientY - r.top - 200 + 'px'; });
  el('projects').addEventListener('mouseleave', () => peek.classList.remove('on'));

  /* notebook */
  const net = [[20, 24], [20, 60], [20, 96], [100, 40], [100, 80], [180, 60]];
  const draw = [
    `<svg viewBox="0 0 320 112" aria-hidden="true"><g stroke="#B7A5D8" stroke-width="1.500">${[0, 1, 2].map((i) => [3, 4].map((j) => `<path d="M${net[i]} L${net[j]}"/>`).join('')).join('')}<path d="M100 40L180 60M100 80L180 60"/></g>${net.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${i === 5 ? '#D81B5A' : '#FAF3E7'}" stroke="#4B1D4F" stroke-width="2"/>`).join('')}<text x="202" y="56" style="font:700 22px var(--hand)" fill="#D81B5A">data stays</text><text x="202" y="78" style="font:700 22px var(--hand)" fill="#D81B5A">home</text></svg>`,
    `<svg viewBox="0 0 280 90" aria-hidden="true"><g fill="#4B1D4F">${[34, 52, 28, 62, 46, 74].map((v, i) => `<rect x="${10 + i * 44}" y="${84 - v}" width="24" height="${v}"/>`).join('')}</g><path d="M22 44L66 28 110 50 154 16 198 32 242 4" fill="none" stroke="#D81B5A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    `<svg viewBox="0 0 280 90" aria-hidden="true"><path d="M8 82C76 82 88 12 140 12s64 70 132 70z" fill="#fffdf8" stroke="#4B1D4F" stroke-width="2"/><path d="M100 82V37M180 82V37" stroke="#D81B5A" stroke-width="2.500" stroke-dasharray="4 5"/><path d="M104 60h72M111 54l-7 6 7 6M169 54l7 6-7 6" fill="none" stroke="#D81B5A" stroke-width="2.500"/></svg>`,
    `<svg viewBox="0 0 280 100" aria-hidden="true"><g fill="none" stroke="#4B1D4F" stroke-width="2.500" stroke-linecap="round"><circle cx="34" cy="28" r="13"/><path d="M12 84c0-44 44-44 44 0M76 52h34M102 44l9 8-9 8"/><rect x="132" y="6" width="54" height="88" rx="8"/><path d="M144 24h30M144 36h20"/></g><rect x="143" y="66" width="32" height="14" rx="7" fill="#D81B5A"/><text x="200" y="78" style="font:700 22px var(--hand)" fill="#D81B5A">one thing</text></svg>`,
    `<svg viewBox="0 0 280 104" aria-hidden="true"><path d="M140 18L80 52M140 18l60 34M80 52L46 88M80 52l32 36M200 52l34 36" stroke="#4B1D4F" stroke-width="2"/>${[[140, 18, 8], [80, 52, 3], [200, 52, 10], [46, 88, 1], [112, 88, 6], [234, 88, 14]].map(([x, y, v]) => `<circle cx="${x}" cy="${y}" r="14" fill="#fffdf8" stroke="#4B1D4F" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font:500 14px var(--code)" fill="#2A1230">${v}</text>`).join('')}</svg>`
  ];
  const pos = ['--l:0%;--t:4%;--w:35%;--r:-2deg', '--l:62%;--t:0%;--w:29%;--r:3deg', '--l:38%;--t:35%;--w:28%;--r:-1deg', '--l:5%;--t:61%;--w:27%;--r:2deg', '--l:70%;--t:54%;--w:28%;--r:-3deg'];
  const wires = ['M400 180 C500 90 620 110 760 140', 'M330 330 C360 420 400 470 480 470', 'M880 300 C860 400 830 440 770 460', 'M560 640 C520 760 440 780 370 760', 'M770 560 C820 590 830 640 860 660', 'M200 350 C130 430 130 500 170 570'];
  el('board').innerHTML = `<svg class="wires" viewBox="0 0 1200 900" aria-hidden="true">${wires.map((d, i) => `<path d="${d}"/>${still ? '' : `<circle r="7"><animateMotion dur="${4 + i * .7}s" repeatCount="indefinite" path="${d}"/></circle>`}`).join('')}</svg>` + L.curious.map((c, i) => `<article class="nt n${i}" style="${pos[i]}">${draw[i]}<h4>${h(c.title)}</h4><p>${h(c.note)}</p><code>${h(c.tag)}</code></article>`).join('');

  /* bench */
  el('kit').innerHTML = L.kit.map((g) => `<div><dt>${h(g.group)}</dt><dd>${g.items.map((i) => `<button data-t="${h(i)}">${h(i)}</button>`).join('')}</dd></div>`).join('');
  const see = (e) => { const b = e.target.closest('button'); if (!b) return; const u = SITE.usedIn[b.dataset.t]; el('kit').querySelectorAll('.on').forEach((x) => x.classList.remove('on')); b.classList.add('on'); el('seen').textContent = u ? `${b.dataset.t}: ${u.map(name).join(', ')}` : `${b.dataset.t}: part of the everyday toolkit`; };
  for (const ev of ['mouseover', 'click', 'focusin']) el('kit').addEventListener(ev, see);

  /* parallax on decoration only */
  if (!still) { const ps = [...document.querySelectorAll('.lab [data-p]')], hero = document.querySelector('.labhero'); let q = 0; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; const t = hero.getBoundingClientRect().top; if (t > -1400 && t < innerHeight) ps.forEach((p) => { p.style.translate = `0 ${(t * p.dataset.p).toFixed(1)}px`; }); }); }, { passive: true }); }
}
