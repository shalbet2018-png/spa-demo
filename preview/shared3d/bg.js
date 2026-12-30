/* Floating, rotating 3D background. Uses BIZ.float (list of item options) on <canvas id="bg3d" data-mode="home|menu"> */
(function () {
  const cvs = document.getElementById("bg3d"); if (!cvs || !window.THREE || !window.M3) return;
  const T = THREE, menu = cvs.dataset.mode === "menu", small = innerWidth < 760;
  let R; try { R = new T.WebGLRenderer({ canvas: cvs, antialias: !small, alpha: true }); } catch (e) { return; }
  R.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.25 : 1.6)); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .82;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 100); cam.position.z = 18; scene.environment = M3.env(R);
  scene.add(new T.HemisphereLight(0xffffff, 0x666677, .2)); const sun = new T.DirectionalLight(0xffffff, 1.1); sun.position.set(6, 9, 8); scene.add(sun);
  const src = BIZ.float.map(o => M3.build(o)), items = [], N = small ? 9 : menu ? 22 : 16, H = 11;
  let q = 7; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) {
    const g = src[i % src.length].clone(), z = -8 + rnd() * 7, half = Math.tan(.349) * (18 - z) * innerWidth / innerHeight,
      // keep clear of the text: page edges on the menu; right side and far left on the home page
      x = half * (small ? rnd() * 2 - 1 : menu ? (i % 2 ? 1 : -1) * (.95 + rnd() * .1) : i % 3 ? .12 + rnd() * .88 : -.97 - rnd() * .08);
    g.scale.multiplyScalar((small ? .34 : .5) + rnd() * .5); g.rotation.set(rnd() * .9 - .45, rnd() * 6, rnd() * .9 - .45);
    g.userData = { x, y: (i / N * 2 - 1) * H + rnd() * 2, z, ph: rnd() * 6.3, amp: .3 + rnd() * .5, sp: .4 + rnd() * .6, ry: .25 + rnd() * .45, par: .4 + (z + 8) / 9 }; scene.add(g); items.push(g);
  }
  const m = { x: 0, y: 0 }, c = { x: 0, y: 0 }; addEventListener("pointermove", e => { m.x = e.clientX / innerWidth - .5; m.y = e.clientY / innerHeight - .5; }, { passive: true });
  const size = () => { R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; addEventListener("resize", size); size();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches; let last = performance.now(), t = 0;
  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min((now - last) / 1000, .05); last = now; if (!still) t += dt;
    const s = scrollY * .011; c.x += (m.x - c.x) * .05; c.y += (m.y - c.y) * .05;
    for (const o of items) { const u = o.userData; let y = u.y + s * u.par; y = ((y + H) % (2 * H) + 2 * H) % (2 * H) - H; o.position.set(u.x + c.x * u.par * 1.4, y + Math.sin(t * u.sp + u.ph) * u.amp, u.z); if (!still) o.rotation.y += u.ry * dt; }
    cam.position.x = c.x * 1.2; cam.position.y = -c.y * .8; cam.lookAt(0, 0, 0); R.render(scene, cam);
  }
  requestAnimationFrame(frame);
})();
