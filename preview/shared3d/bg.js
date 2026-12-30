/* Floating, rotating 3D background. Uses BIZ.float on <canvas id="bg3d">.
   Items belong to the page and scroll with it. Each one gets its own empty spot: it never sits on text, a card, another item, or the page edge. */
(function () {
  const cvs = document.getElementById("bg3d"); if (!cvs || !window.THREE || !window.M3) return;
  const T = THREE, small = innerWidth < 760;
  let R; try { R = new T.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true }); } catch (e) { return; }
  R.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75)); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .82;
  const D = 5000, scene = new T.Scene(), cam = new T.PerspectiveCamera(10, 1, 100, 9000); scene.environment = M3.env(R);
  scene.add(new T.HemisphereLight(0xffffff, 0x666677, .2)); const sun = new T.DirectionalLight(0xffffff, 1.1); sun.position.set(6, 9, 8); scene.add(sun);
  // each source is centred and scaled so that, however it turns, it fits inside a radius of 1
  const src = BIZ.float.map(o => {
    const g = M3.build(o), box = new T.Box3().setFromObject(g), c = box.getCenter(new T.Vector3()), v = new T.Vector3(); let r = 0;
    g.updateMatrixWorld(true); g.traverse(n => { const p = n.isMesh && n.geometry.attributes.position; if (p) for (let i = 0; i < p.count; i += 3) r = Math.max(r, v.fromBufferAttribute(p, i).applyMatrix4(n.matrixWorld).distanceTo(c)); });
    const out = new T.Group(); g.position.sub(c); out.add(g); out.scale.setScalar(1 / (r * 1.03)); return out;
  });
  const BOB = 5, GAP = 12, AIR = small ? 70 : 130, items = []; let W = 0, H = 0, docH = 0, n = 0;
  const HARD = ".card,.solid,.btn,.stage,.heroStage,.where,.field,.chips button,footer,header,img";
  // cards slide up 22px as they appear: use where they end up, and keep the slide path clear too
  let seen; const slide = e => { const a = e.closest(".reveal"); if (!a) return [0, 0]; if (!seen.has(a)) { const m = getComputedStyle(a).transform; seen.set(a, [m === "none" ? 0 : new DOMMatrix(m).m42, 22]); } return seen.get(a); };
  function obstacles() {
    seen = new Map();
    // pinned bars count at their resting place, wherever the page is scrolled to
    const pins = [...document.querySelectorAll(".top,.tools")]; pins.forEach(e => e.style.position = "static");
    const out = [], sy = scrollY, add = (r, e) => { if (r.width < 2 || r.height < 2) return; const [o, d] = slide(e); out.push([r.left, r.top + sy - o, r.right, r.bottom + sy - o + d]); };
    document.querySelectorAll("main,.top,.end").forEach(root => {
      root.querySelectorAll(HARD).forEach(e => { const p = e.parentElement.closest(HARD); if (!p || !root.contains(p)) add(e.getBoundingClientRect(), e); });
      if (root.matches(HARD) || root.className === "top") add(root.getBoundingClientRect(), root);
      const w = document.createTreeWalker(root, 4), rg = document.createRange();
      while (w.nextNode()) { const t = w.currentNode; if (!t.data.trim() || t.parentElement.closest(HARD)) continue; rg.selectNodeContents(t); for (const r of rg.getClientRects()) add(r, t.parentElement); }
    });
    pins.forEach(e => e.style.position = "");
    return out;
  }
  const seed = (x, y) => { const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return s - Math.floor(s); };
  // canvas is sized in real pixels, so it never stretches when a phone's address bar hides
  let VW = 0; function fit() { if (innerHeight === H && innerWidth === VW) return; H = innerHeight; VW = innerWidth; cvs.style.width = VW + "px"; cvs.style.height = H + "px"; R.setSize(VW, H, false); cam.aspect = VW / H; cam.fov = 2 * Math.atan(H / 2 / D) * 180 / Math.PI; cam.position.z = D; cam.updateProjectionMatrix(); }
  function layout() {
    W = document.documentElement.clientWidth; docH = document.querySelector(".end").getBoundingClientRect().top + scrollY; fit();
    const obs = obstacles(), max = small ? 40 : Math.min(84, W * .055), min = small ? 21 : 38;
    // the right edge stays free for the WhatsApp button
    const room = (x, y) => { let d = Math.min(x, W - 84 + GAP - x, y, docH - y); for (const o of obs) { const dx = Math.max(o[0] - x, 0, x - o[2]), dy = Math.max(o[1] - y, 0, y - o[3]); if (dx < d && dy < d) d = Math.min(d, Math.hypot(dx, dy)); } return d - GAP - BOB; };
    for (let i = items.length; i--;) { const o = items[i]; if (room(o.x, o.y) < o.r) { scene.remove(o.g); items.splice(i, 1); } }
    const spots = []; for (let y = 90; y < docH; y += 14) for (let x = 24; x < W; x += 14) { const r = Math.min(max, room(x, y)); if (r >= min) spots.push([x, y, r, r * (.55 + seed(x, y) * .6)]); }
    spots.sort((a, b) => b[3] - a[3]);
    for (const [x, y, r] of spots) {
      if (items.length > 70) break;
      if (items.some(o => Math.hypot(o.x - x, o.y - y) < o.r + r + AIR)) continue;
      const near = items.filter(o => Math.hypot(o.x - x, o.y - y) < 520).map(o => o.k); let k = n++ % src.length; for (let j = 0; j < src.length && near.includes(k); j++) k = (k + 1) % src.length;
      const g = new T.Group(), body = src[k].clone(); g.add(body); body.rotation.set(seed(y, x) * .7 - .35, seed(x, 3) * 6, seed(3, y) * .7 - .35); scene.add(g);
      items.push({ g, body, k, x, y, r, s: 0, ph: seed(x, y) * 6.3, sp: .5 + seed(y, 1) * .5, ry: .3 + seed(1, x) * .35 });
    }
  }
  let tm; const later = () => { clearTimeout(tm); tm = setTimeout(layout, 160); };
  { const ro = new ResizeObserver(later); document.querySelectorAll("main,main section,.hero .wrap>div").forEach(e => ro.observe(e)); } addEventListener("resize", later);
  addEventListener("load", later);
  // place items only once the fonts are in, so text cannot grow into them afterwards
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(layout); document.fonts.addEventListener("loadingdone", layout); } setTimeout(layout, 2500);
  window.BG3 = { items, obstacles, layout };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches; let last = performance.now(), t = 0;
  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min((now - last) / 1000, .05); last = now; if (!still) t += dt; fit(); const sy = scrollY;
    for (const o of items) {
      const y = o.y - sy; o.g.visible = y > -o.r - 9 && y < H + o.r + 9; if (!o.g.visible) continue;
      o.s = still ? 1 : Math.min(1, o.s + dt * 1.8); o.g.scale.setScalar(o.r * (1 - Math.pow(1 - o.s, 3)) || .001);
      o.g.position.set(o.x - innerWidth / 2, H / 2 - y + Math.sin(t * o.sp + o.ph) * BOB, 0); if (!still) o.body.rotation.y += o.ry * dt;
    }
    R.render(scene, cam);
  }
  requestAnimationFrame(frame);
})();
