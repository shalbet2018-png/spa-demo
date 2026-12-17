/* Kitengela Naturals: 3D background (three.js r128).
   Floating, rotating bottles, jars, leaves, drops and coconut halves.
   <canvas id="bg3d" data-mode="home|menu"> */
(function () {
  const cvs = document.getElementById("bg3d");
  if (!cvs || !window.THREE) return;
  const T = THREE, mode = cvs.dataset.mode || "home";
  let R;
  try { R = new T.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true }); } catch (e) { return; }
  document.documentElement.classList.add("has3d");
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  if (R.outputEncoding !== undefined) R.outputEncoding = T.sRGBEncoding;

  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(40, 1, 0.1, 100);
  cam.position.set(0, 0, 18);
  scene.add(new T.HemisphereLight(0xffffff, 0x2f4a12, 1.05));
  const sun = new T.DirectionalLight(0xffffff, 1.15); sun.position.set(6, 9, 8); scene.add(sun);
  const rim = new T.PointLight(0xc6e88a, 1.1, 40); rim.position.set(-8, -4, 6); scene.add(rim);

  // label texture with the KN monogram
  function labelTex() {
    const c = document.createElement("canvas"); c.width = 512; c.height = 256;
    const g = c.getContext("2d");
    g.fillStyle = "#e9f3d2"; g.fillRect(0, 0, 512, 256);
    const beads = ["#d6312b", "#2b6fd1", "#f3c22c", "#ef7d1a", "#ffffff", "#3c9a3c"];
    for (let i = 0; i < 32; i++) { g.fillStyle = beads[i % beads.length]; g.fillRect(i * 16, 0, 16, 22); g.fillRect(i * 16, 234, 16, 22); }
    g.fillStyle = "#0d0d0d"; g.beginPath(); g.moveTo(60, 92); g.arcTo(452, 92, 452, 164, 36); g.arcTo(452, 164, 60, 164, 36); g.arcTo(60, 164, 60, 92, 36); g.arcTo(60, 92, 452, 92, 36); g.fill();
    g.fillStyle = "#d7ebb0"; g.font = "700 30px Arial, sans-serif"; g.textAlign = "center"; g.fillText("KITENGELA NATURALS", 256, 139);
    const t = new T.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  const M = {
    amber: new T.MeshStandardMaterial({ color: 0xa8571a, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.9 }),
    green: new T.MeshStandardMaterial({ color: 0x4f7f19, roughness: 0.14, metalness: 0.15, transparent: true, opacity: 0.88 }),
    cream: new T.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.45 }),
    black: new T.MeshStandardMaterial({ color: 0x141414, roughness: 0.3, metalness: 0.5 }),
    gold: new T.MeshStandardMaterial({ color: 0xc9a04a, roughness: 0.25, metalness: 0.8 }),
    leaf: new T.MeshStandardMaterial({ color: 0x8fb34f, roughness: 0.55, side: T.DoubleSide }),
    leafDark: new T.MeshStandardMaterial({ color: 0x5c8226, roughness: 0.55, side: T.DoubleSide }),
    shell: new T.MeshStandardMaterial({ color: 0x6b4524, roughness: 0.9 }),
    flesh: new T.MeshStandardMaterial({ color: 0xfbf8ef, roughness: 0.6 }),
    drop: new T.MeshStandardMaterial({ color: 0xe2b448, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.85 }),
    label: new T.MeshStandardMaterial({ map: labelTex(), roughness: 0.5 }),
    feather: new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, transparent: true, opacity: 0.85, side: T.DoubleSide }),
    beads: [0xd6312b, 0x2b6fd1, 0xf3c22c, 0xef7d1a, 0xffffff, 0x3c9a3c, 0x111111].map(c => new T.MeshStandardMaterial({ color: c, roughness: 0.25, metalness: 0.1 }))
  };
  const V = (x, y) => new T.Vector2(x, y);

  function bottle(mat) {
    const g = new T.Group();
    const pts = [V(0, -1.6), V(0.78, -1.6), V(0.85, -1.45), V(0.85, 0.55), V(0.7, 0.9), V(0.32, 1.15), V(0.3, 1.5), V(0, 1.5)];
    g.add(new T.Mesh(new T.LatheGeometry(pts, 40), mat));
    const lab = new T.Mesh(new T.CylinderGeometry(0.865, 0.865, 1.25, 40, 1, true), M.label); lab.position.y = -0.4; g.add(lab);
    const cap = new T.Mesh(new T.CylinderGeometry(0.36, 0.36, 0.5, 24), M.black); cap.position.y = 1.7; g.add(cap);
    return g;
  }
  function pump() {
    const g = bottle(M.green);
    const neck = new T.Mesh(new T.CylinderGeometry(0.12, 0.12, 0.5, 12), M.black); neck.position.y = 2.15; g.add(neck);
    const head = new T.Mesh(new T.BoxGeometry(0.9, 0.22, 0.3), M.black); head.position.set(0.25, 2.4, 0); g.add(head);
    return g;
  }
  function jar() {
    const g = new T.Group();
    g.add(new T.Mesh(new T.CylinderGeometry(1, 1, 1.2, 40), M.cream));
    const lab = new T.Mesh(new T.CylinderGeometry(1.01, 1.01, 0.8, 40, 1, true), M.label); g.add(lab);
    const cap = new T.Mesh(new T.CylinderGeometry(1.05, 1.05, 0.38, 40), Math.random() > 0.5 ? M.black : M.gold); cap.position.y = 0.78; g.add(cap);
    return g;
  }
  function dropper() {
    const g = new T.Group();
    const pts = [V(0, -0.9), V(0.5, -0.9), V(0.55, -0.8), V(0.55, 0.4), V(0.25, 0.65), V(0.22, 0.8), V(0, 0.8)];
    g.add(new T.Mesh(new T.LatheGeometry(pts, 32), M.amber));
    const collar = new T.Mesh(new T.CylinderGeometry(0.27, 0.27, 0.3, 20), M.gold); collar.position.y = 0.95; g.add(collar);
    const bulb = new T.Mesh(new T.SphereGeometry(0.25, 20, 16), M.black); bulb.scale.y = 1.6; bulb.position.y = 1.4; g.add(bulb);
    return g;
  }
  function leaf(dark) {
    const s = new T.Shape();
    s.moveTo(0, -1.4); s.quadraticCurveTo(1.1, -0.3, 0, 1.6); s.quadraticCurveTo(-1.1, -0.3, 0, -1.4);
    const geo = new T.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.03, bevelSegments: 1, curveSegments: 18 });
    const m = new T.Mesh(geo, dark ? M.leafDark : M.leaf);
    const g = new T.Group(); g.add(m);
    const rib = new T.Mesh(new T.CylinderGeometry(0.025, 0.04, 2.9, 6), M.leafDark); rib.position.set(0, 0.1, 0.07); g.add(rib);
    return g;
  }
  function drop() {
    const pts = []; for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI; pts.push(V(Math.sin(a) * 0.5 * Math.pow(Math.sin(a / 2), 0.9), -Math.cos(a) * 0.75)); }
    const m = new T.Mesh(new T.LatheGeometry(pts, 28), M.drop); m.rotation.z = Math.PI; return m;
  }
  function coconut() {
    const g = new T.Group();
    g.add(new T.Mesh(new T.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.shell));
    const inner = new T.Mesh(new T.SphereGeometry(0.86, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.flesh); inner.scale.set(1, 0.98, 1); g.add(inner);
    const rimM = new T.Mesh(new T.RingGeometry(0.86, 1, 40), M.flesh); rimM.rotation.x = -Math.PI / 2; g.add(rimM);
    g.rotation.x = Math.PI; return g;
  }
  const beadGeo = new T.SphereGeometry(0.16, 12, 10);
  function beads() {           // a Maasai-style bead collar, like the one in their logo
    const g = new T.Group(), n = 34;
    for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 1.25 + Math.PI * 0.875, rad = 1.25 + r * 0.32;
      const b = new T.Mesh(beadGeo, M.beads[(i + r * 3) % 7]); b.position.set(Math.cos(a) * rad, Math.sin(a) * rad, 0); g.add(b);
    }
    for (let k = 0; k < 5; k++) for (let j = 0; j < 6; j++) {   // hanging strands
      const b = new T.Mesh(beadGeo, M.beads[(k + j) % 7]); b.position.set(-0.8 + k * 0.4, -1.6 - j * 0.3, 0); g.add(b);
    }
    return g;
  }
  function feather() {
    const s2 = new T.Shape();
    s2.moveTo(0, -1.8); s2.quadraticCurveTo(0.7, 0, 0.1, 1.9); s2.quadraticCurveTo(-0.6, 0.2, 0, -1.8);
    const g = new T.Group(); g.add(new T.Mesh(new T.ShapeGeometry(s2, 20), M.feather));
    const q = new T.Mesh(new T.CylinderGeometry(0.015, 0.03, 4, 6), M.cream); q.position.y = -0.1; g.add(q);
    return g;
  }
  // realistic packs (same models as the menu) when available
  const KN = window.KNM;
  if (KN) { scene.environment = KN.env(R); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 0.95; }
  const SAMPLES = [
    { k: "bottle", n: "Cinta Clarifying Shampoo", c: "Haircare", col: "#2b6fd1" },
    { k: "dropper", n: "Tricia's Naturals Hair Oil", c: "Haircare", col: "#a8571a" },
    { k: "jar", n: "Cold-Pressed Coconut Oil", c: "Skincare", col: "#ffffff", glass: 1, fill: "#fbf8ef", lid: "gold" },
    { k: "pouch", n: "Moringa Powder", c: "Wellness", col: "#6f9a2e" },
    { k: "tube", n: "Pure Aloe Vera Gel", c: "Skincare", col: "#8fd16a" },
    { k: "perfume", n: "Weekend Barrier Perfume", c: "Fragrance", col: "#d6312b", size: "50 ml" },
    { k: "tub", n: "Cantu Shea Butter Leave-In Cream", c: "Haircare", col: "#f3c22c" },
    { k: "bottle", n: "Black Seed Oil", c: "Health", col: "#1a1a1a", glass: 1, tint: "#3a2410", fill: "#1a1208" }
  ];
  let si = 0;
  const pack = fallback => KN ? () => KN.build(SAMPLES[si++ % SAMPLES.length]) : fallback;
  const makers = [pack(() => bottle(M.amber)), pack(pump), beads, pack(jar), pack(dropper), () => leaf(false), feather, () => leaf(true), drop, coconut, pack(() => bottle(M.green)), beads, () => leaf(false), feather, drop];

  const items = [], N = mode === "menu" ? 30 : 18, H = 12;
  let rnd = 7; const rand = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) {
    const o = makers[i % makers.length]();
    const side = i % 2 ? 1 : -1;
    const x = mode === "menu" ? (rand() * 2 - 1) * 13 : side * (5 + rand() * 8);
    const z = -8 + rand() * 10;
    const s = 0.55 + rand() * 0.6;
    o.scale.multiplyScalar(s * (o.userData.halfH ? 1.15 : 1));
    o.rotation.set(rand() * 6, rand() * 6, rand() * 6);
    o.userData = { x, y: (rand() * 2 - 1) * H, z, ph: rand() * 6.28, amp: 0.3 + rand() * 0.6, sp: 0.4 + rand() * 0.7,
      rx: (rand() - 0.5) * 0.9, ry: 0.25 + rand() * 0.7, rz: (rand() - 0.5) * 0.5, par: 0.4 + (z + 8) / 10 };
    scene.add(o); items.push(o);
  }

  // home: one big hero bottle; menu: a ring of hero items orbiting the title
  let hero = null;
  if (mode === "home") {
    hero = new T.Group(); scene.add(hero);
    if (KN) {   // a real amber glass bottle with their logo as the label
      const c = document.createElement("canvas"); c.width = 1024; c.height = 700;
      const g = c.getContext("2d"); g.fillStyle = "#e9f3d2"; g.fillRect(0, 0, 1024, 700);
      const tex = new T.CanvasTexture(c); tex.encoding = T.sRGBEncoding; tex.anisotropy = 8;
      const img = new Image(); img.onload = () => { g.drawImage(img, 162, 0, 700, 700); tex.needsUpdate = true; }; img.src = cvs.dataset.logo || "";
      hero.add(KN.build({ k: "bottle", n: "Kitengela Naturals", c: "Haircare", col: "#a8571a", glass: 1, tint: "#8a4512", fill: "#c77a26" }, { logo: tex }));
    } else hero.add(bottle(M.amber));
    const l1 = leaf(false), l2 = leaf(true); l1.position.set(1.6, -1.4, -0.6); l1.rotation.z = -0.8; l2.position.set(-1.4, -1.9, 0.4); l2.rotation.z = 0.9; hero.add(l1, l2);
  }

  const mouse = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  addEventListener("pointermove", e => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; }, { passive: true });

  let w = 0, h = 0;
  function size() {
    w = innerWidth; h = innerHeight;
    R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    if (hero) {
      if (w > 900) { hero.position.set(4.4, -0.4, 3); hero.scale.setScalar(KN ? 2.3 : 1.75); }
      else { hero.position.set(2.6, -4.6, 0); hero.scale.setScalar(KN ? 1.5 : 1.15); }
    }
  }
  addEventListener("resize", size); size();

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let last = performance.now(), t = 0;
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now; if (!still) t += dt;
    const sc = scrollY * 0.012;
    cur.x += (mouse.x - cur.x) * 0.05; cur.y += (mouse.y - cur.y) * 0.05;
    for (const o of items) {
      const u = o.userData;
      let y = u.y + sc * u.par;
      y = ((y + H) % (2 * H) + 2 * H) % (2 * H) - H;
      o.position.set(u.x + cur.x * u.par * 1.4, y + Math.sin(t * u.sp + u.ph) * u.amp, u.z);
      if (!still) { o.rotation.x += u.rx * dt; o.rotation.y += u.ry * dt; o.rotation.z += u.rz * dt; }
    }
    if (hero) {
      hero.rotation.y = Math.sin(t * 0.45) * 1.1 + cur.x * 0.8;
      hero.rotation.x = 0.12 + cur.y * 0.25 + Math.sin(t * 0.7) * 0.05;
      hero.position.y = (w > 900 ? -0.4 : -4.6) + Math.sin(t * 1.1) * 0.25 + sc * 0.6;
    }
    cam.position.x = cur.x * 1.2; cam.position.y = -cur.y * 0.8; cam.lookAt(0, 0, 0);
    R.render(scene, cam);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
