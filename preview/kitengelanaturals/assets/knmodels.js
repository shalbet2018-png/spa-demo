/* Kitengela Naturals: realistic 3D product packs (three.js r128).
   KNM.env(renderer) -> studio reflection map
   KNM.build(product, {logo}) -> THREE.Group, centred, about 2.4 units tall */
window.KNM = (function () {
  const T = THREE;
  const V = (x, y) => new T.Vector2(x, y);
  const smooth = (pts, n) => new T.SplineCurve(pts.map(p => V(p[0], p[1]))).getPoints(n || 90);

  /* studio environment: soft boxes around the product for real-looking reflections */
  function env(R) {
    const pm = new T.PMREMGenerator(R), s = new T.Scene();
    s.add(new T.Mesh(new T.BoxGeometry(30, 30, 30), new T.MeshBasicMaterial({ color: 0x5c6650, side: T.BackSide })));
    [[0, 10, 0, 10, 0.2, 10, 3], [-11, 3, 2, 0.2, 9, 4, 2.2], [11, 2, 4, 0.2, 8, 2, 2], [0, 1, -11, 10, 6, 0.2, 1], [0, -10, 0, 30, 0.2, 30, 0.25]].forEach(([x, y, z, a, b, c, k]) => {
      const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(1, 1, 0.97).multiplyScalar(k) }));
      m.position.set(x, y, z); s.add(m);
    });
    const tex = pm.fromScene(s, 0.035).texture; pm.dispose(); return tex;
  }

  /* materials */
  const col = c => new T.Color(c).convertSRGBToLinear();
  const plastic = (c, rough) => new T.MeshPhysicalMaterial({ color: col(c), roughness: rough == null ? 0.38 : rough, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.15, envMapIntensity: 0.7 });
  const glass = c => new T.MeshPhysicalMaterial({ color: col(c), roughness: 0.04, metalness: 0, transparent: true, opacity: 0.42, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.8, depthWrite: false });
  const liquid = c => new T.MeshPhysicalMaterial({ color: col(c), roughness: 0.15, metalness: 0, transparent: true, opacity: 0.92, clearcoat: 0.6 });
  const gold = new T.MeshStandardMaterial({ color: 0xd4ad55, metalness: 1, roughness: 0.22 });
  const blackCap = new T.MeshPhysicalMaterial({ color: 0x0a0a0a, roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.5 });
  const paper = tex => new T.MeshStandardMaterial({ map: tex, roughness: 0.6, envMapIntensity: 0.45 });
  const isDark = c => { const k = col(c); return k.r * 0.3 + k.g * 0.59 + k.b * 0.11 < 0.35; };

  /* printed labels */
  const BRANDS = ["Cinta", "Cantu", "Tricia's Naturals", "Harriet's Botanicals", "Kenbroth"];
  const SIZE = { bottle: "400 ml", dropper: "50 ml", jar: "500 ml", tub: "340 g", tube: "150 ml", pouch: "250 g", perfume: "50 ml" };
  const BEADS = ["#d6312b", "#2b6fd1", "#f3c22c", "#ef7d1a", "#ffffff", "#3c9a3c", "#111111"];
  function wrap(g, text, max) {
    const words = text.split(" "), lines = []; let line = "";
    for (const w of words) { const t = line ? line + " " + w : w; if (g.measureText(t).width > max && line) { lines.push(line); line = w; } else line = t; }
    lines.push(line); return lines;
  }
  function frontLabel(p, w, h) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d");
    const dark = isDark(p.col), band = p.col === "#ffffff" ? "#6f9a2e" : p.col;
    const bg = dark ? "#151515" : "#fbf8ef", ink = dark ? "#f2e7c4" : "#151515";
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    // colour band + bead stripe
    g.fillStyle = band; g.fillRect(0, 0, w, h * 0.24);
    for (let i = 0; i < w / 18; i++) { g.fillStyle = BEADS[i % 7]; g.beginPath(); g.arc(9 + i * 18, h * 0.27, 6, 0, 7); g.fill(); }
    let brand = BRANDS.find(b => p.n.startsWith(b)), name = p.n;
    if (brand) name = p.n.slice(brand.length).trim(); else brand = "Kitengela Naturals";
    g.textAlign = "center"; g.fillStyle = isDark(band) || band === "#d6312b" || band === "#2b6fd1" || band === "#6f9a2e" ? "#ffffff" : "#151515";
    let bf = Math.round(h * 0.1); g.font = `800 ${bf}px Montserrat, Arial, sans-serif`;
    while (g.measureText(brand.toUpperCase()).width > w * 0.86 && bf > 10) { bf -= 2; g.font = `800 ${bf}px Montserrat, Arial, sans-serif`; }
    g.fillText(brand.toUpperCase(), w / 2, h * 0.12 + bf * 0.35);
    let nf = Math.round(Math.min(h * 0.115, w * 0.11)); g.fillStyle = ink; g.font = `800 ${nf}px Montserrat, Arial, sans-serif`;
    let lines = wrap(g, name, w * 0.82);
    while ((lines.length > 3 || lines.some(l => g.measureText(l).width > w * 0.88)) && nf > 12) { nf -= 3; g.font = `800 ${nf}px Montserrat, Arial, sans-serif`; lines = wrap(g, name, w * 0.82); }
    const lh = nf * 1.12, y0 = h * 0.47 - ((lines.length - 1) * lh) / 2;
    lines.forEach((l, i) => g.fillText(l, w / 2, y0 + i * lh));
    g.font = `600 ${Math.round(h * 0.052)}px DM Sans, Arial, sans-serif`; g.globalAlpha = 0.75;
    g.fillText({ Haircare: "NOURISH · DEFINE · PROTECT", Skincare: "PURE · NATURAL · GENTLE", Wellness: "NATURAL GOODNESS", Health: "COLD PRESSED · PURE", Fragrance: "EAU DE PARFUM" }[p.c] || "NATURAL", w / 2, h * 0.75);
    g.globalAlpha = 1;
    // KN emblem + size
    g.fillStyle = dark ? "#f2e7c4" : "#151515"; g.beginPath(); g.arc(w * 0.16, h * 0.87, h * 0.07, 0, 7); g.fill();
    g.fillStyle = dark ? "#151515" : "#d7ebb0"; g.font = `800 ${Math.round(h * 0.06)}px Montserrat, Arial`; g.fillText("KN", w * 0.16, h * 0.89);
    g.fillStyle = ink; g.font = `700 ${Math.round(h * 0.06)}px DM Sans, Arial`; g.textAlign = "right"; g.fillText(p.size || SIZE[p.k], w * 0.9, h * 0.9);
    g.fillStyle = band; g.fillRect(0, h * 0.965, w, h * 0.035);
    const t = new T.CanvasTexture(c); t.anisotropy = 8; t.encoding = T.sRGBEncoding; return t;
  }
  let backTex = null;
  function backLabel() {
    if (backTex) return backTex;
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const g = c.getContext("2d");
    g.fillStyle = "#fbf8ef"; g.fillRect(0, 0, 512, 512);
    g.fillStyle = "#151515"; g.font = "800 34px Montserrat, Arial"; g.fillText("DIRECTIONS", 40, 70);
    g.fillStyle = "#555";
    for (let i = 0; i < 6; i++) g.fillRect(40, 100 + i * 26, 430 - (i % 3) * 60, 10);
    g.fillStyle = "#151515"; g.font = "800 34px Montserrat, Arial"; g.fillText("INGREDIENTS", 40, 300);
    g.fillStyle = "#555";
    for (let i = 0; i < 3; i++) g.fillRect(40, 328 + i * 26, 430 - i * 90, 10);
    for (let i = 0; i < 40; i++) { g.fillStyle = "#111"; g.fillRect(300 + i * 4.5, 420, (i * 7) % 3 + 1, 60); }
    g.font = "600 22px DM Sans, Arial"; g.fillText("Kitengela Naturals · Kenya", 40, 470);
    backTex = new T.CanvasTexture(c); backTex.encoding = T.sRGBEncoding; return backTex;
  }
  // a label that wraps part of a cylinder (front: centred on +z)
  function wrapLabel(r, h, y, tex, arc, back) {
    const a = arc || 3.4;
    const m = new T.Mesh(new T.CylinderGeometry(r, r, h, 64, 1, true, (back ? Math.PI : 0) - a / 2, a), paper(tex));
    m.position.y = y; return m;
  }
  function ribbed(r, h, n) {   // knurled lid
    const geo = new T.CylinderGeometry(r, r, h, n * 2, 1, false);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i), d = Math.hypot(x, z);
      if (d > r * 0.99) { const a = Math.atan2(z, x); const k = 1 + 0.025 * Math.sign(Math.sin(a * n)); pos.setX(i, x * k); pos.setZ(i, z * k); }
    }
    geo.computeVertexNormals(); return geo;
  }
  const lathe = (pts, mat, n) => new T.Mesh(new T.LatheGeometry(smooth(pts, n), 72), mat);

  /* pack builders */
  function bottle(p, o) {
    const g = new T.Group(), isGlass = p.glass;
    const prof = [[0.001, -1.3], [0.48, -1.3], [0.6, -1.22], [0.63, -1.0], [0.63, 0.7], [0.58, 0.95], [0.42, 1.13], [0.31, 1.22], [0.3, 1.36]];
    g.add(lathe(prof, isGlass ? glass(p.tint || "#7a3d10") : plastic(p.col), 90));
    if (isGlass) g.add(lathe(prof.map(([x, y]) => [x * 0.93, Math.min(y, 0.9)]).filter(q => q[1] <= 0.9).concat([[0.001, 0.9]]), liquid(p.fill || "#d79a2b"), 60));
    g.add(wrapLabel(0.638, 1.45, -0.2, o.logo || frontLabel(p, 1024, 680), 3.3));
    g.add(wrapLabel(0.638, 1.2, -0.25, backLabel(), 2.2, true));
    // flip-top cap
    const capM = isGlass ? blackCap : plastic(isDark(p.col) ? "#f4efe2" : "#151515", 0.4);
    const cap = new T.Mesh(new T.CylinderGeometry(0.36, 0.38, 0.42, 48), capM); cap.position.y = 1.55; g.add(cap);
    const top = new T.Mesh(new T.SphereGeometry(0.36, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), capM); top.scale.y = 0.25; top.position.y = 1.76; g.add(top);
    const seam = new T.Mesh(new T.TorusGeometry(0.37, 0.012, 8, 64), blackCap); seam.rotation.x = Math.PI / 2; seam.position.y = 1.66; g.add(seam);
    return g;
  }
  function dropper(p) {
    const g = new T.Group();
    const prof = [[0.001, -1.0], [0.42, -1.0], [0.5, -0.93], [0.52, -0.75], [0.52, 0.35], [0.45, 0.55], [0.26, 0.7], [0.2, 0.78], [0.2, 0.9]];
    g.add(lathe(prof, glass(p.tint || "#8a4512")));
    g.add(lathe(prof.filter(q => q[1] <= 0.45).map(([x, y]) => [x * 0.92, y]).concat([[0.001, 0.45]]), liquid(p.fill || "#b8641c"), 50));
    g.add(wrapLabel(0.527, 0.95, -0.25, frontLabel(p, 900, 640), 3.0));
    g.add(wrapLabel(0.527, 0.8, -0.25, backLabel(), 2.0, true));
    const collar = new T.Mesh(ribbed(0.25, 0.42, 36), gold); collar.position.y = 1.08; g.add(collar);
    const bulb = lathe([[0.001, 1.28], [0.16, 1.3], [0.19, 1.45], [0.18, 1.7], [0.1, 1.86], [0.001, 1.9]], blackCap, 40); g.add(bulb);
    return g;
  }
  function jar(p) {
    const g = new T.Group(), see = p.glass;
    const prof = [[0.001, -0.75], [0.7, -0.75], [0.8, -0.67], [0.82, -0.5], [0.82, 0.42], [0.76, 0.55], [0.7, 0.6], [0.7, 0.72]];
    g.add(lathe(prof, see ? glass("#ffffff") : plastic(p.col, 0.28)));
    if (see) g.add(lathe(prof.filter(q => q[1] <= 0.4).map(([x, y]) => [x * 0.94, y]).concat([[0.001, 0.4]]), liquid(p.fill || "#fbf8ef"), 50));
    g.add(wrapLabel(0.826, 0.92, -0.08, frontLabel(p, 1200, 560), 3.2));
    g.add(wrapLabel(0.826, 0.8, -0.08, backLabel(), 2.0, true));
    const lidM = p.lid === "gold" ? gold : blackCap;
    const lid = new T.Mesh(ribbed(0.76, 0.36, 60), lidM); lid.position.y = 0.88; g.add(lid);
    return g;
  }
  function tub(p) {
    const g = new T.Group();
    const prof = [[0.001, -0.5], [0.72, -0.5], [0.78, -0.44], [0.86, 0.3], [0.86, 0.38]];
    g.add(lathe(prof, plastic(isDark(p.col) ? "#1a1a1a" : "#f7f3e8", 0.3)));
    g.add(wrapLabel(0.835, 0.62, -0.08, frontLabel(p, 1300, 420), 3.4));
    const lid = lathe([[0.001, 0.38], [0.9, 0.38], [0.94, 0.45], [0.94, 0.62], [0.88, 0.68], [0.001, 0.7]], plastic(p.col, 0.25), 40); g.add(lid);
    const disc = new T.Mesh(new T.CircleGeometry(0.62, 64), paper(frontLabel(p, 512, 512))); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.705; g.add(disc);
    return g;
  }
  function tube(p) {
    const g = new T.Group();
    const geo = new T.CylinderGeometry(0.5, 0.5, 2.3, 64, 50, true, Math.PI, Math.PI * 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i), t = (y + 1.15) / 2.3, f = Math.min(1, Math.max(0, (t - 0.25) / 0.75)), s = f * f * (3 - 2 * f);
      pos.setX(i, pos.getX(i) * (1 + 0.32 * s)); pos.setZ(i, pos.getZ(i) * (1 - 0.94 * s));
    }
    geo.computeVertexNormals();
    // printed tube: colour with the front label in the middle of the texture
    const c = document.createElement("canvas"); c.width = 1024; c.height = 1024;
    const gg = c.getContext("2d"); gg.fillStyle = p.col; gg.fillRect(0, 0, 1024, 1024);
    const lab = frontLabel(p, 460, 700).image; gg.drawImage(lab, 282, 210, 460, 700);
    gg.drawImage(backLabel().image, 0, 330, 210, 210); gg.drawImage(backLabel().image, 814, 330, 210, 210);
    const tex = new T.CanvasTexture(c); tex.encoding = T.sRGBEncoding; tex.anisotropy = 8;
    const m = new T.MeshPhysicalMaterial({ map: tex, roughness: 0.35, clearcoat: 0.6, side: T.DoubleSide });
    g.add(new T.Mesh(geo, m));                 // flat crimp at the top, round at the bottom
    const crimp = new T.Mesh(new T.BoxGeometry(1.36, 0.14, 0.05), plastic(p.col, 0.4)); crimp.position.y = 1.2; g.add(crimp);
    const cap = new T.Mesh(new T.CylinderGeometry(0.4, 0.36, 0.5, 48), blackCap); cap.position.y = -1.4; g.add(cap);
    return g;
  }
  function pouch(p) {
    const g = new T.Group();
    const geo = new T.BoxGeometry(1.5, 2.1, 0.6, 24, 40, 6);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const t = (y + 1.05) / 2.1, th = 0.04 + 0.5 * Math.pow(1 - t, 0.55) * (1 - Math.pow(Math.abs(x) / 0.75, 6) * 0.7);
      pos.setZ(i, (z / 0.3) * th * 0.5 + 0.0); pos.setX(i, x * (1 - 0.04 * (1 - t)));
    }
    geo.computeVertexNormals();
    const front = new T.MeshStandardMaterial({ map: frontLabel(p, 700, 980), roughness: 0.42, metalness: 0.05 });
    const back = new T.MeshStandardMaterial({ map: backLabel(), roughness: 0.42 });
    const side = new T.MeshStandardMaterial({ color: col(p.col), roughness: 0.45 });
    g.add(new T.Mesh(geo, [side, side, side, side, front, back]));
    const seal = new T.Mesh(new T.BoxGeometry(1.5, 0.16, 0.06), side); seal.position.y = 1.0; g.add(seal);
    const zip = new T.Mesh(new T.BoxGeometry(1.44, 0.035, 0.11), blackCap); zip.position.y = 0.78; g.add(zip);
    return g;
  }
  function perfume(p) {
    const g = new T.Group();
    const s = new T.Shape(), w = 0.62, h = 0.78, r = 0.22;
    s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h);
    s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
    const ex = d => { const geo = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.08, bevelSegments: 6, curveSegments: 20 }); geo.center(); return geo; };
    g.add(new T.Mesh(ex(0.5), glass(p.col)));
    const juice = new T.Mesh(ex(0.36), liquid(p.col)); juice.scale.set(0.86, 0.8, 0.8); juice.position.y = -0.1; g.add(juice);
    const plaque = new T.Mesh(new T.PlaneGeometry(0.9, 0.62), paper(frontLabel(p, 600, 420))); plaque.position.set(0, -0.05, 0.36); g.add(plaque);
    const neck = new T.Mesh(new T.CylinderGeometry(0.16, 0.18, 0.2, 32), gold); neck.position.y = 0.95; g.add(neck);
    const cap = new T.Mesh(new T.BoxGeometry(0.62, 0.62, 0.5, 2, 2, 2), gold); cap.position.y = 1.36; g.add(cap);
    return g;
  }
  const BUILD = { bottle, dropper, jar, tub, tube, pouch, perfume };

  function build(p, o) {
    const inner = (BUILD[p.k] || bottle)(p, o || {});
    const box = new T.Box3().setFromObject(inner), size = new T.Vector3(), mid = new T.Vector3();
    box.getSize(size); box.getCenter(mid);
    inner.position.sub(mid);
    const g = new T.Group(); g.add(inner);
    g.scale.setScalar(Math.min(2.65 / size.y, 2.25 / size.x));
    g.userData.halfH = 1.2;
    return g;
  }
  return { env, build };
})();
