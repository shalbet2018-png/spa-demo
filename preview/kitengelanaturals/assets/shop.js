/* Kitengela Naturals preview: catalogue, product art, bag and WhatsApp hand-off (demo: never contacts anyone) */
const WA = "254746327755";
const CATS = ["Haircare", "Skincare", "Wellness", "Health", "Fragrance"];
// real: price taken from their Facebook posts. Others are sample prices for the preview.
const PRODUCTS = [
  { id: "cinta-clarify", n: "Cinta Clarifying Shampoo", c: "Haircare", p: 750, real: 1, k: "bottle", col: "#2b6fd1", d: "Deep cleanse for build-up, oil and dull, heavy hair. Use when your hair needs a reset.", tags: ["build-up", "wash"] },
  { id: "cinta-cond", n: "Cinta Conditioning Shampoo", c: "Haircare", p: 850, real: 1, k: "bottle", col: "#6f9a2e", d: "Gentle wash that leaves hair softer and easier to detangle. For your regular wash day.", tags: ["dryness", "wash", "breakage"] },
  { id: "cantu-leave", n: "Cantu Shea Butter Leave-In Cream", c: "Haircare", p: 1450, k: "tub", col: "#f3c22c", d: "Rich leave-in that softens coils and helps hold moisture between washes.", tags: ["dryness", "moisture", "breakage"] },
  { id: "cantu-curl", n: "Cantu Coconut Curling Cream", c: "Haircare", p: 1500, k: "tub", col: "#ef7d1a", d: "Defines curls and twist-outs with a soft hold and no crunch.", tags: ["moisture", "definition"] },
  { id: "tricia-oil", n: "Tricia's Naturals Hair Oil", c: "Haircare", p: 950, k: "dropper", col: "#a8571a", d: "Lightweight scalp and ends oil from a Kenyan natural brand.", tags: ["growth", "seal", "scalp"] },
  { id: "jbco", n: "Jamaican Black Castor Oil", c: "Haircare", p: 900, k: "bottle", col: "#111111", d: "Thick, nourishing oil for edges, ends and sealing in moisture.", tags: ["growth", "seal", "breakage"] },
  { id: "rosemary", n: "Rosemary & Mint Scalp Oil", c: "Haircare", p: 800, k: "dropper", col: "#3c9a3c", d: "Cooling scalp oil for massage and a fresh-feeling scalp.", tags: ["growth", "scalp", "dandruff"] },
  { id: "bonnet", n: "Satin Bonnet", c: "Haircare", p: 500, k: "pouch", col: "#d6312b", d: "Protects your style and moisture while you sleep.", tags: ["breakage", "seal"] },
  { id: "coconut", glass: 1, fill: "#fbf8ef", lid: "gold", n: "Cold-Pressed Coconut Oil", c: "Skincare", p: 850, real: 1, k: "jar", col: "#ffffff", d: "Extra virgin and cold pressed. For skin, hair, baby care, DIY scrubs and cooking.", tags: ["dryness", "seal", "skin"] },
  { id: "harriet-butter", n: "Harriet's Botanicals Body Butter", c: "Skincare", p: 1200, k: "tub", col: "#a9cc6b", d: "Whipped body butter for soft, glowing skin from a Kenyan natural brand.", tags: ["skin"] },
  { id: "shea", n: "Raw Shea Butter", c: "Skincare", p: 600, k: "tub", col: "#f6e7b8", d: "Unrefined shea for dry skin, cracked heels, and sealing hair ends.", tags: ["skin", "seal", "dryness"] },
  { id: "blacksoap", n: "African Black Soap", c: "Skincare", p: 450, k: "pouch", col: "#3a2a1a", d: "Gentle plant-based cleanser for face, body and scalp.", tags: ["skin", "dandruff", "wash"] },
  { id: "rosehip", n: "Rosehip Face Oil", c: "Skincare", p: 1300, k: "dropper", col: "#d6312b", d: "A few drops at night for a smooth, even-looking glow.", tags: ["skin"] },
  { id: "aloe", n: "Pure Aloe Vera Gel", c: "Skincare", p: 650, k: "tube", col: "#8fd16a", d: "Soothing gel for skin, scalp and as a curl-defining base.", tags: ["skin", "scalp", "definition"] },
  { id: "collagen", lid: "gold", n: "Kenbroth Grass-Fed Collagen Protein", c: "Wellness", p: 3500, k: "jar", col: "#111111", d: "Grass-fed collagen protein to add to drinks, soups and smoothies.", tags: ["wellness"] },
  { id: "moringa", n: "Moringa Powder", c: "Wellness", p: 600, k: "pouch", col: "#6f9a2e", d: "Green superfood powder for smoothies, juices and porridge.", tags: ["wellness"] },
  { id: "baobab", n: "Baobab Powder", c: "Wellness", p: 700, k: "pouch", col: "#ef7d1a", d: "Tangy, vitamin-rich fruit powder from the baobab tree.", tags: ["wellness"] },
  { id: "chia", n: "Chia Seeds (500 g)", c: "Wellness", p: 650, k: "pouch", col: "#2f4a12", d: "Add to yoghurt, porridge and drinks for fibre and omega-3.", tags: ["wellness"] },
  { id: "honey", glass: 1, fill: "#e29a1a", lid: "gold", n: "Raw Honey", c: "Wellness", p: 800, k: "jar", col: "#e2a12a", d: "Pure, unprocessed honey for tea, toast and DIY masks.", tags: ["wellness", "skin"] },
  { id: "acv", glass: 1, tint: "#d9a75a", fill: "#c9842a", n: "Apple Cider Vinegar (with the mother)", c: "Health", p: 900, k: "bottle", col: "#c9842a", d: "Raw and unfiltered. Popular as a hair rinse and in salad dressings.", tags: ["health", "build-up"] },
  { id: "blackseed", glass: 1, tint: "#3a2410", fill: "#1a1208", n: "Black Seed Oil", c: "Health", p: 1100, k: "bottle", col: "#1a1a1a", d: "Cold-pressed Nigella sativa oil for your wellness routine.", tags: ["health"] },
  { id: "seamoss", glass: 1, fill: "#d9c49a", n: "Sea Moss Gel", c: "Health", p: 1500, k: "jar", col: "#c9b48a", d: "Add a spoon to smoothies and juices.", tags: ["health"] },
  { id: "perfume", size: "50 ml", n: "Weekend Barrier Perfume", c: "Fragrance", p: 2100, real: 1, k: "perfume", col: "#d6312b", d: "Smell unforgettable this holiday. Sweet, confident and long-lasting.", tags: ["fragrance"] },
  { id: "mist", n: "Body Mist", c: "Fragrance", p: 1200, k: "perfume", col: "#2b6fd1", d: "A light, fresh scent to spray on through the day.", tags: ["fragrance"] }
];
const kes = n => "KSh " + n.toLocaleString("en-KE");
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const byId = id => PRODUCTS.find(p => p.id === id);

