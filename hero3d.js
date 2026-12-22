/* Inside Hitisha's World: the 3D studio behind the hero. Loaded after the page is readable;
   if WebGL is missing, the flat illustration stays. Units: the laptop is about 3.6 wide, the desk is y = 0. */
window.GLYPHS = {"H":{"w":999,"d":[["M",79,0],["L",79,688],["L",305,688],["L",305,438],["L",694,438],["L",694,688],["L",920,688],["L",920,0],["L",694,0],["L",694,261],["L",305,261],["L",305,0]]},"I":{"w":384,"d":[["M",79,0],["L",79,688],["L",305,688],["L",305,0]]},"T":{"w":863,"d":[["M",319,0],["L",319,511],["L",24,511],["L",24,688],["L",839,688],["L",839,511],["L",544,511],["L",544,0]]},"S":{"w":875,"d":[["M",460,-12],["Q",373,-12,298,-2],["Q",223,9,167,34],["Q",111,59,79,104],["Q",47,149,47,218],["L",47,224],["Q",47,227,48,231],["L",268,231],["Q",267,227,267,223],["Q",267,219,267,215],["Q",267,185,288,168],["Q",310,151,349,144],["Q",388,138,440,138],["Q",461,138,484,139],["Q",506,140,528,144],["Q",549,147,566,152],["Q",582,158,592,168],["Q",603,178,603,192],["Q",603,212,580,223],["Q",557,234,518,240],["Q",480,247,432,252],["Q",383,258,332,266],["Q",280,274,232,288],["Q",184,303,145,328],["Q",106,352,84,390],["Q",61,429,61,485],["Q",61,542,90,583],["Q",120,624,172,650],["Q",224,675,293,688],["Q",362,700,440,700],["Q",520,700,588,688],["Q",655,676,705,650],["Q",755,625,783,586],["Q",811,546,811,491],["L",811,478],["L",592,478],["L",592,484],["Q",592,505,576,520],["Q",561,536,530,546],["Q",498,555,450,555],["Q",396,555,361,548],["Q",326,542,310,530],["Q",293,519,293,505],["Q",293,486,316,475],["Q",338,464,377,458],["Q",416,452,464,446],["Q",512,441,564,433],["Q",615,425,663,412],["Q",711,398,750,374],["Q",789,350,812,314],["Q",835,277,835,223],["Q",835,140,786,88],["Q",737,36,652,12],["Q",568,-12,460,-12]]},"A":{"w":943,"d":[["M",12,0],["L",347,688],["L",596,688],["L",932,0],["L",689,0],["L",643,101],["L",290,101],["L",244,0],["M",361,261],["L",571,261],["L",516,389],["Q",512,397,506,413],["Q",500,428,494,446],["Q",487,464,481,481],["Q",475,498,471,509],["L",464,509],["Q",457,491,448,469],["Q",439,446,431,424],["Q",423,402,417,388]]},"{":{"w":376,"d":[["M",340,-160],["Q",280,-160,238,-155],["Q",195,-149,169,-137],["Q",142,-124,130,-102],["Q",117,-79,117,-44],["L",117,195],["Q",117,215,105,227],["Q",92,239,73,244],["Q",53,250,30,250],["L",30,329],["Q",51,329,71,335],["Q",91,341,104,353],["Q",117,366,117,386],["L",117,621],["Q",117,657,130,679],["Q",143,701,170,714],["Q",197,727,239,732],["Q",281,737,340,737],["L",340,644],["Q",325,644,308,642],["Q",290,639,276,630],["Q",263,621,262,602],["L",252,397],["Q",251,348,227,321],["Q",203,294,152,294],["L",152,285],["Q",187,285,208,272],["Q",230,260,240,236],["Q",250,212,252,178],["L",262,-24],["Q",264,-42,277,-52],["Q",289,-61,307,-64],["Q",325,-67,340,-67]]},"}":{"w":376,"d":[["M",37,736],["Q",96,736,139,731],["Q",181,725,208,713],["Q",234,700,246,678],["Q",259,655,259,620],["L",259,381],["Q",259,361,271,349],["Q",284,337,304,332],["Q",324,326,346,326],["L",346,247],["Q",326,247,306,241],["Q",286,235,272,223],["Q",259,210,259,190],["L",259,-45],["Q",259,-80,246,-103],["Q",233,-125,206,-138],["Q",179,-151,137,-156],["Q",95,-161,37,-161],["L",37,-68],["Q",51,-68,69,-66],["Q",86,-63,100,-53],["Q",113,-44,114,-26],["L",124,179],["Q",126,228,150,255],["Q",174,282,224,282],["L",224,291],["Q",190,291,168,304],["Q",147,316,136,341],["Q",126,365,124,398],["L",114,600],["Q",113,618,100,628],["Q",87,637,69,640],["Q",52,643,37,643]]}};
window.startHero = (THREE) => {
  const hero = document.getElementById('top'), $ = (id) => document.getElementById(id), T = THREE;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = () => innerWidth <= 900;
  const canvas = document.createElement('canvas'); canvas.className = 'gl'; canvas.setAttribute('aria-hidden', 'true');
  const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.outputColorSpace = T.SRGBColorSpace;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 1, 90);

  /* ---------- materials, textures, small builders ---------- */
  const col = (c) => new T.Color(c), M = (color, rough = .62, metal = 0, x = {}) => new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...x });
  const PINK = '#E8336F', DEEP = '#B8174F', CREAM = '#F6EDE0', PLUM = '#4B1D4F', INK = '#1B1524', LAMP = '#FFC877';
  { // a soft studio to reflect: two softboxes in a dim plum room
    const env = new T.Scene(); env.background = col('#3a3454');
    const box = (c, k, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: col(c).multiplyScalar(k), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
    box('#ffe9cf', 7, 5, 4, -5, 6, 5); box('#b9b0ff', 3, 4, 6, 7, 2, 3); box('#ff8fb5', 1.5, 6, 2, 0, -4, 6);
    const pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(env, .04).texture; pm.dispose();
  }
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.userData = { g, c }; return t; };
  const mesh = (geo, mat, x = 0, y = 0, z = 0, p) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; if (p) p.add(m); return m; };
  const group = (x = 0, y = 0, z = 0, p = scene) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
  const rrect = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
  const slab = (w, h, d, r = .06, b = .02) => { const g = new T.ExtrudeGeometry(rrect(w - b * 2, h - b * 2, r), { depth: Math.max(.001, d - b * 2), bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 6 }); g.center(); return g; };
  const lathe = (pts, n = 48) => new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), n);
  const rod = (a, b, r, mat, p) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), m = mesh(new T.CylinderGeometry(r, r, A.distanceTo(B), 16), mat, 0, 0, 0, p); m.position.copy(A).lerp(B, .5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize()); return m; };
  const ball = (r, mat, x, y, z, p, n = 32) => mesh(new T.SphereGeometry(r, n, n * .7 | 0), mat, x, y, z, p);
  const blobT = tex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(40,14,40,.85)'); r.addColorStop(.55, 'rgba(40,14,40,.38)'); r.addColorStop(1, 'rgba(40,14,40,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const ao = (w, d, p, k = .7, x = 0, z = 0) => { const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: blobT, transparent: true, opacity: k, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, .012, z); p.add(m); return m; };
  const glyph = (ch, depth, bevel) => { const sp = new T.ShapePath(); for (const [o, ...a] of GLYPHS[ch].d) o === 'M' ? sp.moveTo(...a) : o === 'L' ? sp.lineTo(...a) : sp.quadraticCurveTo(...a); const g = new T.ExtrudeGeometry(sp.toShapes(), { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 14 }); return g; };

  /* springs: v chases t */
  const springs = [], spr = (v = 0, k = .09, d = .8) => { const s = { v, t: v, s: 0, k, d }; springs.push(s); return s; };

  /* ---------- room ---------- */
  const wallM = M('#3c3661', .95), wall = mesh(new T.PlaneGeometry(120, 80), wallM, 0, 10, -5, scene); wall.castShadow = false;
  const deskM = M('#f0e6d0', .85), desk = mesh(new T.PlaneGeometry(120, 40), deskM, 0, 0, 14.95, scene); desk.rotation.x = -Math.PI / 2; desk.castShadow = false;
  { const t = new T.Mesh(new T.PlaneGeometry(120, 3), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(8, 128, (g) => { const r = g.createLinearGradient(0, 128, 0, 0); r.addColorStop(0, 'rgba(20,10,34,.6)'); r.addColorStop(1, 'rgba(20,10,34,0)'); g.fillStyle = r; g.fillRect(0, 0, 8, 128); }) })); t.position.set(0, 1.5, -4.98); scene.add(t); } // wall meets desk
  scene.add(new T.HemisphereLight('#cfc6ff', '#5a3350', .75));
  const key = new T.DirectionalLight('#ffeedd', 2.1); key.position.set(-7, 13, 11); key.castShadow = true; key.shadow.mapSize.set(phone() ? 1024 : 2048, phone() ? 1024 : 2048); key.shadow.radius = 5; key.shadow.bias = -.0006; key.shadow.normalBias = .03;
  Object.assign(key.shadow.camera, { left: -13, right: 13, top: 14, bottom: -9, near: 1, far: 45 }); scene.add(key, key.target);
  const rim = new T.PointLight('#ff5c93', 17, 16, 1.8); rim.position.set(8, 5, -1.5); scene.add(rim);

  /* ---------- HITISHA ---------- */
  const letterM = M('#7d73ad', .5), sideM = M('#4c4578', .7), word = group(0, 0, -4.9), letters = []; let wordW = 0;
  for (const ch of 'HITISHA') { const g = glyph(ch, 260, 16), m = mesh(g, [letterM, sideM]), w = GLYPHS[ch].w, h = group(wordW + w / 2, 0, 0, word); m.position.set(-w / 2, 0, 0); h.add(m); letters.push({ h, x: wordW + w / 2, rx: spr(0, .05, .84), ry: spr(0, .05, .84), z: spr(0, .05, .84) }); wordW += w - 34; }
  wordW += 34;

  /* ---------- everything on the desk ---------- */
  const set = group(), acts = [], act = (g, o) => { g.userData.act = Object.assign({ hov: spr(0, .12, .74), hop: spr(0, .1, .8) }, o); acts.push(g); return g; };

  /* spotlight */
  const steel = M('#cfcad9', .28, .85), lamp = group(-1.75, 0, -.7, set), lampM = M(PINK, .38, .05, { side: 2 });
  ao(2.2, 1.8, lamp, .8); mesh(lathe([[0, 0], [.72, 0], [.74, .05], [.7, .12], [.3, .2], [.12, .3], [0, .3]]), M(DEEP, .4), 0, 0, 0, lamp);
  rod([0, .2, 0], [-.62, 1.85, 0], .05, steel, lamp); rod([-.62, 1.85, 0], [.42, 3.05, .1], .05, steel, lamp);
  { const j = mesh(new T.CylinderGeometry(.14, .14, .2, 24), lampM, -.62, 1.85, 0, lamp); j.rotation.x = Math.PI / 2; }
  const head = group(.42, 3.05, .1, lamp), hood = group(0, 0, 0, head); // looks down +z
  { const s = mesh(lathe([[.12, -.12], [.2, -.1], [.24, .1], [.4, .36], [.62, .78], [.65, .8], [.6, .8], [.38, .4], [.2, .14]]), lampM, 0, 0, 0, hood); s.rotation.x = Math.PI / 2; const c = mesh(new T.CylinderGeometry(.13, .16, .24, 24), M('#8f1240', .5), 0, 0, -.16, hood); c.rotation.x = Math.PI / 2;
    const b = new T.Mesh(new T.SphereGeometry(.25, 20, 14), new T.MeshBasicMaterial({ color: '#fff0cf' })); b.position.z = .46; hood.add(b); }
  const spot = new T.SpotLight(LAMP, 150, 14, .5, .75, 1.7); spot.position.set(0, 0, .5); head.add(spot); scene.add(spot.target); spot.castShadow = !phone(); spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -.001; spot.shadow.radius = 4;
  const beamM = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, blending: T.AdditiveBlending, uniforms: { c: { value: col('#ffc66e') }, k: { value: .62 } },
    vertexShader: 'varying float h;varying vec3 n,v;void main(){h=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform vec3 c;uniform float k;varying float h;varying vec3 n,v;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(c,1.)*k*e*pow(h,1.5);}' });
  const beam = new T.Mesh(new T.CylinderGeometry(.5, 1.95, 3.6, 48, 1, true), beamM); beam.rotation.x = -Math.PI / 2; beam.position.z = 2.5; head.add(beam);
  const aim = { x: spr(.9, .035, .86), y: spr(0, .035, .86), z: spr(.5, .035, .86) };

  /* books */
  const spine = (t, bg, fg) => tex(512, 96, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 512, 96); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(24, 0, 8, 96); g.fillRect(480, 0, 8, 96); g.fillStyle = fg; g.font = '700 46px Archivo, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, 50, 420); });
  const books = act(group(-.1, 0, .75, set), { tip: 'my bookshelf', click: () => shelf() }), bookList = []; ao(2.6, 2, books, .9);
  [['Federated learning', '#3444d6', '#fff', 1.7, .31, 1.15, .05], ['Poems, mostly', '#F6EDE0', INK, 1.5, .27, 1.05, -.1], ['DBMS, BCNF', PINK, '#fff', 1.58, .24, 1.1, .08], ['Pitch decks', LAMP, INK, 1.34, .22, .95, -.16]].reduce((y, [t, bg, fg, w, h, d, r]) => {
    const b = group(0, y + h / 2, 0, books), c = M(bg, .7); b.rotation.y = r;
    for (const s of [1, -1]) { const p = mesh(slab(w, d, .045, .03, .012), c, 0, s * (h / 2 - .022), 0, b); p.rotation.x = Math.PI / 2; }
    mesh(new T.BoxGeometry(w - .08, h - .08, d - .09), M('#fbf3e2', .95), 0, 0, -.03, b);
    const f = mesh(slab(w, h, .05, .03, .012), c, 0, 0, d / 2 - .02, b), l = new T.Mesh(new T.PlaneGeometry(w * .96, h * .82), M('#fff', .7, 0, { map: spine(t, bg, fg) })); l.position.z = .028; l.receiveShadow = true; f.add(l);
    bookList.push({ b, y: y + h / 2, r }); return y + h; }, 0);

  /* laptop */
  const alu = M('#c9c4d6', .34, .55), lap = act(group(2.35, 0, .1, set), { tip: 'open my projects', click: () => go() }); lap.rotation.y = -.1; ao(5, 3.6, lap, .95, 0, .1);
  { const b = mesh(slab(3.7, 2.4, .13, .16, .03), alu, 0, .075, .15, lap); b.rotation.x = -Math.PI / 2;
    const well = mesh(slab(3.24, 1.12, .012, .05, .003), M('#28233d', .8), 0, .142, -.24, lap); well.rotation.x = -Math.PI / 2;
    const k = new T.InstancedMesh(slab(.2, .185, .05, .03, .012), M('#46405f', .7), 65), o = new T.Object3D(); for (let i = 0; i < 65; i++) { o.position.set(-1.44 + (i % 13) * .24, .165, -.68 + (i / 13 | 0) * .218); o.rotation.x = -Math.PI / 2; o.updateMatrix(); k.setMatrixAt(i, o.matrix); } k.receiveShadow = true; lap.add(k);
    const pad = mesh(slab(1.15, .6, .008, .06, .002), M('#b4aec4', .4, .4), 0, .143, .8, lap); pad.rotation.x = -Math.PI / 2; }
  const lid = group(0, .13, -1.02, lap), lidA = spr(calm ? -.2 : 1.45, .03, .88);
  mesh(slab(3.7, 2.46, .1, .16, .03), alu, 0, 1.23, -.03, lid); mesh(slab(3.6, 2.36, .02, .13, .006), M('#0b0913', .35), 0, 1.23, .03, lid);
  const scrT = tex(1024, 640, () => {}), scr = new T.Mesh(new T.PlaneGeometry(3.4, 2.125), new T.MeshBasicMaterial({ map: scrT })); scr.position.set(0, 1.24, .046); lid.add(scr);
  const glow = new T.PointLight('#b9a2ff', 7, 5, 1.8); glow.position.set(0, 1.1, 1); lid.add(glow);
  const SCREENS = {
    home: ['#1d1934', [['const ', '#ff7ba5', 'hitisha', '#fff', ' = {', '#fff'], ['  builds: ', '#fff', '"apps + ML"', '#8fd9b6', ',', '#fff'], ['  writes: ', '#fff', '"poems"', '#8fd9b6', ',', '#fff'], ['  needs: ', '#fff', '"snacks first"', '#ffc877', ',', '#fff'], ['}', '#fff'], [], ['hitisha.', '#fff', 'ship', '#ff7ba5', '()', '#fff']]],
    design: ['#5a1238', [['open ', '#ffc877', 'visual-stories/', '#fff'], [], ['  saanjh', '#ff9dbb'], ['  cyra', '#ff9dbb'], ['  hap-cafe', '#ff9dbb'], ['  overthinking', '#ff9dbb'], ['  build-24', '#ff9dbb']]],
    writing: ['#33203a', [['draft ', '#ffc877', 'untitled.txt', '#fff'], [], ['Be messy, they said,', '#f6ede0'], ['like chaos was a flaw', '#f6ede0'], [], ['words: ', '#ff9dbb', 'mostly felt', '#fff']]],
    tech: ['#101a5c', [['train ', '#ff7ba5', '--federated', '#fff'], [], ['device 1  ', '#fff', 'data stays', '#8fd9b6'], ['device 2  ', '#fff', 'data stays', '#8fd9b6'], ['device 3  ', '#fff', 'data stays', '#8fd9b6'], [], ['model     ', '#fff', 'learns', '#ffc877']]],
    experience: ['#4a1a26', [['agenda ', '#ffc877', 'today', '#fff'], [], ['  pitch sponsors', '#fff'], ['  plan the event', '#fff'], ['  run the room', '#fff'], ['  eat', '#ff9dbb'], ['  repeat', '#fff']]]
  };
  let mode = 'home', shown = 0, caret = true;
  const paintScreen = () => { const { g } = scrT.userData, [bg, lines] = SCREENS[mode]; g.fillStyle = bg; g.fillRect(0, 0, 1024, 640); const r = g.createRadialGradient(280, 100, 20, 280, 100, 900); r.addColorStop(0, 'rgba(255,255,255,.16)'); r.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = r; g.fillRect(0, 0, 1024, 640);
    ['#ff5f6d', '#ffc877', '#8fd9b6'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(52 + i * 40, 48, 12, 0, 7); g.fill(); });
    g.font = '500 48px "JetBrains Mono", monospace'; g.textBaseline = 'middle'; let left = shown, x = 44, y = 0;
    for (const [n, l] of lines.entries()) { if (left <= 0) break; x = 44; y = 128 + n * 70; for (let i = 0; i < l.length && left > 0; i += 2) { const s = l[i].slice(0, left); left -= l[i].length; g.fillStyle = l[i + 1]; g.fillText(s, x, y); x += g.measureText(s).width; } left--; }
    if (caret) { g.fillStyle = '#ff7ba5'; g.fillRect(x + 6, (y || 128) - 26, 24, 50); } scrT.needsUpdate = true; };

  /* ---------- props: one corner per world ---------- */
  const worlds = {}, world = (n) => { const g = group(0, 0, 0, set); worlds[n] = { g, s: spr(n === 'home' ? 1 : 0, .07, .78), items: [] }; g.visible = n === 'home'; return worlds[n]; };
  const put = (w, x, y, z, o = {}) => { const g = group(x, y, z, w.g); g.userData.base = { x, y, z, rx: o.rx || 0, ry: o.ry || 0, rz: o.rz || 0, bob: o.bob || 0, ph: w.items.length * 1.7 }; w.items.push(g); if (o.play) act(g, o); return g; };
  const lazy = {};

  { /* home: the food corner */
    const w = world('home');
    const juice = put(w, 4.72, 0, .15, { play: 'tilt', tip: 'one juice' }); ao(1.1, 1.1, juice);
    const glass = new T.MeshPhysicalMaterial({ color: '#fff', roughness: .06, transparent: true, opacity: .24, side: 2, depthWrite: false });
    const gl = mesh(lathe([[0, .02], [.27, .02], [.29, .06], [.37, 1.3], [.35, 1.3], [.275, .09], [0, .09]]), glass, 0, 0, 0, juice); gl.castShadow = false; mesh(lathe([[0, .09], [.268, .09], [.338, 1.05], [0, 1.05]]), M('#ff9222', .28), 0, 0, 0, juice);
    rod([.05, .3, 0], [-.16, 1.62, 0], .038, M(PINK, .4), juice); rod([-.16, 1.62, 0], [-.42, 1.78, 0], .038, M(PINK, .4), juice);
    const sl = mesh(new T.CylinderGeometry(.23, .23, .05, 36), [M('#ff8a14', .5), 0, 0], .33, 1.28, .05, juice), st = tex(256, 256, (g) => { g.fillStyle = '#ff9a2b'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff1d0'; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.fill(); for (let i = 0; i < 9; i++) { g.fillStyle = '#ffa938'; g.beginPath(); g.moveTo(128 + 12 * Math.cos(i * .698 + .35), 128 + 12 * Math.sin(i * .698 + .35)); g.arc(128, 128, 100, i * .698 + .06, i * .698 + .638); g.fill(); } }), sm = M('#fff', .4, 0, { map: st }); sl.material = [M('#ff8a14', .5), sm, sm]; sl.rotation.set(Math.PI / 2, .3, 0);

    const puri = put(w, 5.45, 0, 1, { play: 'pop', tip: 'pani puri, obviously' }); ao(2, 1.7, puri);
    mesh(lathe([[0, .03], [.42, .03], [.78, .12], [.8, .15], [.76, .15], [.42, .07], [0, .07]]), M('#3444d6', .3), 0, 0, 0, puri);
    const crisp = M('#e2a243', .6), hole = M('#6b3d13', .9), green = M('#74ad35', .25); w.puris = [];
    for (const [x, z, r, y] of [[-.38, .12, .27, 0], [.12, .3, .28, 0], [.42, -.1, .26, 0], [-.06, -.26, .27, 0], [.02, .03, .27, .37]]) { const p = group(x, .08 + r * .92 + y, z, puri), s = new T.SphereGeometry(r, 30, 22, 0, 6.283, .58, 2.6), a = s.attributes.position; for (let i = 0; i < a.count; i++) { const k = 1 + .035 * Math.sin(a.getX(i) * 37 + a.getZ(i) * 29) * Math.cos(a.getY(i) * 33); a.setXYZ(i, a.getX(i) * k, a.getY(i) * .95, a.getZ(i) * k); } s.computeVertexNormals(); mesh(s, crisp, 0, 0, 0, p); crisp.side = 2;
      const d = mesh(new T.TorusGeometry(r * .55, r * .06, 8, 24), hole, 0, r * .79, 0, p); d.rotation.x = Math.PI / 2; mesh(new T.CylinderGeometry(r * .53, r * .4, .05, 24), green, 0, r * .7, 0, p); for (let i = 0; i < 4; i++) ball(r * .1, M(i % 2 ? '#fff3d6' : DEEP, .5), Math.cos(i * 1.6) * r * .27, r * .84, Math.sin(i * 1.6) * r * .27, p, 8); p.rotation.set(.32 + z * .2, 0, -x * .5); w.puris.push({ p, y: p.position.y }); }

    const ice = put(w, 6.55, 0, .1, { play: 'wobble', tip: 'also yes' }); ao(1.5, 1.4, ice);
    const cup = mesh(lathe([[0, 0], [.4, 0], [.42, .04], [.1, .1], [.07, .3], [.16, .4], [.5, .62], [.66, 1], [.62, 1], [.46, .68], [0, .5]]), new T.MeshPhysicalMaterial({ color: '#a9d2f2', roughness: .1, transparent: true, opacity: .72, side: 2 }), 0, 0, 0, ice);
    const scoop = (c, x, y, z, r) => { const g = new T.SphereGeometry(r, 54, 40), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), k = 1 + .03 * Math.sin(X * 21 + Z * 9) * Math.sin(Y * 25 + X * 7) + (Y < -r * .35 ? .09 * (1 + Math.sin(Math.atan2(Z, X) * 9) * .5) : 0); a.setXYZ(i, X * k, Y * k, Z * k); } g.computeVertexNormals(); return mesh(g, M(c, .75), x, y, z, ice); };
    scoop('#f59ab9', -.28, 1.05, .1, .36); scoop('#6d3b25', .3, 1.06, .02, .35); scoop('#fff0d6', .02, 1.42, .06, .38);
    { const g = new T.SphereGeometry(.4, 40, 16, 0, 6.283, 0, 1.5), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), th = Math.atan2(Z, X), f = Math.max(0, 1 - Y / .22); if (Y < .22) a.setY(i, .22 - f * .16 * (1 + Math.sin(th * 7))); } g.computeVertexNormals(); mesh(g, M('#3f1d12', .2, 0, { side: 2 }), .02, 1.44, .06, ice); }
    ball(.13, M('#c8103f', .16), .02, 1.93, .08, ice); rod([.02, 2.03, .08], [.16, 2.28, .04], .014, M('#4e8a3a', .6), ice); { const wf = mesh(slab(.17, .95, .1, .03, .015), M('#d29a50', .85), .42, 1.65, -.14, ice); wf.rotation.set(-.12, .2, -.5); }

    const fruit = put(w, 7.32, 0, .6, { play: 'roll', tip: 'fine, some fruit' }); ao(1.5, 1.3, fruit);
    const or = group(-.32, .33, .1, fruit); { const g = new T.SphereGeometry(.33, 40, 30), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const k = 1 + .006 * Math.sin(i * 12.9); a.setXYZ(i, a.getX(i) * k, a.getY(i) * k * .95, a.getZ(i) * k); } mesh(g, M('#ff8420', .5), 0, 0, 0, or); const lf = mesh(new T.SphereGeometry(.12, 14, 8), M('#4e8a3a', .5), .08, .33, 0, or); lf.scale.set(1.2, .18, .6); lf.rotation.z = .4; }
    const ap = group(.33, .33, .22, fruit); mesh(lathe(new T.SplineCurve([[0, -.26], [.1, -.3], [.24, -.24], [.35, -.02], [.35, .14], [.25, .28], [.1, .28], [0, .2]].map((v) => new T.Vector2(...v))).getPoints(40).map((v) => [Math.max(0, v.x), v.y])), M('#cc1836', .24), 0, 0, 0, ap); rod([0, .2, 0], [.07, .46, 0], .02, M('#4a2718', .8), ap);
    { const c = new T.CatmullRomCurve3([[-.62, .72, 0], [-.4, .42, 0], [0, .3, 0], [.4, .42, 0], [.62, .74, 0]].map((v) => new T.Vector3(...v))), g = new T.TubeGeometry(c, 40, .14, 14), a = g.attributes.position, q = new T.Vector3(); for (let i = 0; i < a.count; i++) { const u = (i / 15 | 0) / 40, k = Math.min(1, .22 + Math.sin(u * Math.PI) * 1.5); c.getPointAt(u, q); a.setXYZ(i, q.x + (a.getX(i) - q.x) * k, q.y + (a.getY(i) - q.y) * k, a.getZ(i) * k); } g.computeVertexNormals(); const b = mesh(g, M('#f7c92f', .5), .02, -.13, -.32, fruit); b.rotation.y = .15; }
    w.fruit = { or, ap }; w.ice = ice;
    note(w, 4.5, 3.6, -2, '#ffe08a', ['kal ho', 'na ho'], -.1, .05, 1.25); note(w, .75, 4.02, -2.6, '#cfc1e8', ['3:07 am:', 'big idea'], .1, .08, 1.05);
  }
  function note(w, x, y, z, bg, lines, rz, bob, size = 1.15, font = '700 104px Caveat, cursive', fg = INK) {
    const t = tex(384, 384, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 384, 384); const r = g.createLinearGradient(0, 0, 384, 384); r.addColorStop(0, 'rgba(255,255,255,.3)'); r.addColorStop(1, 'rgba(70,20,50,.14)'); g.fillStyle = r; g.fillRect(0, 0, 384, 384); g.fillStyle = fg; g.font = font; g.textBaseline = 'middle'; lines.forEach((l, i) => g.fillText(l, 36, 192 + (i - (lines.length - 1) / 2) * 98, 320)); });
    const g = new T.PlaneGeometry(size, size, 16, 16), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const u = a.getX(i) / size + .5, v = .5 - a.getY(i) / size; a.setZ(i, .2 * size * Math.pow(v, 2.4) + .13 * size * Math.pow(u * v, 2)); } g.computeVertexNormals();
    const h = put(w, x, y, z, { rz, bob, play: 'flutter' }); mesh(g, M('#fff', .85, 0, { map: t, side: 2 }), 0, 0, 0, h); ball(.075, M(PINK, .25), 0, size * .43, .06, h, 18); return h;
  }

  lazy.design = (w) => {
    const L = new T.TextureLoader();
    [['saanjh', -.55, 3.55, -3.2, .06], ['cyra', 1.05, 3.72, -3.5, -.05], ['build24', 4.55, 3.5, -3, .05], ['overthinking', 5.75, 2.9, -2.7, -.08]].forEach(([n, x, y, z, rz], i) => { const p = put(w, x, y, z, { rz, bob: .03, play: 'flutter', click: () => { location.hash = { build24: 'build-24' }[n] || n; }, tip: 'open this poster' }); mesh(slab(1.34, 1.86, .07, .03, .015), M('#fffaf0', .7), 0, 0, 0, p); const m = M('#fff', .75), f = new T.Mesh(new T.PlaneGeometry(1.2, 1.7), m); f.position.z = .037; f.receiveShadow = true; p.add(f); L.load(`assets/posters/${n}.jpg`, (t) => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; m.map = t; m.needsUpdate = true; wake(); }); });
    const cup = put(w, 5.1, 0, .4, { play: 'wobble', tip: 'sharpened, mostly' }); ao(1.3, 1.2, cup); mesh(lathe([[0, 0], [.42, 0], [.44, .04], [.44, .95], [.39, .95], [.39, .08], [0, .08]]), M(PINK, .45), 0, 0, 0, cup);
    [['#ffc877', -.2, .1], ['#3444d6', .16, -.12], ['#f6ede0', 0, .16], ['#5fa64a', -.08, -.18], ['#e8336f', .2, .12]].forEach(([c, x, z], i) => { const p = group(x, .12, z, cup), h = 1.5 + (i * .37 % .5); p.rotation.set(z * .9, i, -x * .9); mesh(new T.CylinderGeometry(.075, .075, h, 6), M(c, .5), 0, h / 2, 0, p); mesh(new T.ConeGeometry(.075, .2, 6), M('#e6c79a', .8), 0, h + .1, 0, p); mesh(new T.ConeGeometry(.03, .08, 6), M(c, .5), 0, h + .17, 0, p); });
    const fan = put(w, 6.55, .06, .95, { play: 'fan', tip: 'pick a mood' }); ao(2.4, 1.6, fan, .7, .1, -.3); w.fan = []; ['#7A2E2A', '#D81B5A', '#F29CB7', '#FFE08A', '#8fd9b6', '#A7D8F5', '#2433FF'].forEach((c, i) => { const h = group(0, i * .035, 0, fan), b = mesh(slab(.42, 1.7, .03, .05, .008), M('#fffaf0', .7), 0, 0, -.72, h), s = mesh(new T.PlaneGeometry(.36, 1.2), M(c, .55), 0, .017, -.9, h); b.rotation.x = s.rotation.x = -Math.PI / 2; w.fan.push({ h, a: .95 - i * .31 }); h.rotation.y = .95 - i * .31; });
  };
  lazy.writing = (w) => {
    const page = (t, ls) => tex(384, 512, (g) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 384, 512); g.strokeStyle = 'rgba(36,51,255,.18)'; for (let y = 120; y < 500; y += 38) { g.beginPath(); g.moveTo(0, y); g.lineTo(384, y); g.stroke(); } g.strokeStyle = 'rgba(216,27,90,.5)'; g.beginPath(); g.moveTo(52, 0); g.lineTo(52, 512); g.stroke(); g.fillStyle = '#d81b5a'; g.font = '400 50px "Instrument Serif", serif'; t.forEach((l, i) => g.fillText(l, 68, 66 + i * 48, 300)); g.fillStyle = PLUM; g.strokeStyle = PLUM; g.lineWidth = 3; for (let y = 200; y < 470; y += 38) { g.beginPath(); for (let x = 70; x < 150 + ls * ((y * 7) % 11); x += 4) g.lineTo(x, y - 8 + Math.sin(x * .32 + y) * 5 * Math.sin(x * .05)); g.stroke(); } });
    [[['You Are Here', 'to Be Real'], 'you-are-here-to-be-real', -.5, 3.6, -2.8, .16], [['You Only', 'Get One'], 'you-only-get-one', 1.15, 3.75, -3.4, -.1], [['Between the', 'Chaos…'], 'between-the-chaos-and-the-storm', 4.65, 3.45, -2.4, .12], [['When Power', 'Outlives…'], 'when-power-outlives-legitimacy', 6.05, 2.75, -2, -.14]].forEach(([t, slug, x, y, z, rz], i) => { const p = put(w, x, y, z, { rz, bob: .13, play: 'flutter', click: () => { location.hash = slug; }, tip: 'read this one' }), g = new T.PlaneGeometry(1.25, 1.66, 14, 18), a = g.attributes.position; for (let k = 0; k < a.count; k++) a.setZ(k, .1 * Math.sin(a.getX(k) * 2.2 + i) + .09 * Math.sin(a.getY(k) * 2.4)); g.computeVertexNormals(); mesh(g, M('#fff', .85, 0, { map: page(t, 14), side: 2 }), 0, 0, 0, p); });
    const pot = put(w, 5.25, 0, .3, { play: 'wobble', tip: 'refilled at 3 am' }); ao(1.6, 1.4, pot); mesh(lathe([[0, 0], [.5, 0], [.55, .08], [.55, .5], [.42, .68], [.22, .74], [.22, .92], [.3, .95], [.3, 1.02], [.18, 1.02], [.18, .8], [0, .8]]), M('#2d1140', .12), 0, 0, 0, pot);
    { const f = group(.02, .75, 0, pot); f.rotation.z = -.38; rod([0, 0, 0], [0, 2.3, 0], .018, M('#f6ede0', .6), f); const s = new T.Shape(); s.moveTo(0, .55); s.bezierCurveTo(-.42, 1, -.38, 1.9, .06, 2.65); s.bezierCurveTo(.44, 2, .36, 1.05, 0, .55); const g = new T.ShapeGeometry(s, 24), a = g.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, a.getX(i) ** 2 * .9); g.computeVertexNormals(); mesh(g, M('#ff8fb1', .8, 0, { side: 2 }), 0, 0, 0, f); }
    const stack = put(w, 6.75, 0, .4, { play: 'hop', tip: 'drafts' }); ao(2.1, 2, stack); for (let i = 0; i < 9; i++) { const p = mesh(new T.BoxGeometry(1.25, .03, 1.5), M(i % 3 ? '#fffaf0' : '#f7dbe3', .9), 0, .02 + i * .034, 0, stack); p.rotation.y = Math.sin(i * 2.3) * .12; }
    for (const [x, z, r] of [[5.95, 1.35, .27], [7.4, 1.1, .22]]) { const c = put(w, x, r * .85, z, { play: 'roll', tip: 'bad first line' }); ao(.8, .8, c, .7).position.y = -r * .85 + .012; const g = new T.IcosahedronGeometry(r, 3), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), k = .86 + .22 * Math.abs(Math.sin(X * 19 + Y * 13) * Math.cos(Z * 17 - Y * 11)); a.setXYZ(i, X * k, Y * k, Z * k); } g.computeVertexNormals(); mesh(g, M('#fff6e6', .95, 0, { flatShading: true }), 0, 0, 0, c); }
  };
  lazy.tech = (w) => {
    for (const [ch, x] of [['{', .75], ['}', 3.75]]) { const b = put(w, x, 3.1, -3.1, { bob: .07, play: 'wobble', ry: x < 1 ? .3 : -.3 }); const m = mesh(glyph(ch, 220, 14), M(PINK, .35), 0, 0, 0, b); m.scale.setScalar(.0021); m.position.set(-.4, 0, -.2); }
    const net = put(w, 5.35, 3.1, -2.2, { bob: .05, play: 'spin', tip: 'data stays home' }), nodes = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, y = 1 - (i + .5) / 4.5; nodes.push([Math.cos(a) * Math.sqrt(1 - y * y) * .95, y * .95, Math.sin(a) * Math.sqrt(1 - y * y) * .95]); }
    ball(.24, M(PINK, .3), 0, 0, 0, net); const nm = M('#f6ede0', .4), lm = M('#9aa4ff', .5); nodes.forEach((n, i) => { ball(.12, i % 3 ? nm : M(LAMP, .4), ...n, net, 18); rod([0, 0, 0], n, .015, lm, net); }); w.pk = nodes.map((n) => { const m = new T.Mesh(new T.SphereGeometry(.045, 10, 8), new T.MeshBasicMaterial({ color: '#ff9dbb' })); net.add(m); return { m, n }; });
    const chip = put(w, 5.4, .14, .75, { play: 'hop', tip: 'the thinking bit' }); ao(2, 1.9, chip).position.y = -.128; { const b = mesh(slab(1.25, 1.25, .2, .07, .03), M('#1c1733', .45), 0, 0, 0, chip); b.rotation.x = -Math.PI / 2; const c = mesh(slab(.62, .62, .06, .05, .015), M('#5d6bff', .3, 0, { emissive: '#3a48ff', emissiveIntensity: .8 }), 0, .13, 0, chip); c.rotation.x = -Math.PI / 2; const pins = new T.InstancedMesh(new T.BoxGeometry(.07, .05, .2), M('#e7c06f', .3, .8), 28), o = new T.Object3D(); for (let i = 0; i < 28; i++) { const s = i / 7 | 0, t = (i % 7 - 3) * .165; o.position.set(s % 2 ? (s === 1 ? .7 : -.7) : t, -.08, s % 2 ? t : (s ? .7 : -.7)); o.rotation.y = s % 2 ? Math.PI / 2 : 0; o.updateMatrix(); pins.setMatrixAt(i, o.matrix); } pins.castShadow = true; chip.add(pins); }
    const ph = put(w, 6.95, .98, .5, { play: 'wobble', ry: -.25, rx: -.12, tip: 'CYRA, my app', click: () => { location.hash = 'cyra-app'; } }); ao(1.6, 1, ph).position.y = -.96; mesh(slab(.98, 1.95, .1, .14, .025), M('#2a1230', .3, .3), 0, 0, 0, ph); const f = new T.Mesh(new T.PlaneGeometry(.86, 1.8), new T.MeshBasicMaterial({ map: tex(256, 536, (g) => { g.fillStyle = '#f9d9e3'; g.fillRect(0, 0, 256, 536); g.fillStyle = '#4A1F3D'; g.font = '800 36px Archivo, sans-serif'; g.textAlign = 'center'; g.fillText('CYRA', 128, 80); g.lineWidth = 20; g.strokeStyle = '#f29cb7'; g.beginPath(); g.arc(128, 230, 74, 0, 7); g.stroke(); g.strokeStyle = '#d94f7c'; g.beginPath(); g.arc(128, 230, 74, -1.57, .6); g.stroke(); g.lineWidth = 6; g.beginPath(); for (let x = 20; x < 240; x += 4) g.lineTo(x, 420 + Math.sin(x * .04) * 26); g.stroke(); }) })); f.position.z = .053; ph.add(f);
  };
  lazy.experience = (w) => {
    const gold = M('#f2b843', .2, .75);
    const cup = put(w, 6.75, 0, .2, { play: 'spin', tip: 'Top 5, TechSprint' }); ao(1.5, 1.4, cup); mesh(slab(.85, .85, .3, .05, .02), M('#2a1230', .5), 0, .15, 0, cup).rotation.x = Math.PI / 2; mesh(lathe([[0, .3], [.3, .3], [.3, .36], [.1, .46], [.08, .75], [.2, .86], [.48, 1.1], [.58, 1.62], [.62, 1.66], [.55, 1.66], [.42, 1.15], [0, .95]]), gold, 0, 0, 0, cup); gold.side = 2; for (const s of [1, -1]) { const h = mesh(new T.TorusGeometry(.24, .045, 12, 28, 4.2), gold, s * .56, 1.36, 0, cup); h.rotation.z = s > 0 ? -2.1 : 1.04; }
    const mic = put(w, 5.2, 0, .5, { play: 'wobble', tip: 'is this on?' }); ao(1.4, 1.3, mic); mesh(lathe([[0, 0], [.5, 0], [.52, .05], [.45, .1], [.06, .14], [0, .14]]), M(INK, .4), 0, 0, 0, mic); rod([0, .1, 0], [0, 1.55, 0], .035, steel, mic); { const h = group(0, 1.6, 0, mic); h.rotation.x = .35; h.rotation.z = -.4; mesh(lathe([[0, -.55], [.1, -.55], [.17, .12], [0, .12]]), M(PINK, .4), 0, 0, 0, h); ball(.25, M('#b8b2c8', .45, .7, { bumpMap: tex(128, 128, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#000'; for (let i = 0; i < 1024; i++) g.fillRect(i % 32 * 4, (i / 32 | 0) * 4, 2, 2); }), bumpScale: 3 }), 0, .28, 0, h); mesh(new T.TorusGeometry(.23, .035, 10, 30), gold, 0, .16, 0, h).rotation.x = Math.PI / 2; }
    [['HYPNEXIS ’26', 'core committee', PINK, -.3, 3.6, -2.8, .1], ['MUJMUN 13.0', 'conference & finance', '#3444d6', 2.05, 3.55, -3, -.05], ['ERROR:TRUST', 'Litmus MUJ', '#f0a22e', 4.6, 3.6, -2.6, .08]].forEach(([a, b, c, x, y, z, rz]) => { const t = put(w, x, y, z, { rz, bob: .08, play: 'flutter' }), m = tex(640, 288, (g) => { g.fillStyle = c; g.fillRect(0, 0, 640, 288); g.fillStyle = '#fffaf0'; g.fillRect(500, 0, 140, 288); g.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 8; y < 288; y += 26) g.fillRect(498, y, 5, 13); g.fillStyle = '#fff'; g.font = '800 62px Archivo, sans-serif'; g.fillText(a, 34, 140, 440); g.font = '700 48px Caveat, cursive'; g.fillText(b, 36, 214, 430); g.save(); g.translate(585, 144); g.rotate(-1.571); g.fillStyle = INK; g.font = '500 32px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.fillText('ADMIT ONE', 0, 0); g.restore(); }); mesh(slab(1.9, .86, .05, .05, .012), M(c, .7), 0, 0, 0, t); const f = new T.Mesh(new T.PlaneGeometry(1.84, .8), M('#fff', .7, 0, { map: m })); f.position.z = .027; f.receiveShadow = true; t.add(f); });
    const bun = put(w, 2.6, 5.35, -3.4), n = 17, fl = new T.InstancedMesh((() => { const s = new T.Shape(); s.moveTo(-.2, 0); s.lineTo(.2, 0); s.lineTo(0, -.45); return new T.ExtrudeGeometry(s, { depth: .02, bevelEnabled: false }); })(), M('#fff', .8), n), o = new T.Object3D(), pts = []; for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1; o.position.set(u * 5, -.8 * (1 - u * u) + .35, 0); pts.push(o.position.clone()); o.rotation.z = u * .4; o.updateMatrix(); fl.setMatrixAt(i, o.matrix); fl.setColorAt(i, col([PINK, CREAM, LAMP, '#8c97ff'][i % 4])); } fl.castShadow = true; bun.add(fl); mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, .015, 6), M(CREAM, .8), 0, 0, .01, bun);
  };
  for (const n of ['design', 'writing', 'tech', 'experience']) world(n);

  /* ---------- worlds: colour + props ---------- */
  const LOOK = { home: ['#3c3661', '#7d73ad', '#4c4578', '#ff5c93', '#ffc66e'], design: ['#6b1a45', '#e0688f', '#8c2450', '#ffd27a', '#ffb0c8'], writing: ['#43294d', '#e9d9c4', '#8d6f86', '#ffb27a', '#ffd9a0'], tech: ['#23309a', '#7c8cff', '#3541b8', '#ff5c93', '#a8d8ff'], experience: ['#7a2a34', '#f0b04e', '#a4532c', '#ffd27a', '#ffd27a'] };
  const INFO = { design: ['Five posters, five moods.', 'See the posters', '#design'], writing: ['Poems, essays, opinions.', 'Read the writing', '#writing'], tech: ['Curiosity, translated into code.', 'Enter the lab', '#lab'], experience: ['Sponsors, stages, very long nights.', 'See the rooms', '#experience'] };
  const WORD = { home: '', design: 'designer', writing: 'poet', tech: 'developer', experience: 'organiser' };
  const btns = [...document.querySelectorAll('#worlds button')]; let settle = 0;
  const enter = (n) => {
    setHot(null); mode = mode === n ? 'home' : n; if (lazy[mode]) { lazy[mode](worlds[mode]); lazy[mode] = null; }
    for (const k in worlds) { worlds[k].s.t = k === mode ? 1 : 0; if (k === mode) worlds[k].g.visible = true; }
    btns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.w === mode)); const i = INFO[mode];
    $('worldcap').innerHTML = i ? `${i[0]} <a href="${i[2]}">${i[1]}</a>` : 'Pick a world and the studio changes.';
    window.swapScrawl && swapScrawl(WORD[mode]); shown = calm ? 999 : 0; settle = 200; letters.forEach((l, k) => { l.ry.s += (k % 2 ? 1 : -1) * .05; l.z.s += 9; }); paintScreen(); wake();
  };
  btns.forEach((b) => { b.onclick = () => enter(b.dataset.w); });
  const go = () => { lidA.t = -.08; dolly.t = 1; wake(); setTimeout(() => { document.querySelector(mode === 'home' ? '#work' : INFO[mode][2]).scrollIntoView(); setTimeout(() => { dolly.t = 0; lidA.t = -.2; wake(); }, 700); }, calm ? 0 : 420); };
  const shelf = () => { bookList.forEach((b, i) => { b.hop = spr(0, .1, .8); b.hop.s = .03 * (i + 1); }); const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    window.openSheet(`<h2 id="dlg-h">From my bookshelf</h2><p class="sub">what I read, chase and show up for</p><h4>Interests</h4><ul class="tags">${SITE.lab.curious.map((c) => `<li>${e(c.title)}</li>`).join('')}<li>Poetry</li><li>Food</li></ul><h4>Experience</h4>${SITE.experience.leadership.map((r) => `<p class="shelf"><b>${e(r.role)}</b><span>${e(r.org)}</span></p>`).join('')}<p class="btns" style="margin-top:28px"><a class="btn" href="#experience">See everything I've done</a><a class="btn ghost" href="#writing">Read my writing</a></p>`); };
  $('go3').onclick = go; $('shelf3').onclick = shelf;

  /* ---------- camera and layout ---------- */
  let W = 16, H = 9, D = 18, cy = 4; const mx = spr(0, .05, .84), my = spr(0, .05, .84), dolly = spr(0, .06, .8);
  const size = () => {
    const w = hero.clientWidth, h = hero.clientHeight, m = phone(); W = m ? 11 : 17.3; D = m ? 30 : 18; H = W * h / w;
    const low = m ? 3.5 : 1.6; cy = H / 2 - low; R.setPixelRatio(Math.min(devicePixelRatio || 1, m ? 1.5 : 1.75)); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = 2 * Math.atan(H / 2 / D) * 57.29578; cam.updateProjectionMatrix();
    set.position.x = m ? -2.85 : -.12; const k = (D + 4.4) / D, s = W * k * .945 / wordW; word.scale.setScalar(s); word.position.set(-wordW * s / 2, cy + (H / 2 - (m ? .55 : .42)) * k - 686 * s, -4.95);
    key.shadow.camera.top = m ? 24 : 14; key.shadow.camera.updateProjectionMatrix(); wake();
  };

  /* ---------- pointer ---------- */
  const ray = new T.Raycaster(), ptr = new T.Vector2(9, 9), tipEl = $('tip3'); let hot = null, dirty = false, lastMove = -9e9;
  const pickAt = () => { ray.setFromCamera(ptr, cam); const open = acts.filter((a) => { let v = true, q = a; while (q) { v = v && q.visible; q = q.parent; } return v; }), hit = ray.intersectObjects(open, true)[0]; let g = hit && hit.object; while (g && !g.userData.act) g = g.parent; return g || null; };
  const setHot = (g) => { if (g === hot) return; if (hot) hot.userData.act.hov.t = 0; hot = g; if (hot) { hot.userData.act.hov.t = 1; } const a = hot && hot.userData.act; canvas.style.cursor = a && a.click ? 'pointer' : ''; tipEl.textContent = a && a.tip || ''; tipEl.classList.toggle('on', !!(a && a.tip)); };
  const read = (e) => { const r = canvas.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); tipEl.style.transform = `translate(${Math.min(r.width - 180, e.clientX - r.left + 16)}px,${e.clientY - r.top - 38}px)`; };
  hero.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; read(e); lastMove = performance.now(); dirty = e.target === canvas; if (!dirty) setHot(null); if (calm) { wake(); return; } mx.t = ptr.x; my.t = ptr.y; aim.x.t = Math.max(-1, Math.min(6, ptr.x * W / 2)); aim.y.t = Math.max(0, Math.min(2.4, cy + ptr.y * H / 2 - 1)); wake(); });
  hero.addEventListener('pointerleave', () => { setHot(null); mx.t = my.t = 0; aim.x.t = .9; aim.y.t = 0; });
  canvas.addEventListener('click', (e) => { read(e); const g = pickAt(); if (!g) return; const a = g.userData.act; a.hop.s += .09; if (a.click) a.click(); else if (e.pointerType === 'touch' || !matchMedia('(hover:hover)').matches) { a.hov.t = 1; setTimeout(() => { a.hov.t = 0; }, 900); } wake(); });

  /* ---------- frame ---------- */
  const cT = new T.Color(), v3 = new T.Vector3(); let t = 0, last = 0, seen = true, raf = 0, tock = 0;
  const step = (n) => { for (let k = 0; k < n; k++) for (const s of springs) { s.s = (s.s + (s.t - s.v) * s.k) * s.d; s.v += s.s; } };
  const pose = (dt) => {
    const rv = window.heroReveal || { l: 1, p: 1 }, look = LOOK[mode], f = calm ? 1 : 1 - Math.pow(.03, dt); wallM.color.lerp(cT.set(look[0]), f); letterM.color.lerp(cT.set(look[1]), f); sideM.color.lerp(cT.set(look[2]), f); rim.color.lerp(cT.set(look[3]), f); beamM.uniforms.c.value.lerp(cT.set(look[4]), f); spot.color.copy(beamM.uniforms.c.value);
    const sc = Math.min(1, Math.max(0, scrollY / Math.max(1, hero.clientHeight))), idle = calm ? 0 : 1;
    cam.position.set(mx.v * .75 + dolly.v * 1.6, cy + my.v * .32 + sc * 1.5, D - sc * 1.6 - dolly.v * 5); cam.lookAt(dolly.v * 2, cy - dolly.v * (cy - 1.4), -2);
    letters.forEach((l, i) => { const px = (l.x / wordW - .5) * 2, near = Math.max(0, 1 - Math.abs(mx.v - px) * 1.9) * (mx.t || my.t ? 1 : 0) * Math.max(.25, my.v + .5); l.ry.t = (mx.v - px) * .1 * idle; l.rx.t = -my.v * .05 * idle; l.z.t = near * 95; l.h.rotation.set(l.rx.v, l.ry.v + Math.sin(t * .5 + i) * .008 * idle, 0); l.h.position.z = l.z.v; const u = Math.min(1, Math.max(0, rv.l * 1.75 - i * .125)), e = 1 - Math.pow(1 - u, 3); l.h.position.y = (1 - e) * 1500; l.h.rotation.x += (1 - e) * .5; });
    set.position.y = -4.4 * (1 - rv.p);
    head.updateWorldMatrix(true, false); head.getWorldPosition(v3); const sway = Math.sin(t * .45) * .22 * idle, tx = aim.x.v + sway + set.position.x * (phone() ? 1 : 0); spot.target.position.set(tx, aim.y.v, aim.z.v); head.lookAt(spot.target.position); 
    lid.rotation.x = lidA.v + lap.userData.act.hov.v * -.05; lap.position.y = lap.userData.act.hop.v * .5;
    bookList.forEach((b, i) => { const h = books.userData.act.hov.v; b.b.position.y = b.y + h * i * .07 + (b.hop ? b.hop.v * 1.4 : 0); b.b.rotation.y = b.r + h * (i % 2 ? .12 : -.12); });
    for (const n in worlds) { const w = worlds[n]; if (!w.g.visible) continue; if (w.s.t === 0 && w.s.v < .015) { w.g.visible = false; continue; }
      w.items.forEach((g, i) => { const b = g.userData.base, a = g.userData.act, h = a ? a.hov.v : 0, k = Math.max(.001, Math.min(1.12, w.s.v * (1 + i * .12) - i * .12 * (1 - w.s.v))), p = a && a.play, wob = Math.sin(t * 9) * h;
        g.scale.set(k * (p === 'wobble' ? 1 + wob * .025 : 1), k * (p === 'wobble' ? 1 - wob * .035 : 1), k);
        g.position.set(b.x, b.y + Math.sin(t * .9 + b.ph) * b.bob * idle + (a ? a.hop.v * 1.2 : 0) + (p === 'hop' ? h * .16 : 0), b.z + (p === 'flutter' ? h * .5 : 0));
        g.rotation.set(b.rx + (p === 'flutter' ? Math.sin(t * 1.1 + b.ph) * .05 * idle - h * .12 : 0), b.ry + (p === 'flutter' ? Math.sin(t * .8 + b.ph) * .09 * idle + h * .22 : p === 'spin' ? h * 1.2 + (n === 'tech' ? t * .25 * idle : 0) : 0), b.rz + (p === 'tilt' ? h * -.13 : p === 'wobble' ? wob * .045 : 0)); }); }
    const H0 = worlds.home; if (H0.g.visible) { const h = H0.items[1].userData.act.hov.v; H0.puris.forEach((q, i) => { q.p.position.y = q.y + Math.max(0, Math.sin(t * 7 - i * 1.1)) * .3 * h; }); const r = H0.items[3].userData.act.hov.v; H0.fruit.or.rotation.z = r * 1.1; H0.fruit.or.position.x = -.32 - r * .12; H0.fruit.ap.rotation.z = -r * .3; }
    if (worlds.design.fan) { const h = worlds.design.items[5].userData.act.hov.v; worlds.design.fan.forEach((q, i) => { q.h.rotation.y = q.a * (1 + h * .35); }); }
    if (worlds.tech.pk && worlds.tech.g.visible) worlds.tech.pk.forEach((q, i) => { const u = 1 - ((t * .45 + i * .23) % 1); q.m.position.set(q.n[0] * u, q.n[1] * u, q.n[2] * u); });
  };
  const frame = (now) => {
    raf = 0; if (!seen || document.hidden || (window.heroPause && hero.classList.contains('is3d'))) return; const busy = !window.introOn && (settle > 0 || now - lastMove < 900 || springs.some((s) => Math.abs(s.s) > .0015)); const gap = now - last;
    if (!busy && gap < 32) { raf = requestAnimationFrame(frame); return; } // idle: about 30 frames a second
    const dt = Math.min(.05, gap / 1000 || .016); last = now; t += dt; if (settle > 0) settle--;
    if (dirty) { dirty = false; setHot(pickAt()); }
    if (now - tock > (shown < 170 ? 40 : 560)) { tock = now; if (shown < 170) { shown += 2; caret = true; } else caret = !caret; if (!calm || shown < 172) paintScreen(); }
    if (calm) { springs.forEach((s) => { s.v = s.t; s.s = 0; }); shown = 999; paintScreen(); } else step(Math.max(1, Math.round(dt * 60)));
    pose(dt); R.render(scene, cam); if (!hero.classList.contains('is3d')) hero.classList.add('is3d');
    if (!calm || settle > 0) raf = requestAnimationFrame(frame);
  };
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  const io3 = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }); io3.observe(hero);
  document.addEventListener('visibilitychange', wake); const ro3 = new ResizeObserver(size); ro3.observe(hero);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); seen = false; hero.classList.remove('is3d'); });
  if (!calm) setTimeout(() => { lidA.t = -.2; wake(); }, 350);
  if (calm) shown = 999;
  hero.prepend(canvas); size(); paintScreen(); return window.hero3d = { enter, R, wake: () => { wake(); } };
};
