/* Draws a real 3D item inside every <div class="p3d" data-id="..."> and turns it steadily to the right.
   One WebGL layer for the page. V3.refresh(id) rebuilds an item after its options change. */
window.V3 = { refresh() {} };
(function () {
  if (!window.THREE || !window.M3) return;
  const T = THREE, cvs = document.createElement("canvas");
  cvs.id = "view3d"; cvs.setAttribute("aria-hidden", "true"); cvs.style.cssText = "position:fixed;left:0;top:0;z-index:30;pointer-events:none";
  let R; try { R = new T.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true }); } catch (e) { return; }
  document.body.appendChild(cvs); document.documentElement.classList.add("has-p3d");
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .8; R.setClearColor(0, 0); R.autoClear = false;
  const scene = new T.Scene(); scene.environment = M3.env(R);
  scene.add(new T.HemisphereLight(0xffffff, 0x777788, .12));
  const key = new T.DirectionalLight(0xffffff, 1.0); key.position.set(3, 5, 6); scene.add(key);
  const rim = new T.DirectionalLight(0xffffff, .55); rim.position.set(-5, 3, -4); scene.add(rim);
  const sc = document.createElement("canvas"); sc.width = sc.height = 128;
  const sg = sc.getContext("2d"), gr = sg.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(0,0,0,.5)"); gr.addColorStop(1, "rgba(0,0,0,0)"); sg.fillStyle = gr; sg.fillRect(0, 0, 128, 128);
  const shadow = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; scene.add(shadow);
  // light rings on the floor under each item, in the brand colour
  const css = getComputedStyle(document.documentElement), glow = (css.getPropertyValue("--ring") || css.getPropertyValue("--acc") || "#888").trim(), rings = new T.Group();
  const ring = (a, b, op, from, len) => { const m = new T.Mesh(new T.RingGeometry(a, b, 96, 1, from || 0, len || Math.PI * 2), new T.MeshBasicMaterial({ color: glow, transparent: true, opacity: op, side: T.DoubleSide, depthWrite: false, toneMapped: false })); rings.add(m); return m; };
  ring(.975, 1, .55); const arcs = [0, 1, 2].map(i => ring(1.07, 1.115, .9, i * 2.094, .8)); rings.rotation.x = -Math.PI / 2; scene.add(rings);
  const reach = g => { if (g.userData.reach) return g.userData.reach; const v = new T.Vector3(); let m = 0; g.updateMatrixWorld(true); g.traverse(n => { const p = n.isMesh && n.geometry.attributes.position; if (p) for (let i = 0; i < p.count; i += 2) { v.fromBufferAttribute(p, i).applyMatrix4(n.matrixWorld); m = Math.max(m, Math.hypot(v.x, v.z)); } }); return g.userData.reach = m; };
  const cam = new T.PerspectiveCamera(26, 1, .1, 50), cache = new Map();
  const spec = id => id[0] === "{" ? JSON.parse(id) : (window.modelOf ? modelOf(id) : null);
  const model = id => { if (!cache.has(id)) { const m = spec(id); cache.set(id, m ? M3.build(m) : null); } return cache.get(id); };
  V3.refresh = id => { const g = cache.get(id); cache.delete(id); if (g) g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); }); }); };
  function place(g, a, bob, aspect) {
    g.rotation.set(0, 0, 0); g.position.y = 0; const rx = reach(g); g.rotation.set(g.userData.tilt, a, 0); g.position.y = bob; scene.add(g);
    shadow.position.y = g.userData.bottom - .1; { const w = Math.min(3, g.userData.w * 1.3 + .25); shadow.scale.set(w, w * .72, 1); }
    const rr = Math.min(1.25, Math.max(.7, rx * .95)); rings.scale.set(rr, rr * .8, 1); rings.position.y = g.userData.bottom - .11; arcs.forEach(m => { m.rotation.z = -a * .5; });
    const need = Math.max(rx, rr * 1.13) * 1.06 / (.225 * aspect) + rx * .35, dist = Math.max(aspect < .95 ? 7.4 * .95 / aspect : 7.4, need);   // far enough back that nothing is cut off as it turns
    cam.aspect = aspect; cam.position.set(0, .55, dist); cam.updateProjectionMatrix(); cam.lookAt(0, -.05, 0); R.render(scene, cam); scene.remove(g);
  }
  if (/[?&]pdf\b/.test(location.search)) {   // still images for printing
    R.setPixelRatio(1.5); const W = 520, H = 520; R.setSize(W, H, false);
    for (const el of document.querySelectorAll(".p3d[data-id]")) { const g = model(el.dataset.id); if (!g) continue; R.setViewport(0, 0, W, H); R.clear(); place(g, -.55, 0, 1); const i = new Image(); i.alt = ""; i.src = cvs.toDataURL(); i.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:contain"; el.appendChild(i); }
    cvs.remove(); document.documentElement.classList.add("pdf-ready"); return;
  }
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, state = new WeakMap();
  const header = document.querySelector(".top"), tools = document.querySelector(".tools");
  let W = 0, H = 0, last = performance.now(), t = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, .05); last = now; t += dt;
    const w = document.documentElement.clientWidth, h = innerHeight; if (w !== W || h !== H) { W = w; H = h; R.setSize(W, H); }
    R.setScissorTest(false); R.clear(); R.setScissorTest(true);
    let clip = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
    if (tools) { const b = tools.getBoundingClientRect(); if (b.top <= clip + 24) clip = Math.max(clip, b.bottom); }
    let i = 0, built = 0;
    for (const el of document.querySelectorAll(".p3d[data-id]")) {
      i++; const r = el.getBoundingClientRect(); if (r.width < 2 || r.bottom <= clip || r.top >= H || r.right <= 0 || r.left >= W) continue;
      if (!cache.has(el.dataset.id)) { if (built > 1) continue; built++; }        // build at most two new models per frame
      const g = model(el.dataset.id); if (!g) continue;
      let s = state.get(el); if (!s) state.set(el, s = { a: -.6 + (i % 5) * .4 });
      const c = el.closest(".item,.pick,.step"), fast = c && c.matches(":hover");
      if (!still || fast) s.a += dt * (fast ? 2 : .7);                            // always to the right
      const top = Math.max(r.top, clip);
      R.setViewport(r.left, H - r.bottom, r.width, r.height); R.setScissor(r.left, H - r.bottom, r.width, r.bottom - top);
      place(g, s.a, still ? 0 : Math.sin(t * 1.2 + i) * .05, r.width / r.height);
    }
  }
  requestAnimationFrame(frame);
})();