/* product art: simple SVG packs in each product's colour, with the black name pill from their logo */
function art(p) {
  const c = p.col, light = ["#ffffff", "#f6e7b8", "#f3c22c", "#8fd16a", "#a9cc6b", "#c9b48a"].includes(c);
  const lab = `<rect x="22" y="96" width="76" height="20" rx="10" fill="#0d0d0d"/><text x="60" y="110" font-family="Montserrat,Arial" font-weight="700" font-size="8.5" letter-spacing="1.2" fill="#d7ebb0" text-anchor="middle">KN NATURALS</text>`;
  const beadRow = y => [0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${36 + i * 8}" cy="${y}" r="3" fill="${["#d6312b", "#2b6fd1", "#f3c22c", "#ef7d1a", "#fff", "#3c9a3c", "#111"][i]}"/>`).join("");
  const shine = `<path d="M34 50 Q30 100 36 150" stroke="#fff" stroke-opacity=".45" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const body = {
    bottle: `<rect x="50" y="10" width="20" height="18" rx="4" fill="#111"/><path d="M52 28h16v10c18 4 24 12 24 24v96c0 6-4 10-10 10H38c-6 0-10-4-10-10V62c0-12 6-20 24-24z" fill="${c}"/>`,
    dropper: `<ellipse cx="60" cy="22" rx="9" ry="14" fill="#111"/><rect x="50" y="34" width="20" height="14" rx="3" fill="#c9a04a"/><path d="M52 48h16v6c16 4 20 12 20 22v84c0 6-4 10-10 10H42c-6 0-10-4-10-10V76c0-10 4-18 20-22z" fill="${c}"/>`,
    jar: `<rect x="26" y="48" width="68" height="22" rx="6" fill="#111"/><rect x="22" y="68" width="76" height="102" rx="14" fill="${c}" stroke="${light ? "#d8d2bf" : "none"}"/>`,
    tub: `<rect x="18" y="66" width="84" height="20" rx="8" fill="${light ? "#111" : "#f4efe2"}"/><path d="M22 86h76l-6 80c0 4-4 6-8 6H36c-4 0-8-2-8-6z" fill="${c}" stroke="${light ? "#d8d2bf" : "none"}"/>`,
    tube: `<rect x="44" y="150" width="32" height="20" rx="4" fill="#111"/><path d="M28 14h64l-8 136H36z" fill="${c}"/><rect x="28" y="10" width="64" height="8" rx="2" fill="#e3efc6"/>`,
    pouch: `<path d="M26 30h68l6 134c0 4-3 6-6 6H26c-3 0-6-2-6-6z" fill="${c}"/><rect x="26" y="30" width="68" height="10" fill="#0d0d0d" opacity=".25"/><circle cx="60" cy="54" r="5" fill="#f2f8e4" opacity=".7"/>`,
    perfume: `<rect x="48" y="18" width="24" height="22" rx="4" fill="#c9a04a"/><rect x="54" y="40" width="12" height="10" fill="#c9a04a"/><rect x="24" y="50" width="72" height="116" rx="22" fill="${c}" opacity=".88"/>`
  }[p.k];
  return `<svg viewBox="0 0 120 180" aria-hidden="true">${body}${p.k === "tube" ? "" : shine}${lab}${beadRow(128)}</svg>`;
}

