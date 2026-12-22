/* Memory wall: spring tilt, pick-up, slips, dust. Words come from about.liveBy in content.js */
{
  const stage = document.getElementById('stage3'), objs = [...stage.querySelectorAll('.obj')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches, small = matchMedia('(max-width:760px)');
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const st = objs.map((o, i) => {
    const l = SITE.about.liveBy[i], say = o.querySelector('.say');
    say.innerHTML = esc(l.text).replace(/\*(.+?)\*/g, '<em>$1</em>'); o.querySelector('.slip').textContent = l.note;
    o.tabIndex = 0; o.setAttribute('role', 'button'); o.setAttribute('aria-expanded', 'false'); o.setAttribute('aria-label', `${say.textContent} Open to read the note behind it.`);
    return { o, tilt: o.querySelector('.tilt'), shd: o.querySelector('.shd'), r: parseFloat(getComputedStyle(o).getPropertyValue('--r')), v: [0, 0, 0, 0], p: [0, 0, 0, 0], t: [0, 0, 0, 0], on: false, over: false };
  });
  /* p = [rotateX, rotateY, lift, straighten]; each chases its target like a soft spring */
  let raf = 0;
  const paint = (s) => { const [x, y, z, k] = s.p; s.tilt.style.transform = `translateZ(${z.toFixed(1)}px) rotateX(${x.toFixed(2)}deg) rotateY(${y.toFixed(2)}deg) rotate(${(s.r * (1 - k)).toFixed(2)}deg)`;
    s.shd.style.transform = `translate3d(calc(var(--u)*2.5 + ${(z * .22 - y * .5).toFixed(1)}px),calc(var(--u)*3.5 + ${(z * .3 + x * .5).toFixed(1)}px),-60px) rotate(${(s.r * (1 - k)).toFixed(2)}deg)`; s.shd.style.opacity = Math.max(.14, .34 - z * .0014).toFixed(3); };
  const frame = () => { let live = false; for (const s of st) { let mv = 0; for (let i = 0; i < 4; i++) { s.v[i] = (s.v[i] + (s.t[i] - s.p[i]) * .085) * .8; s.p[i] += s.v[i]; mv += Math.abs(s.v[i]) + Math.abs(s.t[i] - s.p[i]); } if (mv > .02) { live = true; paint(s); } } raf = live ? requestAnimationFrame(frame) : 0; };
  const kick = () => { if (calm) st.forEach((s) => { s.p = [...s.t]; paint(s); }); else if (!raf) raf = requestAnimationFrame(frame); };
  const aim = (s) => { s.t[2] = small.matches ? 0 : s.on ? 150 : s.over ? 46 : 0; s.t[3] = s.on ? .85 : s.over ? .3 : 0; if (!s.over) s.t[0] = s.t[1] = 0; kick(); };
  const pick = (s) => { st.forEach((q) => { q.on = q === s && !q.on; q.o.classList.toggle('on', q.on); q.o.setAttribute('aria-expanded', q.on); aim(q); }); stage.classList.toggle('picked', st.some((q) => q.on)); };
  st.forEach((s) => {
    s.o.addEventListener('click', (e) => { e.stopPropagation(); pick(s); });
    s.o.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(s); } });
    if (!fine || calm) return;
    s.o.addEventListener('pointerenter', () => { s.over = true; aim(s); });
    s.o.addEventListener('pointerleave', () => { s.over = false; aim(s); });
    s.o.addEventListener('pointermove', (e) => { if (small.matches) return; const b = s.o.getBoundingClientRect(); s.t[1] = ((e.clientX - b.left) / b.width - .5) * 17; s.t[0] = -((e.clientY - b.top) / b.height - .5) * 13; kick(); });
  });
  const drop = () => { const s = st.find((q) => q.on); if (s) pick(s); };
  document.addEventListener('click', drop); addEventListener('keydown', (e) => { if (e.key === 'Escape') drop(); });

  if (!calm) {
    document.getElementById('dust').innerHTML = Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 37) % 70}%;top:${18 + (i * 53) % 70}%;width:${2 + i % 3}px;height:${2 + i % 3}px;animation-duration:${11 + (i * 7) % 9}s;animation-delay:-${(i * 3.7) % 14}s"></i>`).join('');
    const layers = [...stage.querySelectorAll('[data-d]')]; let q = 0;
    addEventListener('scroll', () => { if (q || small.matches) return; q = requestAnimationFrame(() => { q = 0; const r = stage.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; const c = r.top + r.height / 2 - innerHeight / 2; layers.forEach((l) => l.style.setProperty('--py', (c * l.dataset.d).toFixed(1) + 'px')); }); }, { passive: true });
  }
}
