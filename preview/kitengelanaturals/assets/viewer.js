/* Draws a real 3D pack inside every <div class="p3d" data-id="..."> and turns it steadily to the right.
   One WebGL layer for the whole page; each product is rendered into its own card's box. */
(function () {
  if (!window.THREE || !window.KNM) return;
  const T = THREE;
  const cvs = document.createElement("canvas");
  cvs.id = "view3d"; cvs.setAttribute("aria-hidden", "true");
  cvs.style.cssText = "position:fixed;left:0;top:0;z-index:30;pointer-events:none";
  let R;
  try { R = new T.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true }); } catch (e) { return; }
  document.body.appendChild(cvs);
  document.documentElement.classList.add("has-p3d");
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 0.95;
  R.setClearColor(0x000000, 0); R.autoClear = false;

  const scene = new T.Scene();
  scene.environment = KNM.env(R);
  scene.add(new T.HemisphereLight(0xffffff, 0x6f8a4a, 0.45));
  const key = new T.DirectionalLight(0xffffff, 1.4); key.position.set(3, 5, 6); scene.add(key);
  const rim = new T.DirectionalLight(0xe8ffd0, 0.9); rim.position.set(-5, 3, -4); scene.add(rim);

  // soft contact shadow under each pack
  const sc = document.createElement("canvas"); sc.width = sc.height = 128;
  const sg = sc.getContext("2d"), grd = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(30,45,10,.55)"); grd.addColorStop(1, "rgba(30,45,10,0)"); sg.fillStyle = grd; sg.fillRect(0, 0, 128, 128);
  const shadow = new T.Mesh(new T.PlaneGeometry(2.6, 2.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.32; scene.add(shadow);

  const cam = new T.PerspectiveCamera(26, 1, 0.1, 50);
  cam.position.set(0, 0.55, 7.4); cam.lookAt(0, -0.05, 0);

  const cache = new Map();
  const model = id => {
    if (!cache.has(id)) { const p = byId(id); cache.set(id, p ? KNM.build(p) : null); }
    return cache.get(id);
  };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const state = new WeakMap();
  let W = 0, H = 0, last = performance.now(), t = 0;
  const header = document.querySelector(".top"), tools = document.querySelector(".tools");

  // PDF mode (?pdf): save each pack as a still image inside its box, so printing shows real 3D packs
  if (/[?&]pdf\b/.test(location.search)) {
    R.setPixelRatio(1.5); R.setScissorTest(false);
    const SW = 480, SH = 560; R.setSize(SW, SH, false);
    for (const el of document.querySelectorAll(".p3d[data-id]")) {
      const g = model(el.dataset.id); if (!g) continue;
      g.rotation.set(0.04, -0.45, 0); g.position.y = 0; scene.add(g);
      R.setViewport(0, 0, SW, SH); R.clear(); cam.aspect = SW / SH; cam.position.set(0, 0.55, 7.4); cam.updateProjectionMatrix(); cam.lookAt(0, -0.05, 0);
      R.render(scene, cam);
      const img = new Image(); img.alt = ""; img.src = cvs.toDataURL("image/png");
      img.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:contain";
      el.appendChild(img); scene.remove(g);
    }
    cvs.remove(); document.documentElement.classList.add("pdf-ready");
    return;
  }
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
    const w = document.documentElement.clientWidth, h = innerHeight;
    if (w !== W || h !== H) { W = w; H = h; R.setSize(W, H); }
    R.setScissorTest(false); R.clear(); R.setScissorTest(true);
    // nothing is drawn under the sticky header / search bar
    let clipTop = header ? header.getBoundingClientRect().bottom : 0;
    if (tools) { const tr = tools.getBoundingClientRect(); if (tr.top <= clipTop + 24) clipTop = Math.max(clipTop, tr.bottom); }
    const els = document.querySelectorAll(".p3d[data-id]");
    let i = 0;
    for (const el of els) {
      i++;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.bottom <= clipTop || r.top >= H || r.right <= 0 || r.left >= W) continue;
      const g = model(el.dataset.id); if (!g) continue;
      let s = state.get(el); if (!s) { s = { a: -0.6 + (i % 5) * 0.4 }; state.set(el, s); }
      const card = el.closest(".item,.pick,.step");
      const fast = card && card.matches(":hover");
      if (!still || fast) s.a += dt * (fast ? 2.2 : 0.75);          // always turning to the right
      g.rotation.set(0.04, s.a, 0);
      g.position.y = still ? 0 : Math.sin(t * 1.2 + i) * 0.05;
      scene.add(g);
      const top = Math.max(r.top, clipTop);
      R.setViewport(r.left, H - r.bottom, r.width, r.height);
      R.setScissor(r.left, H - r.bottom, r.width, r.bottom - top);
      cam.aspect = r.width / r.height;
      const fit = r.width / r.height < 0.8 ? 0.8 / (r.width / r.height) : 1;   // keep narrow boxes from cropping
      cam.position.set(0, 0.55, 7.4 * fit); cam.updateProjectionMatrix(); cam.lookAt(0, -0.05, 0);
      R.render(scene, cam);
      scene.remove(g);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