/* bag (kept in this browser so it carries between pages) */
let bag = {};
try { bag = JSON.parse(localStorage.getItem("kn-bag") || "{}") || {}; } catch (e) { bag = {}; }
const save = () => { try { localStorage.setItem("kn-bag", JSON.stringify(bag)); } catch (e) {} };
const count = () => Object.values(bag).reduce((a, b) => a + b, 0);
const total = () => Object.entries(bag).reduce((a, [id, q]) => a + (byId(id) ? byId(id).p * q : 0), 0);
function add(id, q = 1) { if (!byId(id)) return; bag[id] = (bag[id] || 0) + q; if (bag[id] <= 0) delete bag[id]; save(); paint(); }

function shell() {
  document.body.insertAdjacentHTML("beforeend", `
<div id="bagShade" hidden></div>
<aside id="bag" aria-label="Your bag" aria-hidden="true">
  <div class="bh"><h3>Your bag</h3><button class="x" id="bagClose" aria-label="Close bag">×</button></div>
  <div id="bagList"></div>
  <div class="bf">
    <div class="row"><span>Total</span><b id="bagTotal">KSh 0</b></div>
    <div class="seg" id="mode" role="group" aria-label="How to get it"><button aria-pressed="true" data-m="Pick up at the shop">Pick up</button><button aria-pressed="false" data-m="Delivery">Delivery</button></div>
    <input id="addr" placeholder="Delivery area, e.g. Kitengela Milimani" style="display:none" aria-label="Delivery area">
    <input id="cName" placeholder="Your name" aria-label="Your name">
    <button class="btn b-wa" id="send" style="width:100%">Send order on WhatsApp</button>
    <p class="fine">Delivery available at a fee. We confirm stock and the delivery cost on WhatsApp.</p>
  </div>
</aside>
<div id="demoModal"><div class="box" role="dialog" aria-modal="true" aria-labelledby="dmT">
  <h3 id="dmT">On your real site, this opens WhatsApp</h3>
  <p id="dmP">The customer's message arrives in your WhatsApp (0746 327755), ready to reply:</p>
  <pre id="dmMsg"></pre>
  <button class="btn b-ink" id="dmClose">Got it</button>
</div></div>
<div id="toast" role="status"></div>
<a class="wafab" href="https://wa.me/${WA}?text=${encodeURIComponent("Hello Kitengela Naturals! I have a question.")}" aria-label="Chat on WhatsApp"><svg width="30" height="30" viewBox="0 0 32 32" fill="#fff"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.8.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3z"/></svg></a>`);
  $("#bagClose").onclick = () => openBag(false);
  $("#bagShade").onclick = () => openBag(false);
  $("#mode").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("#mode button").forEach(x => x.setAttribute("aria-pressed", x === b)); $("#addr").style.display = b.dataset.m === "Delivery" ? "" : "none"; });
  $("#bagList").addEventListener("click", e => { const b = e.target.closest("button[data-q]"); if (b) add(b.dataset.id, +b.dataset.q); });
  $("#send").onclick = () => {
    if (!count()) return toast("Your bag is empty");
    const name = $("#cName").value.trim(); if (!name) { $("#cName").focus(); $("#cName").style.borderColor = "#d6312b"; return; }
    const mode = $("#mode [aria-pressed=true]").dataset.m;
    if (mode === "Delivery" && !$("#addr").value.trim()) { $("#addr").focus(); $("#addr").style.borderColor = "#d6312b"; return; }
    const lines = ["Hello Kitengela Naturals! I'd like to order:", ""];
    Object.entries(bag).forEach(([id, q]) => { const p = byId(id); if (p) lines.push(`• ${q} × ${p.n} – ${kes(p.p * q)}`); });
    lines.push("", `Total: ${kes(total())}`, mode === "Delivery" ? `Delivery to: ${$("#addr").value.trim()}` : "Pick up at the shop (opposite Quickmart, Kitengela CBD)", "", `Name: ${name}`);
    showDemo(lines.join("\n"));
  };
  $("#dmClose").onclick = closeDemo; $("#demoModal").addEventListener("click", e => { if (e.target.id === "demoModal") closeDemo(); });
  addEventListener("keydown", e => { if (e.key === "Escape") { closeDemo(); openBag(false); } });
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="https://wa.me"],a[href^="tel:"]'); if (!a) return;
    e.preventDefault(); if (a.href.startsWith("tel:")) return showDemo("", true);
    let t = ""; try { t = new URL(a.href).searchParams.get("text") || ""; } catch (_) {} showDemo(t);
  }, true);
  $$("[data-bag]").forEach(b => b.onclick = () => openBag(true));
}
function openBag(on) { $("#bag").classList.toggle("on", on); $("#bag").setAttribute("aria-hidden", !on); $("#bagShade").hidden = !on; if (on) $("#bagClose").focus(); }
function paint() {
  $$("[data-count]").forEach(el => { el.textContent = count(); el.style.display = count() ? "" : "none"; });
  const list = $("#bagList"); if (!list) return;
  const rows = Object.entries(bag).filter(([id]) => byId(id));
  list.innerHTML = rows.length ? rows.map(([id, q]) => { const p = byId(id); return `<div class="li"><div class="mini">${art(p)}</div><div><b>${esc(p.n)}</b><small>${kes(p.p)}</small><div class="qty"><button data-id="${id}" data-q="-1" aria-label="One less">−</button><span>${q}</span><button data-id="${id}" data-q="1" aria-label="One more">+</button></div></div><b>${kes(p.p * q)}</b></div>`; }).join("")
    : `<p class="empty">Your bag is empty. Add something from the menu.</p>`;
  $("#bagTotal").textContent = kes(total());
}
let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 1700); }
function showDemo(text, call) { $("#dmT").textContent = call ? "On your real site, this calls you" : "On your real site, this opens WhatsApp"; $("#dmP").style.display = call ? "none" : ""; $("#dmMsg").style.display = call ? "none" : ""; $("#dmMsg").textContent = text || ""; $("#demoModal").style.display = "grid"; $("#dmClose").focus(); }
function closeDemo() { $("#demoModal").style.display = "none"; }
function reveal() {
  document.documentElement.classList.add("js");
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.remove("pre"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -40px" });
  $$(".reveal").forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pre"); io.observe(el); } });
}
