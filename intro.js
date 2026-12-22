/* Cinematic opening. A 3D laptop is drawn above the page with its screen cut out as a hole. The real page is
   bent with a matrix so that it sits exactly in that hole, and the camera then moves in until the hole is the
   whole window. Nothing is faked or swapped: when the laptop goes, the page is simply already there. */
window.playIntro = (THREE, gsap, hero) => new Promise((done) => {
  const T = THREE, root = document.documentElement, body = document.body, box = document.getElementById('opening');
  let w = root.clientWidth, h = innerHeight; const R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  const small = w < 900; R.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75)); R.outputColorSpace = T.SRGBColorSpace; R.setClearColor('#0b0713', 1); R.shadowMap.enabled = !small; R.shadowMap.type = T.PCFSoftShadowMap;
  box.prepend(R.domElement);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(32, w / h, .05, 80), asp = w / h, laptop = asp >= 1.02;
  const col = (c) => new T.Color(c), rr = (a, b, r) => { const s = new T.Shape(), x = -a / 2, y = -b / 2; s.moveTo(x + r, y); s.lineTo(x + a - r, y); s.absarc(x + a - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + a, y + b - r); s.absarc(x + a - r, y + b - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + b); s.absarc(x + r, y + b - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
  const slab = (a, b, d, r, bev = .02, hole) => { const s = rr(a - bev * 2, b - bev * 2, r); if (hole) s.holes.push(hole); const g = new T.ExtrudeGeometry(s, { depth: d - bev * 2, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 5, curveSegments: 18 }); g.translate(0, 0, -(d - bev * 2) / 2); return g; };
  const tex = (a, b, f) => { const c = document.createElement('canvas'); c.width = a; c.height = b; f(c.getContext('2d'), a, b); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };

  { // softboxes for the metal to reflect
    const e = new T.Scene(); e.background = col('#0d0916'); const p = (c, k, a, b, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(a, b), new T.MeshBasicMaterial({ color: col(c).multiplyScalar(k), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
    p('#fff1df', 9, 7, 2.2, -1, 7, 2); p('#ffe0bd', 6, 1.4, 6, -8, 3, 2); p('#e9e4f5', 4, 1.2, 7, 8, 2, 0); p('#ff6f9f', 1.6, 9, 1, 0, -3, 8); p('#efeaf5', 1.7, 10, 3, 0, 5, -9);
    const g = new T.PMREMGenerator(R); scene.environment = g.fromScene(e, .02).texture; g.dispose();
  }
  /* ---------- the machine ---------- */
  const alu = new T.MeshStandardMaterial({ color: '#d6d5da', metalness: 1, roughness: .27, envMapIntensity: 0 }), dark = new T.MeshPhysicalMaterial({ color: '#07060a', roughness: .16, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 0 }), keyM = new T.MeshLambertMaterial({ color: '#0b0a0f' });
  const metals = [alu, dark, keyM], mk = (g, m, p, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  const sh = laptop ? 2.1 : 3, sw = sh * asp, bz = laptop ? .075 : .07;
  const uni = { on: { value: 0 }, open: { value: 0 }, veil: { value: 1 }, glare: { value: 1 }, amt: { value: 0 } };
  const holeMat = () => new T.ShaderMaterial({ uniforms: uni, transparent: true, blending: T.NoBlending, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float on,open,veil,glare,amt;varying vec2 u;void main(){
      float d=abs(u.y-.5), gap=open*.56, edge=smoothstep(gap,gap+.012+.05*open,d), wide=smoothstep(on*.62,on*.62-.12,abs(u.x-.5));
      float a=mix(0.,1.,max(edge,veil)); vec3 c=vec3(.028,.02,.045)*a*amt;
      float line=exp(-pow(abs(d-gap)*(46.-30.*open),2.))*wide*on*(1.-open*open); c+=vec3(1.,.36,.58)*line+vec3(1.)*pow(line,6.)*.8;
      c+=vec3(1.,.3,.52)*.34*on*(1.-open)*exp(-dot((u-.5)*vec2(2.2,3.4),(u-.5)*vec2(2.2,3.4)))*wide;
      float s=smoothstep(.0,.5,u.y*.7+u.x*.8-.55)*smoothstep(1.35,.75,u.y*.7+u.x*.8); c+=vec3(.75,.7,.95)*s*.085*glare*amt;
      gl_FragColor=vec4(c,a);}` });
  const build = (mirror) => {
    const g = new T.Group(), lid = new T.Group(); g.add(lid); const win = rr(sw, sh, .001);
    if (laptop) {
      const bw = sw + bz * 2 + .06, bd = Math.min(2.7, Math.max(2.1, sw * .66)); g.userData.bd = bd;
      const b = mk(slab(bw, bd, .1, .16, .03), alu, g, 0, -.05, bd / 2 - .02); b.rotation.x = -Math.PI / 2;
      const n = mk(slab(.62, .1, .02, .045, .004), new T.MeshStandardMaterial({ color: '#77747f', metalness: 1, roughness: .5 }), g, 0, -.012, bd - .03); n.rotation.x = -Math.PI / 2;
      const kw = bw * .8, kd = bd * .44, kz = bd * .32, well = mk(slab(kw + .07, kd + .07, .008, .05, .002), new T.MeshStandardMaterial({ color: '#050408', roughness: 1 }), g, 0, .002, kz); well.rotation.x = -Math.PI / 2;
      const rows = [['esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', ''], ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', '*delete'], ['*tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'], ['*caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", '*return'], ['**shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', '**shift'], ['fn', 'ctrl', 'opt', '*cmd', '#', '*cmd', 'opt', '<', '^', '>']];
      const caps = [], wd = (k) => k === '#' ? 5.2 : k.startsWith('**') ? 2.35 : k.startsWith('*') ? 1.6 : 1; rows.forEach((r, j) => { const tot = r.reduce((s, k) => s + wd(k), 0), u = kw / tot; let x = -kw / 2; const top = j === 0 ? 0 : .72 + (j - 1), hh = j === 0 ? .72 : 1, v = kd / 5.72; r.forEach((k) => { const a = wd(k) * u; caps.push({ k: k.replace(/^\*+/, ''), x: x + a / 2, z: kz - kd / 2 + (top + hh / 2) * v, a: a - .022, d: hh * v - .022 }); x += a; }); });
      const inst = new T.InstancedMesh(slab(1, 1, .5, .1, .03), keyM, caps.length), o = new T.Object3D(); caps.forEach((c, i) => { o.position.set(c.x, .016, c.z); o.rotation.x = -Math.PI / 2; o.scale.set(c.a, c.d, .045); o.updateMatrix(); inst.setMatrixAt(i, o.matrix); }); g.add(inst);
      if (!mirror) { const px = 1600, py = Math.round(px * kd / kw), lt = tex(px, py, (c) => { c.fillStyle = 'rgba(240,236,250,.86)'; c.textAlign = 'center'; c.textBaseline = 'middle'; caps.forEach((q) => { if (q.k === '#') return; c.font = `500 ${q.k.length > 1 ? 21 : 34}px Archivo, sans-serif`; c.fillText(q.k, (q.x / kw + .5) * px, ((q.z - kz) / kd + .5) * py); }); }), lm = new T.MeshBasicMaterial({ map: lt, transparent: true, opacity: 0, depthWrite: false }), lg = new T.Mesh(new T.PlaneGeometry(kw, kd), lm); lg.rotation.x = -Math.PI / 2; lg.position.set(0, .0395, kz); g.add(lg); g.userData.legend = lm;
        const dots = tex(64, 512, (c) => { c.fillStyle = 'rgba(20,18,26,.85)'; for (let i = 0; i < 8; i++) for (let j = 0; j < 64; j++) { c.beginPath(); c.arc(4 + i * 8, 4 + j * 8, 1.7, 0, 7); c.fill(); } }); for (const s of [1, -1]) { const sp = new T.Mesh(new T.PlaneGeometry(bw * .055, kd), new T.MeshBasicMaterial({ map: dots, transparent: true, opacity: .8, depthWrite: false })); sp.rotation.x = -Math.PI / 2; sp.position.set(s * bw * .45, .0015, kz); g.add(sp); } }
      const pad = mk(slab(bw * .42, bd * .33, .006, .05, .002), new T.MeshStandardMaterial({ color: '#c4c3c9', metalness: .9, roughness: .36, envMapIntensity: 0 }), g, 0, .001, bd * .775); metals.push(pad.material); pad.rotation.x = -Math.PI / 2;
      const hg = mk(new T.CylinderGeometry(.045, .045, bw * .76, 20), dark, g, 0, .005, 0); hg.rotation.z = Math.PI / 2;
      const lh = sh + bz * 2 + .1; lid.position.set(0, .02, 0); lid.userData.cy = .09 + bz + sh / 2; const fy = .04 + lh / 2;
      mk(slab(bw, lh, .05, .15, .02), alu, lid, 0, fy, -.045); const off = lid.userData.cy - fy, hole = rr(sw, sh, .001); const pts = hole.getPoints(6).map((p) => p.clone().add(new T.Vector2(0, off))).reverse();
      mk(slab(bw - .03, lh - .03, .016, .14, .004, new T.Path(pts)), dark, lid, 0, fy, -.012);
    } else {
      lid.userData.cy = 0; const f = rr(sw, sh, .001).getPoints(6).reverse(); mk(slab(sw + bz * 2 + .05, sh + bz * 2 + .05, .13, .2, .045), alu, lid, 0, 0, -.075); mk(slab(sw + bz * 2, sh + bz * 2, .014, .17, .004, new T.Path(f)), dark, lid, 0, 0, -.006);
      for (const [y, l] of [[.75, .34], [.3, .34]]) mk(slab(.03, l, .05, .012, .006), alu, lid, sw / 2 + bz + .035, y, -.075);
    }
    const s = new T.Mesh(new T.PlaneGeometry(sw, sh), mirror ? new T.MeshBasicMaterial({ color: '#000' }) : holeMat()); s.position.set(0, lid.userData.cy, .001); s.renderOrder = 9; lid.add(s);
    g.userData.lid = lid; g.userData.s = s; return g;
  };
  const rig = new T.Group(), mir = new T.Group(), A = build(false), B = build(true); rig.add(A); mir.add(B); scene.add(rig, mir);

  /* ---------- the room: dark, one warm light, a floor that remembers the laptop ---------- */
  const floorY = laptop ? -.62 : -2.05, floorT = tex(512, 512, (c) => { const g = c.createRadialGradient(256, 256, 20, 256, 256, 256); g.addColorStop(0, 'rgba(38,20,50,.84)'); g.addColorStop(.12, 'rgba(26,14,38,.9)'); g.addColorStop(.3, 'rgba(15,9,25,.97)'); g.addColorStop(.5, 'rgba(11,7,19,1)'); g.addColorStop(1, 'rgba(11,7,19,1)'); c.fillStyle = g; c.fillRect(0, 0, 512, 512); });
  const floor = new T.Mesh(new T.PlaneGeometry(70, 70), new T.MeshBasicMaterial({ map: floorT, transparent: true })); floor.rotation.x = -Math.PI / 2; floor.position.y = floorY; floor.renderOrder = 1; scene.add(floor);
  const pool = new T.Mesh(new T.PlaneGeometry(9, 7), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0, blending: T.AdditiveBlending, map: tex(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,196,120,.5)'); g.addColorStop(.5, 'rgba(232,90,120,.13)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }) })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, floorY + .004, .8); pool.renderOrder = 2; scene.add(pool);
  const shade = new T.Mesh(new T.PlaneGeometry(sw * 1.7, 4.4), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0, map: tex(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(4,1,8,.95)'); g.addColorStop(.5, 'rgba(4,1,8,.5)'); g.addColorStop(1, 'rgba(4,1,8,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }) })); shade.rotation.x = -Math.PI / 2; shade.position.set(0, floorY + .008, laptop ? 1.1 : 0); shade.renderOrder = 3; scene.add(shade);
  const back = new T.Mesh(new T.PlaneGeometry(44, 26), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0, map: tex(512, 320, (c) => { const g = c.createRadialGradient(256, 130, 10, 256, 130, 170); g.addColorStop(0, 'rgba(92,54,122,.8)'); g.addColorStop(.5, 'rgba(50,27,72,.36)'); g.addColorStop(1, 'rgba(11,7,19,0)'); c.fillStyle = g; c.fillRect(0, 0, 512, 320); }) })); back.position.set(0, 4.6, -11); back.renderOrder = 0; scene.add(back);
  const warm = new T.SpotLight('#ffcf95', 0, 24, .42, .8, 1.5); warm.position.set(-4.5, 7.5, 4.5); warm.target.position.set(0, .4, .5); warm.castShadow = !small; warm.shadow.mapSize.set(1024, 1024); warm.shadow.bias = -.0008; scene.add(warm, warm.target);
  const pink = new T.PointLight('#ff4f8b', 0, 7, 1.6); pink.position.set(0, 1.1, 1.3); A.add(pink); const rim = new T.DirectionalLight('#d9ccff', 0); rim.position.set(5, 3, -5); scene.add(rim);
  const n = small ? 40 : 110, dp = new Float32Array(n * 3); for (let i = 0; i < n; i++) { dp[i * 3] = (Math.random() - .5) * 11; dp[i * 3 + 1] = Math.random() * 5 - .8; dp[i * 3 + 2] = (Math.random() - .5) * 8; }
  const dust = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(dp, 3)), new T.PointsMaterial({ size: .022, color: '#ffdcae', transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending })); scene.add(dust);

  /* ---------- camera: a path in the room, then straight into the glass ---------- */
  let leaving = false; const s = { x: laptop ? 5.4 : 2.6, y: laptop ? .5 : -.6, z: laptop ? 7.6 : 9.5, tx: 0, ty: laptop ? .6 : 0, tz: .5, in: 0, ry: laptop ? -.85 : -.7, rise: laptop ? -1.5 : -2.4, lid: laptop ? 1.25 : .1, lit: 0, glow: 0, float: 1 };
  const qa = new T.Quaternion(), qb = new T.Quaternion(), pe = new T.Vector3(), up = new T.Vector3(0, 1, 0), m4 = new T.Matrix4(), look = new T.Vector3(), pv = new T.Matrix4(), t0 = performance.now(), fit = Math.max(1, (laptop ? 1.62 : .5) / asp) ** .8;
  const bend = () => { const sc = A.userData.s; pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(sc.matrixWorld); const e = pv.elements, r = (i) => [e[i] * sw / w, -e[4 + i] * sh / h, -e[i] * sw / 2 + e[4 + i] * sh / 2 + e[12 + i]], X = r(0), Y = r(1), Q = r(3), H = [0, 1, 2].map((i) => [(X[i] + Q[i]) * w / 2, (Q[i] - Y[i]) * h / 2, Q[i]]), k = H[2][2]; if (k <= 0) return; const f = (v) => (v / k).toFixed(9);
    body.style.transform = `matrix3d(${f(H[0][0])},${f(H[0][1])},0,${f(H[0][2])},${f(H[1][0])},${f(H[1][1])},0,${f(H[1][2])},0,0,1,0,${f(H[2][0])},${f(H[2][1])},0,1)`; };
  const draw = () => {
    const t = (performance.now() - t0) / 1000, k = (1 - s.in) * s.float;
    rig.position.y = s.rise + Math.sin(t * .9) * .045 * k; rig.rotation.set(Math.sin(t * .6) * .012 * k, s.ry + Math.sin(t * .45) * .02 * k, Math.sin(t * .7) * .01 * k); A.userData.lid.rotation.x = laptop ? s.lid - .2 : -s.lid;
    mir.position.set(0, 2 * floorY - rig.position.y, 0); mir.rotation.set(-rig.rotation.x, rig.rotation.y, -rig.rotation.z); mir.scale.y = -1; B.userData.lid.rotation.x = A.userData.lid.rotation.x;
    metals.forEach((m) => { m.envMapIntensity = s.lit * (m === dark ? .55 : m === keyM ? .3 : 1.05); }); if (A.userData.legend) A.userData.legend.opacity = s.lit * .8; uni.amt.value = s.lit;
    warm.intensity = 215 * s.lit; rim.intensity = .55 * s.lit; back.material.opacity = s.lit; pool.material.opacity = s.lit * .9; shade.material.opacity = s.lit * .85; dust.material.opacity = s.lit * .5; dust.position.y = Math.sin(t * .2) * .2; dust.rotation.y = t * .015;
    pink.intensity = s.glow * 9; B.userData.s.material.color.setRGB(.42 * s.glow, .16 * s.glow, .32 * s.glow); floor.material.opacity = 1;
    scene.updateMatrixWorld(); const sc = A.userData.s, d = sh / 2 / Math.tan(cam.fov * Math.PI / 360); sc.getWorldQuaternion(qb); pe.set(0, 0, d).applyMatrix4(sc.matrixWorld);
    cam.position.set(s.x * fit, s.y + (s.y - .8) * (fit - 1), s.z * fit); look.set(s.tx, s.ty, s.tz); qa.setFromRotationMatrix(m4.lookAt(cam.position, look, up)); cam.position.lerp(pe, s.in); cam.quaternion.copy(qa).slerp(qb, Math.min(1, s.in * (1.6 - .6 * s.in))); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    if (!leaving) bend(); R.render(scene, cam);
  };
  const size = () => { w = root.clientWidth; h = innerHeight; R.setSize(w, h); };
  size(); body.style.transformOrigin = '0 0'; const lay = () => { if (root.clientWidth !== w || Math.abs(innerHeight - h) > 90) finish(); };

  /* ---------- choreography ---------- */
  const q = (x) => document.querySelector(x), rv = window.heroReveal = { l: 0, p: 0 }, card = { y: -520 }, lan = q('#lanyard'), word = q('#scrawl'), h1 = q('.intro h1'), p1 = q('.intro>p'), bt = q('.intro .btns'), bar = q('.worldbar'), flat = !hero; let over = false;
  if (flat) rv.l = rv.p = 1; window.swapScrawl && swapScrawl('designer'); word.textContent = 'designer';
  h1.innerHTML = h1.textContent.split(' ').map((x) => `<span class="wd"><span>${x}</span></span>`).join(' '); const wds = h1.querySelectorAll('.wd>span');
  const hang = () => { lan.style.translate = `0 ${card.y}px`; }; hang(); gsap.set(word, { clipPath: 'inset(-20% 105% -30% -5%)', transition: 'none' }); gsap.set(wds, { yPercent: 115 }); gsap.set([p1, bt, bar], { autoAlpha: 0, y: 18 });
  const finish = () => { if (over) return; over = true; tl.kill(); gsap.ticker.remove(draw); removeEventListener('resize', lay); ['wheel', 'touchmove'].forEach((e) => removeEventListener(e, skip)); removeEventListener('keydown', key);
    rv.l = rv.p = 1; gsap.set([word, ...wds, p1, bt, bar], { clearProps: 'all' }); h1.textContent = h1.textContent; lan.style.translate = ''; body.style.transform = body.style.transformOrigin = ''; root.classList.remove('op', 'op-on'); window.heroPause = false; window.introOn = false; hero && hero.wake(); setTimeout(() => window.swapScrawl && swapScrawl(''), 3000);
    try { sessionStorage.setItem('introSeen', '1'); } catch { /* private mode */ } box.remove(); R.dispose(); R.forceContextLoss(); done(); };
  const skip = () => { if (over || leaving) return; leaving = true; tl.pause(); gsap.to(box, { opacity: 0, duration: .35, onComplete: finish }); body.style.transform = ''; gsap.to(rv, { l: 1, p: 1, duration: .3 }); removeEventListener('wheel', skip); };
  const key = (e) => { if (e.key === 'Escape') skip(); };
  document.getElementById('skip').onclick = skip; addEventListener('keydown', key); addEventListener('wheel', skip, { passive: true }); addEventListener('touchmove', skip, { passive: true }); addEventListener('resize', lay);

  const tl = window.introTL = gsap.timeline({ onComplete: finish, defaults: { ease: 'power2.inOut' } });
  tl.to(s, { lit: 1, duration: 2.4, ease: 'power1.inOut' }, .1).to(s, { rise: 0, ry: laptop ? .34 : .3, duration: 3, ease: 'power3.out' }, 0)
    .to(s, { x: laptop ? 1.5 : .7, y: laptop ? 2.5 : .5, z: laptop ? 7.3 : 9.2, ty: laptop ? .85 : 0, duration: 3.6, ease: 'power2.inOut' }, 0)
    .to(s, { lid: laptop ? 0 : .02, duration: 1.9, ease: 'power3.inOut' }, .5)
    .add('wake', 2.75).add(() => { window.heroPause = false; hero && hero.wake(); }, 'wake-=.35')
    .to(uni.on, { value: 1, duration: .55, ease: 'power3.out' }, 'wake').to(s, { glow: 1, duration: .8 }, 'wake').set(uni.veil, { value: 0 }, 'wake+=.5')
    .to(uni.open, { value: 1, duration: .85, ease: 'power3.inOut' }, 'wake+=.5').to(s, { glow: .55, duration: 1.4 }, 'wake+=1')
    .to(rv, { l: 1, duration: 1.7, ease: 'power1.out' }, 'wake+=.75').to(word, { clipPath: 'inset(-20% -5% -30% -5%)', duration: .75, ease: 'power1.inOut' }, 'wake+=1.9')
    .to(rv, { p: 1, duration: 1.25, ease: 'back.out(1.35)' }, 'wake+=1.5')
    .to(s, { x: laptop ? -1.7 : -.8, y: laptop ? 1.9 : .4, z: laptop ? 6 : 7.8, ry: laptop ? -.08 : -.06, duration: 3.3, ease: 'sine.inOut' }, 'wake+=.7')
    .to(wds, { yPercent: 0, duration: .8, stagger: .07, ease: 'power3.out' }, 'wake+=2.2').to(p1, { autoAlpha: 1, y: 0, duration: .7 }, 'wake+=2.9').to(card, { y: 0, duration: 1.3, ease: 'bounce.out', onUpdate: hang }, 'wake+=2.3').to([bt, bar], { autoAlpha: 1, y: 0, duration: .6, stagger: .15 }, 'wake+=3.3')
    .add('enter', 'wake+=3.7').to(s, { in: 1, duration: 2.5, ease: 'power3.inOut' }, 'enter').to(uni.glare, { value: 0, duration: 1.7 }, 'enter').to(s, { ry: 0, glow: 0, duration: 2.2 }, 'enter');
  tl.timeScale(1.1); window.introOn = true; draw(); root.classList.add('op-on'); gsap.ticker.add(draw);
});
