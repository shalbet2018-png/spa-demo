/* Realistic 3D props for the previews (three.js r128): nail, gym and car-care items.
   M3.env(renderer) -> studio reflections.  M3.build({k:"polish", ...}) -> centred THREE.Group. */
window.M3 = (function () {
  const T = THREE, PI = Math.PI;
  const V2 = (x, y) => new T.Vector2(x, y), V3 = (x, y, z) => new T.Vector3(x, y, z);
  const col = c => new T.Color(c).convertSRGBToLinear();

  function env(R) {
    const pm = new T.PMREMGenerator(R), s = new T.Scene();
    s.add(new T.Mesh(new T.BoxGeometry(30, 30, 30), new T.MeshBasicMaterial({ color: 0x34373c, side: T.BackSide })));
    [[0, 10, 0, 10, .2, 10, 3], [-11, 3, 2, .2, 9, 4, 2.4], [11, 2, 4, .2, 8, 2, 2.2], [0, 1, -11, 10, 6, .2, 1], [0, 3, 12, 7, 3, .2, 1.1], [0, -10, 0, 30, .2, 30, .25]].forEach(([x, y, z, a, b, c, k]) => {
      const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(1, 1, 1).multiplyScalar(k) }));
      m.position.set(x, y, z); s.add(m);
    });
    const t = pm.fromScene(s, .035).texture; pm.dispose(); return t;
  }

  /* ---- materials ---- */
  const phys = o => new T.MeshPhysicalMaterial(o), std = o => new T.MeshStandardMaterial(o);
  const plastic = (c, r) => phys({ color: col(c), roughness: r == null ? .38 : r, clearcoat: .5, clearcoatRoughness: .15, envMapIntensity: .75 });
  const gloss = c => phys({ color: col(c), roughness: .16, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.1 });
  const paint = c => phys({ color: col(c), roughness: .32, metalness: .15, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: .8 });
  const rubber = c => std({ color: col(c || "#17181a"), roughness: .78, envMapIntensity: .45 });
  const cloth = c => std({ color: col(c), roughness: .95, envMapIntensity: .35 });
  const glass = (c, o) => phys({ color: col(c || "#ffffff"), roughness: .04, transparent: true, opacity: o || .3, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.8, depthWrite: false });
  const chrome = std({ color: 0xdfe3e6, metalness: 1, roughness: .16 });
  const steel = std({ color: 0x9da3a8, metalness: 1, roughness: .36 });
  const gold = std({ color: 0xd4ad55, metalness: 1, roughness: .22 });
  const black = phys({ color: 0x0b0b0c, roughness: .34, clearcoat: .7, clearcoatRoughness: .1, envMapIntensity: .8 });
  const foamM = std({ color: 0xffffff, roughness: .55, envMapIntensity: .9 });

  /* ---- helpers ---- */
  const at = (m, x, y, z, rx, ry, rz) => { m.position.set(x || 0, y || 0, z || 0); m.rotation.set(rx || 0, ry || 0, rz || 0); return m; };
  const mesh = (g, m) => new T.Mesh(g, m);
  const cyl = (r1, r2, h, m, n, open) => mesh(new T.CylinderGeometry(r1, r2, h, n || 48, 1, !!open), m);
  const G = (...a) => { const g = new T.Group(); a.forEach(x => x && g.add(x)); return g; };
  const lathe = (pts, m, raw) => mesh(new T.LatheGeometry(raw ? pts.map(p => V2(p[0], p[1])) : new T.SplineCurve(pts.map(p => V2(p[0], p[1]))).getPoints(70), 64), m);
  // smooth shading that keeps real edges (extrusions are flat-shaded otherwise)
  function smoothN(geo, deg) {
    const g = geo.index ? geo.toNonIndexed() : geo; g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal, map = new Map(), lim = Math.cos((deg || 38) * PI / 180), N = p.count;
    const key = i => `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`;
    for (let i = 0; i < N; i++) { const k = key(i); let a = map.get(k); if (!a) map.set(k, a = []); a.push(i); }
    const src = n.array.slice(), out = n.array;
    for (const a of map.values()) for (const i of a) {
      let x = 0, y = 0, z = 0; const nx = src[i * 3], ny = src[i * 3 + 1], nz = src[i * 3 + 2];
      for (const j of a) { const u = src[j * 3], v = src[j * 3 + 1], w = src[j * 3 + 2]; if (u * nx + v * ny + w * nz > lim) { x += u; y += v; z += w; } }
      const l = Math.hypot(x, y, z) || 1; out[i * 3] = x / l; out[i * 3 + 1] = y / l; out[i * 3 + 2] = z / l;
    }
    n.needsUpdate = true; return g;
  }
  function extr(shape, d, b, seg) {
    const g = new T.ExtrudeGeometry(shape, { depth: d - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 4, curveSegments: seg || 18 });
    g.translate(0, 0, -(d - 2 * b) / 2); return g;
  }
  function rr(w, h, r) {
    const s = new T.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
  }
  const rbox = (w, h, d, r, m) => mesh(smoothN(extr(rr(w, h, r), d, Math.min(r, d / 2.2) * .8, 8)), m);
  const poly = pts => { const s = new T.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); return s; };
  const tube = (pts, r, m, closed, seg) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V3(p[0], p[1], p[2])), !!closed), seg || 60, r, 14, !!closed), m);
  const dark = c => { const k = col(c); return k.r * .3 + k.g * .59 + k.b * .11 < .3; };

  function canvas(w, h, draw, opt) {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new T.CanvasTexture(c); t.anisotropy = 8; t.encoding = T.sRGBEncoding; if (opt) Object.assign(t, opt); return t;
  }
  const FONT = () => (window.BIZ && BIZ.labelFont) || "800 {}px Arial, sans-serif";
  function text(g, s, x, y, max, size, color) {
    let f = size; const set = () => g.font = FONT().replace("{}", f); set();
    while (g.measureText(s).width > max && f > 8) { f -= 2; set(); }
    g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y);
  }
  const brand = () => (window.BIZ && BIZ.short) || "";
  // printed label wrapped round a cylinder, centred on the front (+z)
  function wrapLabel(r, h, y, tex, arc, clear) {
    const m = mesh(new T.CylinderGeometry(r, r, h, 48, 1, true, -arc / 2, arc), std({ map: tex, roughness: .55, envMapIntensity: .5, transparent: !!clear, depthWrite: !clear }));
    m.position.y = y; m.renderOrder = 3; return m;
  }
  function label(title, sub, bg, band, w, h) {
    return canvas(w || 900, h || 560, (g, W, H) => {
      const ink = dark(bg) ? "#ffffff" : "#141414";
      g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = band; g.fillRect(0, 0, W, H * .26); g.fillRect(0, H * .95, W, H * .05);
      text(g, brand().toUpperCase(), W / 2, H * .14, W * .84, H * .12, dark(band) ? "#fff" : "#141414");
      const words = title.split(" "), lines = []; let l = "";
      words.forEach(q => { const t = l ? l + " " + q : q; if (t.length > 12 && l) { lines.push(l); l = q; } else l = t; }); lines.push(l);
      lines.slice(0, 3).forEach((s, i, a) => text(g, s, W / 2, H * (.56 + (i - (a.length - 1) / 2) * .16), W * .86, H * .15, ink));
      g.globalAlpha = .75; text(g, sub || "", W / 2, H * .85, W * .8, H * .065, ink); g.globalAlpha = 1;
    });
  }
  function ribbed(r, h, n, m) {
    const geo = new T.CylinderGeometry(r, r, h, n * 2), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); if (Math.hypot(x, z) > r * .99) { const k = 1 + .025 * Math.sign(Math.sin(Math.atan2(z, x) * n)); p.setX(i, x * k); p.setZ(i, z * k); } }
    geo.computeVertexNormals(); return mesh(geo, m);
  }
  function blobs(list, m) { return G(...list.map(([x, y, z, r]) => at(mesh(new T.SphereGeometry(r, 18, 14), m || foamM), x, y, z))); }

  /* ================= NAILS ================= */
  function polish(o) {
    const c = o.col || "#c8102e";
    const outer = [[.001, -1.25], [.5, -1.25], [.61, -1.16], [.64, -.75], [.61, -.25], [.46, .1], [.26, .24], [.25, .4]];
    const inner = [[.001, -1.04], [.46, -1.04], [.555, -.95], [.58, -.72], [.55, -.27], [.41, .04], [.2, .18], [.001, .2]];
    const lac = o.glitter ? phys({ color: col(c), roughness: .3, metalness: .55, clearcoat: 1, map: sparkle(c), envMapIntensity: 1.3 }) : gloss(c);
    const lab = canvas(700, 200, (g, W, H) => { text(g, brand(), W / 2, H * .38, W * .9, 92, dark(c) ? "#fff" : "#141414"); g.globalAlpha = .85; text(g, o.name || "NAIL LACQUER · 15 ML", W / 2, H * .78, W * .8, 34, dark(c) ? "#fff" : "#141414"); });
    const g = G(lathe(inner, lac), lathe(outer, glass("#ffffff", .08)), wrapLabel(.652, .36, -.68, lab, 2.1, true));
    g.add(at(cyl(.27, .27, .24, gold), 0, .36));
    const cap = lathe([[.26, .48], [.27, .55], [.235, 1.2], [.2, 1.92], [.17, 2], [.001, 2.02]], black, true); g.add(cap);
    return g;
  }
  function sparkle(c) {
    return canvas(512, 512, (g, W, H) => { g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); for (let i = 0; i < 5200; i++) { g.fillStyle = ["#ffffff", "#ffe9b0", "#8a8a8a", "#ffd0dc", "#555"][i % 5]; g.fillRect((i * 97.3) % W, (i * 61.7 + i * i * .013) % H, 2 + i % 3, 2 + i % 2); } }, { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping });
  }
  // one press-on nail: a curved sheet cut to a salon shape
  function nailGeo(shape, L, W) {
    const nu = 18, nv = 40, pos = [], uv = [], idx = [];
    const tip = v => {
      const t = Math.max(0, (v - .5) / .5);
      if (shape === "square") return 1 - .02 * t - (v > .97 ? .06 * (v - .97) / .03 : 0);
      if (shape === "coffin") return 1 - .42 * t - (v > .975 ? .04 : 0);
      if (shape === "almond") return Math.pow(Math.max(0, 1 - Math.pow(t, 2.1)), .62);
      if (shape === "stiletto") return Math.max(0, 1 - Math.pow(t, 1.25));
      const q = Math.max(0, (v - .74) / .26); return Math.sqrt(Math.max(0, 1 - q * q));
    };
    for (let j = 0; j <= nv; j++) {
      const v = j / nv, b = v < .2 ? Math.sqrt(Math.max(0, 1 - Math.pow((.2 - v) / .2, 2))) : 1, hw = Math.min(b, tip(v));
      for (let i = 0; i <= nu; i++) {
        const u = (i / nu) * 2 - 1, th = u * hw * 1.05;
        pos.push(Math.sin(th) * W / Math.sin(1.05), v * L, (Math.cos(th) - 1) * W * .95 + Math.sin(v * PI * .55) * L * .1); uv.push(.5 + u * hw / 2, v);
      }
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  function nailTex(c, art, i) {
    return canvas(256, 512, (g, W, H) => {
      g.fillStyle = c; g.fillRect(0, 0, W, H);          // canvas top = nail tip
      const w = "#ffffff", ink = dark(c) ? "#ffffff" : "#1a1a1a";
      if (art === "french") { g.fillStyle = "#f3d3c8"; g.fillRect(0, 0, W, H); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, H * .3); g.quadraticCurveTo(W / 2, H * .13, 0, H * .3); g.fill(); }
      if (art === "ombre") { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(.05, c); q.addColorStop(.75, "#f6dcd2"); g.fillStyle = q; g.fillRect(0, 0, W, H); }
      if (art === "glitter" && i % 2 === 1) for (let k = 0; k < 2600; k++) { g.fillStyle = ["#fff", "#ffe08a", "#d9d9d9", "#ffc2d1"][k % 4]; g.fillRect((k * 53.7) % W, (k * 29.3 + k * k * .017) % H, 3, 3); }
      if (art === "floral" && (i === 1 || i === 3)) [[128, 190], [80, 330], [180, 350], [150, 90]].forEach(([x, y], n) => { for (let a = 0; a < 5; a++) { g.fillStyle = n % 2 ? "#ffd54a" : w; if (c === "#ffffff") g.fillStyle = "#e58aa3"; g.beginPath(); g.ellipse(x + Math.cos(a * 1.257) * 17, y + Math.sin(a * 1.257) * 17, 13, 9, a * 1.257, 0, 7); g.fill(); } g.fillStyle = "#e0a21a"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); });
      if (art === "marble" && i % 2 === 0) { g.fillStyle = "#f8f6f3"; g.fillRect(0, 0, W, H); g.lineCap = "round"; for (let k = 0; k < 7; k++) { g.strokeStyle = k % 3 ? "rgba(90,90,96,.45)" : "#c9a24b"; g.lineWidth = k % 3 ? 3 + k : 3; g.beginPath(); g.moveTo(-20, k * 80 + 20); g.bezierCurveTo(90, k * 80 - 60, 150, k * 80 + 90, 290, k * 80 - 30); g.stroke(); } }
      if (art === "dots" && i % 2 === 0) for (let k = 0; k < 24; k++) { g.fillStyle = ink; g.beginPath(); g.arc(40 + (k % 4) * 60, 40 + Math.floor(k / 4) * 80, 9, 0, 7); g.fill(); }
    });
  }
  function nails(o) {
    const L = { short: .95, medium: 1.35, long: 1.85 }[o.len || "medium"], g = new T.Group(), S = [.8, .95, 1.05, .97, .78];
    const cols = o.cols || [o.col || "#c8102e"];
    S.forEach((s, i) => {
      const c = cols[i % cols.length], tex = nailTex(c, o.art, i);
      const fin = o.finish === "matte" ? std({ map: tex, roughness: .72, envMapIntensity: .5, side: T.DoubleSide }) : o.finish === "chrome" ? std({ map: tex, metalness: .92, roughness: .14, envMapIntensity: 1.5, side: T.DoubleSide }) : phys({ map: tex, roughness: .12, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.15, side: T.DoubleSide });
      const x = (i - 2) * .56, a = -(i - 2) * .07, z = -.06 * (i - 2) * (i - 2), st = .5 + (s - .75) * .7;
      const n = at(mesh(nailGeo(o.shape || "almond", L * s, .235 * (.85 + s * .15)), fin), x - Math.sin(a) * st, st - .12, z + .06, 0, 0, a); g.add(n);
      g.add(at(cyl(.02, .02, st + .3, gold, 12), x, (st) / 2, z, 0, 0, a));
    });
    const base = at(rbox(3, .5, .62, .16, black), 0, -.2, -.05); g.add(base);
    const pl = canvas(1024, 150, (q, W, H) => text(q, brand(), W / 2, H / 2, W * .8, 96, "#ffffff"));
    g.add(at(mesh(new T.PlaneGeometry(2.2, .32), new T.MeshBasicMaterial({ map: pl, transparent: true })), 0, -.2, .27));
    return g;
  }
  function lamp(o) {
    const s = new T.Shape(); s.moveTo(-1.15, 0); s.lineTo(-1.15, .35); s.bezierCurveTo(-1.15, 1.45, 1.15, 1.45, 1.15, .35); s.lineTo(1.15, 0); s.lineTo(.82, 0); s.lineTo(.82, .3); s.bezierCurveTo(.82, .98, -.82, .98, -.82, .3); s.lineTo(-.82, 0); s.lineTo(-1.15, 0);
    const g = G(mesh(smoothN(extr(s, 1.7, .08, 28)), plastic(o.col || "#ffffff", .2)));
    g.add(at(rbox(2.3, .14, 1.7, .06, plastic("#f1f1f3")), 0, -.05));
    g.add(at(rbox(1.64, .78, .1, .1, plastic("#e9e9ee")), 0, .42, -.72));
    const glow = new T.MeshBasicMaterial({ color: 0x8d5bff }), led = new T.MeshBasicMaterial({ color: 0xe6dcff });
    g.add(at(mesh(new T.PlaneGeometry(1.6, 1.4), new T.MeshBasicMaterial({ color: 0x5a35c9 })), 0, .03, 0, -PI / 2));
    for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { const a = PI * (.14 + i * .09); g.add(at(mesh(new T.SphereGeometry(.035, 10, 8), j % 2 ? glow : led), Math.cos(a) * .78, .2 + Math.sin(a) * .56, -.4 + j * .4)); }
    const scr = canvas(256, 128, (q, W, H) => { q.fillStyle = "#101014"; q.fillRect(0, 0, W, H); q.font = "bold 84px Arial"; q.fillStyle = "#7ff0ff"; q.textAlign = "center"; q.textBaseline = "middle"; q.fillText("60s", W / 2, H / 2 + 4); });
    g.add(at(mesh(new T.PlaneGeometry(.5, .24), new T.MeshBasicMaterial({ map: scr })), 0, 1.24, .32, -PI / 2 + .02));
    [[-.15], [.15]].forEach(([x]) => g.add(at(cyl(.07, .07, .05, chrome, 24), x, 1.19, .58)));
    return g;
  }
  function footspa(o) {
    const bowl = lathe([[.001, -.55], [.95, -.55], [1.02, -.5], [1.3, .1], [1.36, .3], [1.42, .34], [1.4, .4], [1.3, .38], [1.24, .28], [1.2, .2]], gloss(o.col || "#ffffff"));
    const water = at(mesh(new T.CircleGeometry(1.19, 60), phys({ color: col("#7ed3d1"), roughness: .05, transparent: true, opacity: .85, clearcoat: 1, envMapIntensity: 1.5 })), 0, .17, 0, -PI / 2);
    const g = G(bowl, water);
    ["#c8102e", "#e24a5f", "#f7b9c4", "#c8102e", "#ffffff", "#e24a5f", "#c8102e", "#f7b9c4"].forEach((c, i) => { const a = i * 2.4, r = .25 + (i % 4) * .22, p = mesh(new T.SphereGeometry(.16, 18, 10, 0, PI * 2, 0, 1.1), phys({ color: col(c), roughness: .5, side: T.DoubleSide })); p.scale.set(1, .5, .75); g.add(at(p, Math.cos(a) * r, .13, Math.sin(a) * r, .15, a, .1)); });
    blobs([[-.75, .2, .55, .1], [-.6, .2, .72, .13], [-.85, .2, .3, .08], [.8, .2, -.4, .12], [.68, .2, -.6, .09], [.92, .2, -.2, .07]], glass("#ffffff", .5)).children.slice().forEach(x => g.add(x));
    const towel = at(rbox(.72, .3, 1, .12, cloth("#c8102e")), 1.12, .52, .1, 0, .2, -.12); g.add(towel, at(rbox(.74, .06, .96, .03, cloth("#ffffff")), 1.14, .53, .1, 0, .2, -.12));
    return g;
  }
  function powder(o) {   // acrylic powder jar + brush
    const g = G(lathe([[.001, -.6], [.7, -.6], [.78, -.52], [.78, .3], [.7, .42], [.66, .5]], glass("#ffffff", .3)), lathe([[.001, -.5], [.66, -.5], [.71, -.45], [.71, .1], [.001, .16]], cloth(o.col || "#f4b8c4")));
    g.add(at(ribbed(.72, .3, 48, gold), 0, .62), wrapLabel(.79, .5, -.18, label(o.name || "Acrylic Powder", "PROFESSIONAL · 30 G", "#ffffff", "#141414", 900, 380), 2.7));
    const b = G(at(cyl(.045, .07, 1.7, gloss("#c8102e"), 24), 0, .2), at(cyl(.06, .05, .4, chrome, 24), 0, 1.2), lathe([[.055, 1.4], [.08, 1.55], [.05, 1.78], [.001, 1.92]], cloth("#7a4a2a"))); g.add(at(b, .98, .0, .25, 0, 0, -.16)); return g;
  }
  function dropper(o) {
    const pf = [[.001, -1], [.42, -1], [.5, -.93], [.52, -.75], [.52, .35], [.45, .55], [.26, .7], [.2, .78], [.2, .9]];
    return G(lathe(pf, glass(o.tint || "#8a4512", .42)), lathe(pf.filter(q => q[1] <= .45).map(([x, y]) => [x * .92, y]).concat([[.001, .45]]), phys({ color: col(o.col || "#d79a2b"), roughness: .15, transparent: true, opacity: .92, clearcoat: .6 })),
      wrapLabel(.527, .95, -.25, label(o.name || "Cuticle Oil", o.sub || "ALMOND · VITAMIN E", "#ffffff", o.band || "#c8102e", 900, 640), 3), at(ribbed(.25, .42, 36, gold), 0, 1.08), lathe([[.001, 1.28], [.16, 1.3], [.19, 1.45], [.18, 1.7], [.1, 1.86], [.001, 1.9]], black));
  }
  function pump(o) {
    const pf = [[.001, -1.2], [.52, -1.2], [.62, -1.1], [.63, -.9], [.63, .5], [.56, .75], [.3, .92], [.26, 1]];
    return G(lathe(pf, plastic(o.col || "#ffffff", .25)), wrapLabel(.64, 1.2, -.25, label(o.name || "Remover", o.sub || "GENTLE · 250 ML", o.bg || "#ffffff", o.band || "#141414", 900, 640), 3.1), at(cyl(.3, .3, .24, black), 0, 1.1), at(cyl(.07, .07, .4, black, 16), 0, 1.38), at(rbox(.78, .2, .3, .08, black), .16, 1.62, 0));
  }

  /* ================= GYM ================= */
  const kgTex = (big, small, bg, fg) => canvas(512, 512, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); text(g, big, W / 2, H * .47, W * .7, 190, fg); text(g, small, W / 2, H * .7, W * .7, 64, fg); });
  function dumbbell(o) {
    const hex = poly([0, 1, 2, 3, 4, 5].map(i => [Math.cos(i * PI / 3 + PI / 6) * .72, Math.sin(i * PI / 3 + PI / 6) * .72])), g = new T.Group();
    [-1, 1].forEach(s => {
      g.add(at(mesh(smoothN(extr(hex, .82, .12, 2), 24), rubber("#1b1c1f")), s * 1, 0, 0, 0, PI / 2));
      g.add(at(mesh(new T.RingGeometry(.4, .46, 48), std({ color: col(o.col || "#d3121f"), roughness: .5 })), s * 1.413, 0, 0, 0, s * PI / 2));
      g.add(at(mesh(new T.CircleGeometry(.39, 40), std({ map: kgTex(o.kg || "20", "KG", "#1b1c1f", "#ffffff"), roughness: .6 })), s * 1.413, 0, 0, 0, s * PI / 2));
      g.add(at(cyl(.2, .26, .14, chrome, 32), s * .56, 0, 0, 0, 0, -s * PI / 2));
    });
    g.add(at(mesh(new T.LatheGeometry([[.15, -.55], [.165, -.3], [.18, 0], [.165, .3], [.15, .55]].map(p => V2(p[0], p[1])), 40), steel), 0, 0, 0, 0, 0, PI / 2));
    g.rotation.z = .12; return g;
  }
  function kettlebell(o) {
    const g = G(lathe([[.001, -.92], [.5, -.92], [.62, -.86], [.88, -.45], [.93, -.05], [.8, .42], [.5, .72], [.2, .84], [.001, .86]], rubber("#1b1c1f")));
    g.add(tube([[-.42, .5, 0], [-.62, .95, 0], [-.58, 1.32, 0], [-.28, 1.52, 0], [.28, 1.52, 0], [.58, 1.32, 0], [.62, .95, 0], [.42, .5, 0]], .135, std({ color: 0x2a2c30, roughness: .45, metalness: .6 })));
    g.add(at(mesh(new T.TorusGeometry(.66, .05, 14, 64), plastic(o.col || "#5aa82e")), 0, .56, 0, PI / 2));
    const t = canvas(600, 420, (q, W, H) => { q.fillStyle = o.col || "#5aa82e"; q.beginPath(); q.arc(W / 2, H / 2, 200, 0, 7); q.fill(); const f = dark(o.col || "#5aa82e") ? "#fff" : "#111"; text(q, o.kg || "16", W / 2, H * .45, 260, 170, f); text(q, "KG", W / 2, H * .72, 200, 60, f); });
    g.add(wrapLabel(.945, .7, -.1, t, 1.05, true)); return g;
  }
  const PC = { 25: ["#d3121f", .98, .2], 20: ["#1e4fb8", .98, .17], 15: ["#e8c21a", .9, .15], 10: ["#2f8f3a", .8, .13], 5: ["#e9e9e9", .56, .11], 2.5: ["#1b1c1f", .44, .09] };
  function plateMesh(kg, o) {
    let [c, r, w] = PC[kg] || PC[20]; if (o && o.col) c = o.col;
    const f = dark(c) ? "#fff" : "#111", g = G(at(mesh(new T.LatheGeometry([[.13, -w / 2], [.3, -w / 2], [.32, -w * .32], [r * .74, -w * .32], [r * .78, -w / 2], [r * .97, -w / 2], [r, -w * .36], [r, w * .36], [r * .97, w / 2], [r * .78, w / 2], [r * .74, w * .32], [.32, w * .32], [.3, w / 2], [.13, w / 2]].map(p => V2(p[0], p[1])), 72), rubber(c)), 0, 0, 0, 0, 0, PI / 2));
    if (r > .5) {
      const t = canvas(1024, 1024, (q, W) => {
        q.translate(W / 2, W / 2); const R = W * .5 * .765; q.fillStyle = f; q.font = FONT().replace("{}", 82); q.textAlign = "center"; q.textBaseline = "middle";
        const arc = (s, mid) => { const w2 = [...s].map(ch => q.measureText(ch).width + 7), tot = w2.reduce((a, b) => a + b, 0); let a = mid - tot / R / 2; [...s].forEach((ch, i) => { a += w2[i] / R / 2; q.save(); q.rotate(a); q.translate(0, -R); q.fillText(ch, 0, 0); q.restore(); a += w2[i] / R / 2; }); };
        arc((o && o.text) || brand().toUpperCase(), 0); arc(kg + " KG", PI);
      });
      [-1, 1].forEach(s => g.add(at(mesh(new T.RingGeometry(.3, r * .76, 64), std({ map: t, transparent: true, roughness: .6 })), s * (w * .32 + .006), 0, 0, 0, s * PI / 2)));
      // RingGeometry maps uv over the full outer radius, so the arc text lands on the flat face
    }
    g.add(at(cyl(.14, .14, w + .02, steel, 32, true), 0, 0, 0, 0, 0, PI / 2)); return g;
  }
  function plate(o) { const g = G(at(plateMesh(o.kg || 25, o), 0, 0, 0, 0, -PI / 2)); if (o.pair) { const b = at(plateMesh(o.pair, { text: o.text }), .55, -.08, -.42, 0, -PI / 2 + .25); g.add(b); } return g; }
  function barbell(o) {
    const g = G(at(cyl(.045, .045, 4.4, steel, 20), 0, 0, 0, 0, 0, PI / 2)), ps = o.plates || [25, 10];
    [-1, 1].forEach(s => {
      g.add(at(cyl(.09, .09, 1.05, chrome, 28), s * 2.0, 0, 0, 0, 0, PI / 2), at(cyl(.15, .15, .08, chrome, 28), s * 1.45, 0, 0, 0, 0, PI / 2));
      let x = 1.5; ps.forEach(k => { const w = PC[k][2]; x += w / 2; const p = plateMesh(k, o); p.scale.set(1, .85, .85); p.position.x = s * x; g.add(p); x += w / 2 + .01; });
      g.add(at(cyl(.16, .16, .14, black, 28), s * (x + .08), 0, 0, 0, 0, PI / 2));
    });
    return g;
  }
  function rack(o) {   // bench press station
    const m = paint(o.col || "#d3121f"), g = new T.Group(), b = (w, h, d, x, y, z, mm) => g.add(at(rbox(w, h, d, .03, mm || m), x, y, z));
    [-.95, .95].forEach(x => { b(.14, 2.1, .14, x, .1, -.7); b(.14, .12, 1.3, x, -.92, -.55); b(.18, .1, .3, x, .82, -.56, black); });
    b(2.0, .12, .12, 0, -.75, -.7); b(2.0, .1, .1, 0, .2, -.76);
    b(.16, .14, 2, 0, -.32, .45); b(.14, .6, .14, 0, -.62, 1.3); b(.9, .1, .14, 0, -.94, 1.32); b(.14, .5, .14, 0, -.6, -.45);
    b(.56, .16, 2.3, 0, -.18, .35, plastic("#141416", .5));
    const bar = barbell({ plates: [25], col: o.col || "#d3121f" }); bar.scale.setScalar(.72); bar.position.set(0, .93, -.52); g.add(bar); return g;
  }
  function ball(o) {
    const g = G(mesh(new T.SphereGeometry(1.1, 64, 40), gloss(o.col || "#7a3fb5"))); [-.55, -.3, .3, .55].forEach(y => g.add(at(mesh(new T.TorusGeometry(Math.sqrt(1.21 - y * y), .022, 10, 80), plastic(o.col || "#7a3fb5")), 0, y, 0, PI / 2))); return g;
  }
  let FB = null;
  function football() {
    if (!FB) {
      const p = (1 + Math.sqrt(5)) / 2, pent = [], hex = [];
      [-1, 1].forEach(a => [-1, 1].forEach(b => { pent.push(V3(0, a, b * p), V3(a, b * p, 0), V3(b * p, 0, a)); hex.push(V3(0, a / p, b * p), V3(a / p, b * p, 0), V3(b * p, 0, a / p)); [-1, 1].forEach(c => hex.push(V3(a, b, c))); }));
      const F = pent.map(v => [v.normalize(), 2.32744, 1]).concat(hex.map(v => [v.normalize(), 2.26728, 0]));
      FB = canvas(1024, 512, (g, W, H) => {
        const im = g.createImageData(W, H), d = im.data;
        for (let y = 0; y < H; y++) { const th = (y + .5) / H * PI, st = Math.sin(th), ct = Math.cos(th); for (let x = 0; x < W; x++) { const ph = (x + .5) / W * 2 * PI, X = -Math.cos(ph) * st, Z = Math.sin(ph) * st; let a = 0, b = 0, k = 0; for (const f of F) { const s = (X * f[0].x + ct * f[0].y + Z * f[0].z) / f[1]; if (s > a) { b = a; a = s; k = f[2]; } else if (s > b) b = s; } const e = a - b, v = e < .0035 ? 70 : k ? 24 : 246, i = (y * W + x) * 4; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } }
        g.putImageData(im, 0, 0);
      });
    }
    return G(mesh(new T.SphereGeometry(1.1, 64, 40), phys({ map: FB, roughness: .4, clearcoat: .4 })));
  }
  function roll(c, h, r, tail) {   // rolled belt or mat, spiral end
    const sp = canvas(512, 512, (g, W) => { g.fillStyle = c; g.fillRect(0, 0, W, W); g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 5; g.beginPath(); for (let a = 0; a < 44; a += .1) { const q = 18 + a * 5.4; g.lineTo(W / 2 + Math.cos(a) * q, W / 2 + Math.sin(a) * q); } g.stroke(); });
    const m = cloth(c), e = std({ map: sp, roughness: .95 }), g = G(mesh(new T.CylinderGeometry(r, r, h, 64), [m, e, e]));
    if (tail) g.add(at(rbox(r * 1.3, h * .98, .07, .03, m), r * .55, 0, r * .98, 0, .12)); return g;
  }
  function belts(o) { const g = new T.Group(); (o.cols || ["#141414", "#6b3fa0", "#2f8f3a", "#f2c230", "#ffffff"]).forEach((c, i) => g.add(at(roll(c, .36, .86, true), 0, -.9 + i * .4, 0, 0, i * .55 - .8))); return g; }
  function mat(o) { const g = at(roll(o.col || "#17a398", 2.3, .62), 0, 0, 0, 0, 0, .0); [-.7, .7].forEach(y => g.add(at(mesh(new T.TorusGeometry(.63, .045, 12, 60), rubber()), 0, y, 0, PI / 2))); return G(g); }
  function shaker(o) {
    const c = o.col || "#d3121f"; const pf = [[.001, -1.2], [.48, -1.2], [.52, -1.14], [.66, .62], [.66, .7]];
    const t = canvas(900, 640, (g, W, H) => { text(g, brand().toUpperCase(), W / 2, H * .4, W * .86, 130, "#fff"); text(g, o.name || "STAY HYDRATED", W / 2, H * .62, W * .8, 56, "#fff"); g.fillStyle = "#fff"; for (let i = 0; i < 9; i++) g.fillRect(W * .04, H * .08 + i * 62, i % 2 ? 40 : 70, 6); });
    return G(lathe(pf, phys({ color: col("#24262b"), roughness: .25, transparent: true, opacity: .93, clearcoat: .8 })), (() => { const l = mesh(new T.CylinderGeometry(.645, .545, 1.4, 48, 1, true, -1.45, 2.9), std({ map: t, transparent: true, roughness: .5, depthWrite: false })); l.position.y = -.2; l.scale.set(1.01, 1, 1.01); return l; })(), at(ribbed(.7, .42, 44, plastic(c)), 0, .9), at(cyl(.44, .66, .16, plastic(c)), 0, 1.18), at(cyl(.2, .2, .26, black), .2, 1.32), tube([[-.42, 1.2, 0], [-.4, 1.55, 0], [0, 1.68, 0], [.3, 1.6, 0], [.45, 1.22, 0]], .05, plastic(c)));
  }
  function card(o) {
    const a = o.col || "#d3121f", f = canvas(1024, 646, (g, W, H) => {
      g.fillStyle = o.bg || "#121214"; g.fillRect(0, 0, W, H); g.fillStyle = a; g.beginPath(); g.moveTo(W * .62, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(W * .4, H); g.fill();
      g.textAlign = "left"; const L = (s, y, z, c) => { let q = z; g.font = FONT().replace("{}", q); while (g.measureText(s).width > W * .82 && q > 10) { q -= 2; g.font = FONT().replace("{}", q); } g.fillStyle = c; g.fillText(s, 60, y); };
      L(brand().toUpperCase(), 150, 92, "#fff"); L(o.name || "MEMBERSHIP", 250, 54, o.acc || "#f2e500"); L("MEMBER  0001", 540, 46, "#fff");
      for (let i = 0; i < 46; i++) { g.fillStyle = "#fff"; g.fillRect(W * .66 + i * 6.4, 470, (i * 7) % 4 + 1, 90); }
    });
    const back = canvas(1024, 646, (g, W, H) => { g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = "#0c0c0d"; g.fillRect(0, 80, W, 120); text(g, brand().toUpperCase(), W / 2, H * .62, W * .8, 100, "#fff"); });
    const P = (t, s) => at(mesh(new T.PlaneGeometry(2.42, 1.5), phys({ map: t, roughness: .3, clearcoat: .8 })), 0, 0, s * .036, 0, s < 0 ? PI : 0);
    return at(G(rbox(2.5, 1.58, .07, .12, plastic("#0f0f10")), P(f, 1), P(back, -1)), 0, 0, 0, 0, 0, .08);
  }
  function treadmill(o) {
    const c = o.col || "#d3121f", g = new T.Group(), b = (w, h, d, x, y, z, m, rx) => g.add(at(rbox(w, h, d, .05, m), x, y, z, rx));
    b(1.15, .22, 2.7, 0, -.85, .1, plastic("#1b1c1f")); b(.8, .04, 2.5, 0, -.73, .15, rubber("#2c2e33")); b(.1, .06, 2.6, -.5, -.72, .1, paint(c)); b(.1, .06, 2.6, .5, -.72, .1, paint(c)); b(1.15, .34, .5, 0, -.72, -1.15, paint(c));
    [-.52, .52].forEach(x => { b(.1, 1.9, .14, x, .1, -1.05, steel, -.12); b(.09, .09, .85, x, .6, -.78, rubber()); });
    b(1.2, .7, .12, 0, 1.05, -1.1, plastic("#141416"), -.35);
    const s = canvas(512, 300, (q, W, H) => { q.fillStyle = "#07131a"; q.fillRect(0, 0, W, H); q.fillStyle = "#58e07a"; q.font = "bold 110px Arial"; q.textAlign = "center"; q.fillText("5.0 km", W / 2, 140); q.fillStyle = "#ffcf3a"; for (let i = 0; i < 12; i++) { const h = 24 + ((i * 37) % 90); q.fillRect(50 + i * 35, 270 - h, 24, h); } });
    g.add(at(mesh(new T.PlaneGeometry(.95, .5), new T.MeshBasicMaterial({ map: s })), 0, 1.07, -1.035, -.35)); return g;
  }
  function gloves(o) {
    const one = s => { const m = gloss(o.col || "#d3121f"), h = mesh(new T.SphereGeometry(.62, 40, 30), m); h.scale.set(.92, 1.1, .82); const th = mesh(new T.SphereGeometry(.25, 28, 20), m); th.scale.set(.85, 1.7, .9);
      return G(h, at(th, s * -.5, -.05, .28, .2, 0, s * .25), at(cyl(.42, .47, .62, m), 0, -.82), at(cyl(.45, .485, .26, plastic("#ffffff")), 0, -.92), at(mesh(new T.TorusGeometry(.47, .04, 12, 48), black), 0, -1.12, 0, PI / 2)); };
    return G(at(one(1), -.62, .05, .1, 0, .2, .12), at(one(-1), .62, -.05, -.12, 0, -.2, -.12));
  }

  /* ================= CARS ================= */
  function wheel(r, w, spokes) {
    const g = G(at(mesh(new T.LatheGeometry([[r * .66, -w / 2], [r * .9, -w / 2], [r * .985, -w * .38], [r, -w * .2], [r, w * .2], [r * .985, w * .38], [r * .9, w / 2], [r * .66, w / 2], [r * .64, w * .3], [r * .64, -w * .3], [r * .66, -w / 2]].map(p => V2(p[0], p[1])), 56), rubber("#141517")), 0, 0, 0, PI / 2));
    g.add(at(cyl(r * .66, r * .66, w * .7, std({ color: 0x3a3d42, metalness: .8, roughness: .5, side: T.DoubleSide }), 48, true), 0, 0, 0, PI / 2), at(cyl(r * .5, r * .5, w * .2, steel, 40), 0, 0, 0, PI / 2));
    [-1, 1].forEach(s => { g.add(at(mesh(new T.TorusGeometry(r * .65, r * .035, 12, 56), chrome), 0, 0, s * w * .46)); const n = spokes || 5; for (let i = 0; i < n; i++) { const a = i / n * PI * 2, b = rbox(r * .17, r * .62, w * .12, r * .03, chrome); b.position.set(Math.sin(a) * r * .34, Math.cos(a) * r * .34, s * w * .42); b.rotation.z = -a; g.add(b); } g.add(at(cyl(r * .15, r * .17, w * .16, chrome, 28), 0, 0, s * w * .45, PI / 2)); });
    return g;
  }
  const CARS = {
    // body: painted lower shell (belt line), cab: glasshouse outline, xw: wheel centres
    saloon: { L: 2.25, wr: .37, xw: [-1.4, 1.38], hw: .86, body: [[-2.25, .32], [-2.28, .62], [-2.2, .86], [-1.55, .95], [-.95, .99], [1.2, 1.0], [1.95, .97], [2.2, .9], [2.26, .6], [2.2, .32]], cab: [[-1.12, .95], [-.36, 1.42], [.72, 1.44], [1.55, .97]], pil: [.18, .9] },
    suv: { L: 2.25, wr: .44, xw: [-1.36, 1.36], hw: .93, body: [[-2.2, .42], [-2.24, .8], [-2.12, 1.05], [-1.5, 1.14], [-1.0, 1.18], [1.9, 1.2], [2.14, 1.14], [2.2, .8], [2.16, .42]], cab: [[-1.18, 1.14], [-.56, 1.72], [1.62, 1.74], [2.02, 1.16]], pil: [.18, 1.12], rails: 1 },
    van: { L: 2.3, wr: .38, xw: [-1.45, 1.35], hw: .9, body: [[-2.25, .36], [-2.3, .72], [-2.22, 1.02], [-1.95, 1.1], [2.2, 1.12], [2.24, .8], [2.22, .36]], cab: [[-2.0, 1.06], [-1.38, 1.86], [2.1, 1.9], [2.2, 1.08]], pil: [-.72, .3, 1.25] }
  };
  function car(o) {
    const C = CARS[o.type || "saloon"], P = paint(o.col || "#d02a1e"), g = new T.Group(), R = C.wr + .07, base = C.body[0][1];
    const tuck = (geo, y0, y1, amt) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const e = Math.pow(Math.abs(x) / C.L, 6) * (o.type === "van" ? .02 : .09), t = y1 ? Math.max(0, (y - y0) / (y1 - y0)) * amt : 0; p.setZ(i, p.getZ(i) * (1 - e - t)); } return smoothN(geo, 42); };
    // lower body with wheel arches
    const s = new T.Shape(), B = C.body; s.moveTo(B[0][0], B[0][1]);
    const top = new T.SplineCurve(B.slice(1, -1).map(p => V2(p[0], p[1]))).getPoints(46); top.forEach(p => s.lineTo(p.x, p.y)); s.lineTo(B[B.length - 1][0], B[B.length - 1][1]);
    [C.xw[1], C.xw[0]].forEach(x => { s.lineTo(x + R, base); s.absarc(x, C.wr, R, Math.asin((base - C.wr) / R), PI - Math.asin((base - C.wr) / R), false); s.lineTo(x - R, base); });
    s.lineTo(B[0][0], B[0][1]);
    g.add(mesh(tuck(extr(s, C.hw * 2, .09, 20)), P));
    g.add(at(rbox(C.L * 1.86, .2, C.hw * 1.72, .05, rubber("#0f1011")), 0, base + .08));                                 // sill / floor
    // glasshouse, roof, pillars
    const K = C.cab, yb = K[0][1], yt = K[1][1], amt = .2, zAt = y => C.hw * .985 * (1 - .0 - Math.max(0, (y - yb) / (yt - yb)) * amt);
    const cs = new T.Shape(); cs.moveTo(K[0][0], K[0][1]); cs.quadraticCurveTo(K[1][0] - .22, K[1][1] - .08, K[1][0], K[1][1]); cs.quadraticCurveTo((K[1][0] + K[2][0]) / 2, K[1][1] + .06, K[2][0], K[2][1]); cs.quadraticCurveTo(K[2][0] + (K[3][0] - K[2][0]) * .55, K[2][1] - .06, K[3][0], K[3][1]); cs.lineTo(K[0][0], K[0][1]);
    const win = phys({ color: 0x05080a, roughness: .1, metalness: 0, clearcoat: .6, clearcoatRoughness: .04, envMapIntensity: .55 });
    g.add(mesh(tuck(extr(cs, C.hw * 1.95, .05, 22), yb, yt, amt), win));
    const rs = new T.Shape(), rw = zAt(yt) * 2 + .03; const y1 = K[1][1] + .035, y2 = K[2][1] + .035, x1 = K[1][0] - .05, x2 = K[2][0] + .05; rs.moveTo(x1, y1 - .02); rs.quadraticCurveTo((x1 + x2) / 2, yt + .16, x2, y2 - .02); rs.lineTo(x2, y2 - .1); rs.lineTo(x1, y1 - .1); rs.lineTo(x1, y1 - .02);
    g.add(mesh(smoothN(extr(rs, rw, .045, 22)), P));
    const bar = (a, b, r, m) => { const d = b.clone().sub(a), c = cyl(r, r, d.length(), m, 14); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(c); };
    [-1, 1].forEach(z => {
      bar(V3(K[0][0] + .06, yb + .0, z * (zAt(yb) - .02)), V3(K[1][0] - .02, yt - .05, z * (zAt(yt) - .01)), .035, P); bar(V3(K[3][0] - .06, yb + .02, z * (zAt(yb) - .02)), V3(K[2][0] + .02, yt - .06, z * (zAt(yt) - .01)), .06, P);
      C.pil.forEach((x, i) => bar(V3(x, yb, z * (zAt(yb) + .0)), V3(x - .02, yt - .04, z * (zAt(yt) + .005)), i ? .035 : .028, i && o.type === "saloon" ? P : black));
      if (C.rails) bar(V3(K[1][0] + .15, yt + .1, z * (zAt(yt) - .1)), V3(K[2][0] - .15, yt + .1, z * (zAt(yt) - .1)), .022, chrome);
      // doors, handles, mirrors, trim
      const zd = z * (C.hw + .001); C.pil.concat([K[0][0] + .28]).forEach(x => g.add(at(mesh(new T.BoxGeometry(.012, yb - base - .24, .008), black), x, (yb + base) / 2 + .02, zd)));
      C.pil.forEach(x => g.add(at(rbox(.2, .04, .05, .015, chrome), x - .2, yb - .16, zd)));
      g.add(at(mesh(new T.BoxGeometry(C.L * 1.05, .035, .02), black), 0, base + .2, zd));
      const mir = mesh(new T.SphereGeometry(.12, 22, 16), P); mir.scale.set(.7, .75, 1.1); g.add(at(mir, K[0][0] + .28, yb + .1, z * (C.hw + .1)));
      // lamps
      const hl = mesh(new T.SphereGeometry(.2, 26, 18), phys({ color: 0xf5fbff, roughness: .05, clearcoat: 1, emissive: 0x8fa4b0, emissiveIntensity: .35, envMapIntensity: 1.6 })); hl.scale.set(.6, .5, 1.05); g.add(at(hl, -C.L * .935, yb - .23, z * C.hw * .66, 0, z * -.35));
      const tl = mesh(new T.SphereGeometry(.2, 26, 18), phys({ color: 0xc00d12, roughness: .08, clearcoat: 1, emissive: 0x7a0000, emissiveIntensity: .6 })); tl.scale.set(.42, o.type === "saloon" || !o.type ? .5 : .95, .8); g.add(at(tl, C.L * .945, yb - .2, z * C.hw * .7));
      C.xw.forEach(x => g.add(at(wheel(C.wr, .26, o.type === "suv" ? 6 : 5), x, C.wr, z * (C.hw - .11))));
    });
    // grille, bumpers, Kenyan-style plates
    g.add(at(rbox(.12, .2, C.hw * .95, .04, black), -C.L * .985, yb - .27), at(mesh(new T.BoxGeometry(.03, .025, C.hw * .9), chrome), -C.L * 1.015, yb - .22), at(rbox(.12, .16, C.hw * 1.3, .05, rubber("#1a1b1d")), -C.L * .97, base + .1), at(rbox(.12, .16, C.hw * 1.3, .05, rubber("#1a1b1d")), C.L * .955, base + .1));
    const pl = (bg) => std({ map: canvas(512, 128, (q, W, H) => { q.fillStyle = bg; q.fillRect(0, 0, W, H); q.strokeStyle = "#111"; q.lineWidth = 8; q.strokeRect(4, 4, W - 8, H - 8); q.fillStyle = "#111"; q.font = "bold 92px Arial"; q.textAlign = "center"; q.textBaseline = "middle"; q.fillText(o.plate || "SAFI SANA", W / 2, H / 2 + 6, W * .9); }), roughness: .5 });
    g.add(at(mesh(new T.PlaneGeometry(.56, .14), pl("#ffffff")), -C.L * 1.022, base + .22, 0, 0, -PI / 2), at(mesh(new T.PlaneGeometry(.56, .14), pl("#f3c62b")), C.L * 1.012, base + .3, 0, 0, PI / 2));
    if (o.foam) {
      const yR = yt + .06, L = []; let q = 11; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 70; i++) L.push([K[1][0] - .05 + rnd() * (K[2][0] - K[1][0] + .1), yR - .02 + rnd() * .05, (rnd() * 2 - 1) * zAt(yt) * .9, .08 + rnd() * .13]);
      for (let i = 0; i < 34; i++) L.push([K[0][0] - .1 - rnd() * .85, yb - .03 + rnd() * .03, (rnd() * 2 - 1) * C.hw * .75, .06 + rnd() * .1]);
      for (let i = 0; i < 22; i++) { const z = i % 2 ? 1 : -1; L.push([K[1][0] + rnd() * (K[2][0] - K[1][0]), yt - .02 - rnd() * .3, z * (zAt(yt) + .02), .04 + rnd() * .06]); }
      g.add(blobs(L));
    }
    return g;
  }
  const wheelItem = () => G(wheel(1.15, .72, 6));
  function sprayer(o) {
    const c = o.col || "#0b6fc2", pf = [[.001, -1.15], [.48, -1.15], [.56, -1.06], [.57, -.2], [.5, .2], [.24, .5], [.2, .62], [.2, .7]], g = G(lathe(pf, phys({ color: col(c), roughness: .18, transparent: true, opacity: .9, clearcoat: .8 })), wrapLabel(.578, .85, -.62, label(o.name || "Shine Spray", o.sub || "SPRAY · WIPE · SMILE", "#ffffff", o.band || "#f15a24", 900, 600), 3), at(ribbed(.25, .26, 30, plastic(o.band || "#f15a24")), 0, .78));
    const h = poly([[-.62, 1.3], [-.62, 1.08], [-.36, 1.02], [-.2, .9], [.2, .9], [.26, 1.02], [.56, 1.1], [.6, 1.3], [.3, 1.42], [-.4, 1.42]]); g.add(mesh(smoothN(extr(h, .34, .06)), plastic(o.band || "#f15a24")), at(cyl(.11, .11, .14, plastic("#ffffff"), 24), -.68, 1.2, 0, 0, 0, PI / 2));
    g.add(tube([[-.4, 1.05, 0], [-.5, .88, 0], [-.44, .66, 0], [-.52, .48, 0]], .055, plastic("#ffffff"))); return g;
  }
  const FOAM = [[0, .62, 0, .34], [.4, .6, .2, .28], [-.42, .6, .15, .3], [.1, .62, .5, .26], [-.15, .6, -.45, .3], [.45, .6, -.3, .24], [-.6, .6, -.25, .2], [.65, .58, .05, .18], [-.2, .84, .1, .24], [.2, .86, -.05, .22], [.3, .6, .55, .16], [-.5, .58, .48, .18], [.02, 1.02, .05, .16]];
  function bucket(o) {
    const c = o.col || "#0b6fc2", g = G(lathe([[.001, -.95], [.68, -.95], [.7, -.9], [.93, .55], [1, .58], [1, .66], [.9, .66], [.86, .5]], plastic(c, .3), true), blobs(FOAM));
    const L = mesh(new T.CylinderGeometry(.915, .78, .85, 48, 1, true, -1.2, 2.4), std({ map: canvas(1000, 420, (q, W, H) => { text(q, brand().toUpperCase(), W / 2, H * .5, W * .9, 150, "#fff"); }), transparent: true, depthWrite: false })); L.position.y = -.12; g.add(L);
    g.add(tube([[-.98, .5, 0], [-1.0, .0, .5], [-.55, -.3, .98], [.55, -.3, .98], [1.0, 0, .5], [.98, .5, 0]], .03, chrome), at(rbox(1.0, .42, .62, .12, sponge(o.sp || "#f6c62c")), .5, .86, .1, .2, .5, .35)); return g;
  }
  const sponge = c => std({ map: canvas(256, 256, (g, W) => { g.fillStyle = c; g.fillRect(0, 0, W, W); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(120,80,0,${.12 + (i % 5) * .05})`; g.beginPath(); g.ellipse((i * 73) % W, (i * 131 + i * i) % W, 2 + i % 5, 2 + i % 4, i, 0, 7); g.fill(); } }, { wrapS: 1000, wrapT: 1000 }), roughness: 1, envMapIntensity: .3 });
  function tin(o) {   // wax tin with lid leaning
    const f = canvas(700, 700, (g, W) => { g.fillStyle = o.col || "#f15a24"; g.fillRect(0, 0, W, W); g.strokeStyle = "#fff"; g.lineWidth = 14; g.beginPath(); g.arc(W / 2, W / 2, W * .43, 0, 7); g.stroke(); text(g, brand().toUpperCase(), W / 2, W * .36, W * .66, 84, "#fff"); text(g, o.name || "CARNAUBA WAX", W / 2, W * .52, W * .74, 92, "#fff"); text(g, "DEEP GLOSS · 200 G", W / 2, W * .67, W * .6, 40, "#fff"); });
    const lid = G(at(cyl(.95, .95, .2, steel, 72), 0, 0, 0, PI / 2), at(mesh(new T.CircleGeometry(.88, 64), phys({ map: f, roughness: .3, clearcoat: .8 })), 0, 0, .104));
    return G(at(cyl(.92, .92, .42, paint(o.col || "#f15a24"), 72), 0, -.75), at(mesh(new T.TorusGeometry(.9, .035, 12, 72), chrome), 0, -.53, 0, PI / 2), at(cyl(.86, .86, .05, phys({ color: col("#f7e3a2"), roughness: .3, clearcoat: .6 }), 60), 0, -.56), at(lid, 0, .28, -.52, -.2), at(rbox(.6, .2, .42, .08, cloth("#1a1b1d")), .3, -.42, .3, 0, .5, .06));
  }
  function towels(o) { const g = new T.Group(); (o.cols || ["#0b6fc2", "#f15a24", "#ffffff", "#0b6fc2"]).forEach((c, i) => { const y = -.75 + i * .46, a = (i % 2 ? .08 : -.05); g.add(at(rbox(2, .2, 1.3, .1, cloth(c)), 0, y, 0, 0, a), at(rbox(1.98, .2, 1.28, .1, cloth(c)), 0, y + .2, 0, 0, a), at(cyl(.2, .2, 1.26, cloth(c), 24), -.98, y + .1, 0, PI / 2, 0, 0)); }); return g; }
  function vacuum(o) {
    const c = o.col || "#f15a24", g = G(lathe([[.001, -.9], [.72, -.9], [.76, -.84], [.76, .2], [.001, .22]], steel, true), at(cyl(.8, .8, .12, black), 0, .26), lathe([[.78, .32], [.78, .55], [.66, .84], [.3, .95], [.001, .96]], plastic(c)), wrapLabel(.768, .5, -.32, label("Interior Vacuum", "WET + DRY", "#ffffff", c, 900, 360), 2.2));
    [[-.6, .6], [.6, .6], [-.6, -.6], [.6, -.6]].forEach(([x, z]) => g.add(at(cyl(.13, .13, .1, rubber(), 24), x, -1, z, 0, 0, PI / 2)));
    g.add(tube([[-.3, .9, 0], [-.28, 1.12, 0], [.28, 1.12, 0], [.3, .9, 0]], .05, black), tube([[.7, .0, .3], [1.15, .1, .4], [1.35, .8, .2], [1.2, 1.35, -.1], [1.0, 1.0, -.4], [1.12, .2, -.45], [1.18, -.7, -.42]], .085, rubber("#26282c")), at(rbox(.6, .14, .26, .05, black), 1.2, -.9, -.42)); return g;
  }
  function spraygun(o) {
    const c = o.col || "#f15a24", g = G(at(cyl(.2, .2, 1.2, chrome), 0, .15, 0, 0, 0, PI / 2), at(cyl(.11, .24, .3, gold), -.72, .15, 0, 0, 0, PI / 2), at(cyl(.24, .24, .14, black), .64, .15, 0, 0, 0, PI / 2));
    g.add(at(rbox(.32, 1.15, .26, .1, chrome), .42, -.45, 0, 0, 0, .22), at(cyl(.07, .07, .24, steel, 20), .6, -1.12, 0, 0, 0, .22), tube([[-.02, .1, 0], [-.06, -.2, 0], [.1, -.5, 0], [.06, -.72, 0]], .045, chrome));
    g.add(at(cyl(.08, .1, .24, steel, 24), -.18, .4), at(lathe([[.1, .5], [.5, .72], [.55, .82], [.55, 1.4]], glass("#ffffff", .35), true), -.18, 0), at(lathe([[.001, .56], [.12, .54], [.49, .74], [.52, .82], [.52, 1.15], [.001, 1.16]], gloss(c), true), -.18, 0), at(cyl(.58, .58, .12, black), -.18, 1.45)); return g;
  }
  function polisher(o) {
    const c = o.col || "#0b6fc2", g = G(at(cyl(.3, .26, 1.5, plastic(c)), .5, .35, 0, 0, 0, PI / 2 - .1), at(cyl(.23, .2, .7, black), 1.4, .44, 0, 0, 0, PI / 2 - .1), at(cyl(.32, .36, .5, steel), -.42, .16), at(cyl(.9, .9, .1, black, 60), -.42, -.18), lathe([[.001, -.5], [.8, -.5], [.95, -.42], [.95, -.26], [.88, -.22], [.001, -.22]], sponge("#f15a24")));
    g.children[4].position.x = -.42; g.add(tube([[-.62, .22, .2], [-.8, .55, .45], [-.7, .75, .0], [-.8, .55, -.45], [-.62, .22, -.2]], .07, rubber())); g.add(tube([[1.72, .47, 0], [2.0, .4, .1], [2.1, 0, .2], [1.8, -.35, .3]], .04, rubber())); return g;
  }
  function bubble() { return G(mesh(new T.SphereGeometry(1, 40, 28), phys({ color: 0xdff4ff, roughness: .02, transparent: true, opacity: .22, clearcoat: 1, envMapIntensity: 2.4, depthWrite: false })), at(mesh(new T.SphereGeometry(.14, 16, 12), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 })), -.42, .52, .66)); }

  const KIND = { polish, nails, lamp, footspa, powder, dropper, pump, dumbbell, kettlebell, plate, barbell, rack, ball, football, belts, mat, shaker, card, treadmill, gloves, car, wheel: wheelItem, sprayer, bucket, tin, towels, vacuum, spraygun, polisher, bubble };
  const TILT = { car: .2, rack: .2, footspa: .38, treadmill: .16, barbell: .1, bucket: .16, towels: .22, tin: .12, lamp: .16, powder: .1, vacuum: .1, polisher: .14 };
  function build(p) {
    const inner = KIND[p.k](p), box = new T.Box3().setFromObject(inner), s = new T.Vector3(), mid = new T.Vector3(); box.getSize(s); box.getCenter(mid);
    const h = new T.Group(); h.add(inner); inner.position.sub(mid);
    const wide = Math.hypot(s.x, s.z) * .9, k = Math.min(2.6 / s.y, (p.k === "car" ? 3.2 : 3) / wide); h.scale.setScalar(k);
    const g = new T.Group(); g.add(h); g.userData = { bottom: -s.y * k / 2, w: Math.min(s.x, s.z) * k * .5 + Math.max(s.x, s.z) * k * .5, tilt: TILT[p.k] || .05 };
    return g;
  }
  return { env, build };
})();
