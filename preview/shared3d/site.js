/* Shared behaviour: menu, builder, booking drawer and WhatsApp hand-off (preview: it never contacts anyone). */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const kes = n => n ? "KSh " + n.toLocaleString("en-KE") : "Free";
const byId = id => BIZ.items.find(p => p.id === id), KEY = "bk-" + BIZ.slug;
let variant = 0, bag = [], live = {};
try { variant = Math.min(+localStorage.getItem(KEY + "-v") || 0, (BIZ.variants ? BIZ.variants.opts.length : 1) - 1); bag = JSON.parse(localStorage.getItem(KEY) || "[]").filter(b => b && b.n && b.q > 0); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); localStorage.setItem(KEY + "-v", variant); } catch (e) {} };
const price = (p, v = variant) => BIZ.variants && !p.fixed ? Math.round(p.p * BIZ.variants.opts[v].x / 50) * 50 : p.p;
window.modelOf = id => { if (live[id]) return live[id]; const p = byId(id); if (!p) return null; return p.m.k === "car" && BIZ.variants && !p.m.type ? { ...p.m, type: BIZ.variants.opts[variant].type } : p.m; };
const total = () => bag.reduce((a, b) => a + b.p * b.q, 0), count = () => bag.reduce((a, b) => a + b.q, 0);
function addLine(n, p, one, sub) { const f = bag.find(b => b.n === n && b.sub === sub); if (f) { if (one) return toast("Already on your list"); f.q++; } else bag.push({ n, p, q: 1, one: !!one, sub }); save(); paint(); toast(BIZ.words.added); }
function add(id) { const p = byId(id); addLine(p.n, price(p), p.one, BIZ.variants && !p.fixed ? BIZ.variants.opts[variant].n : p.per || ""); }
const card = p => `<article class="card item reveal"><div class="stage"><div class="p3d" data-id="${p.id}"></div><div class="fall" aria-hidden="true">${esc(p.n[0])}</div></div>${p.t ? `<span class="dur">${esc(p.t)}</span>` : ""}<h3>${esc(p.n)}</h3><p>${esc(p.d)}</p><div class="buy"><b>${kes(price(p))}<small>${esc(p.per || (BIZ.variants && !p.fixed ? BIZ.variants.opts[variant].n : "example price"))}</small></b><button class="btn b-acc" data-add="${p.id}" aria-label="${esc(p.btn || BIZ.words.add)}: ${esc(p.n)}">${esc(p.btn || BIZ.words.add)}</button></div></article>`;

function shell() {
  const W = BIZ.words, f = BIZ.form;
  document.body.insertAdjacentHTML("beforeend", `<div id="shade" hidden></div>
<aside id="bag" aria-label="${W.bag}" aria-hidden="true"><div class="bh"><h3>${W.bag}</h3><button class="x" id="bagX" aria-label="Close">×</button></div><div id="bagList"></div>
<div class="bf"><div class="row"><span>${W.total}</span><b id="bagT"></b></div>
<div class="pair"><label>${f.date}<input type="date" id="fDate"></label><label>${f.time}<select id="fTime">${f.times.map(t => `<option>${t}</option>`).join("")}</select></label></div>
${f.extra ? `<label>${f.extra.l}<input id="fX" placeholder="${f.extra.ph}"></label>` : ""}
<label>Your name<input id="fName" autocomplete="given-name"></label><p class="err" id="fErr" role="alert" hidden></p>
<button class="btn b-wa" id="send">${W.send}</button><p class="fine">${f.fine}</p></div></aside>
<div id="modal"><div class="box" role="dialog" aria-modal="true" aria-labelledby="mT"><h3 id="mT"></h3><p id="mP">The customer's message arrives in your WhatsApp (${BIZ.phone}), ready to reply:</p><pre id="mM"></pre><button class="btn b-acc" id="mX">Got it</button></div></div>
<div id="toast" role="status"></div>
<a class="wafab" href="https://wa.me/${BIZ.wa}?text=${encodeURIComponent(`Hello ${BIZ.name}! I have a question.`)}" aria-label="Chat on WhatsApp"><svg width="30" height="30" viewBox="0 0 32 32" fill="#fff" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.8.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3z"/></svg></a>
<div class="bar" id="bar"><button class="btn b-acc" data-bag><span id="barN"></span><span id="barT"></span></button></div>`);
  const d = new Date(), iso = x => new Date(x - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); $("#fDate").min = iso(d); d.setDate(d.getDate() + 1); while (BIZ.closed.includes(d.getDay())) d.setDate(d.getDate() + 1); $("#fDate").value = iso(d);
  $("#bagX").onclick = $("#shade").onclick = () => openBag(false);
  $("#bagList").addEventListener("click", e => { const b = e.target.closest("button[data-i]"); if (!b) return; const l = bag[+b.dataset.i]; l.q += +b.dataset.q; if (l.q < 1) bag.splice(+b.dataset.i, 1); save(); paint(); });
  $("#send").onclick = send; $("#mX").onclick = shut; $("#modal").addEventListener("click", e => { if (e.target.id === "modal") shut(); });
  addEventListener("keydown", e => { if (e.key === "Escape") { shut(); openBag(false); } });
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]"); if (a) return add(a.dataset.add);
    if (e.target.closest("[data-bag]")) return openBag(true);
    const l = e.target.closest('a[href^="https://wa.me"],a[href^="tel:"]'); if (!l) return; e.preventDefault();
    if (l.href.startsWith("tel:")) return demo("", 1); demo(new URL(l.href).searchParams.get("text") || "");
  });
  paint();
}
function send() {
  const err = (m, el) => { const p = $("#fErr"); p.textContent = m; p.hidden = !m; $$("#bag .bad").forEach(x => x.classList.remove("bad")); if (el) { el.classList.add("bad"); el.focus(); } };
  if (!bag.length) return err(BIZ.words.none);
  const dt = $("#fDate"), nm = $("#fName"), day = new Date(dt.value + "T12:00");
  if (!dt.value || dt.value < dt.min) return err("Please choose a date from today onwards.", dt);
  if (BIZ.closed.includes(day.getDay())) return err("We're closed on Sundays. Please pick another day.", dt);
  if (!nm.value.trim()) return err("Please add your name.", nm);
  err("");
  const x = $("#fX") && $("#fX").value.trim();
  demo([`Hello ${BIZ.name}! ${BIZ.words.msg}`, "", ...bag.map(b => `• ${b.q > 1 ? b.q + " × " : ""}${b.n}${b.sub ? ` (${b.sub})` : ""} – ${kes(b.p * b.q)}`), "", `${BIZ.words.total}: ${kes(total())}`, `${BIZ.form.date}: ${day.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}, ${$("#fTime").value}`, ...(x ? [`${BIZ.form.extra.l}: ${x}`] : []), `Name: ${nm.value.trim()}`].join("\n"));
}
function openBag(on) { const b = $("#bag"); b.classList.toggle("on", on); b.setAttribute("aria-hidden", !on); $("#shade").hidden = !on; if (on) $("#bagX").focus(); }
function paint() {
  $$("[data-count]").forEach(e => { e.textContent = count(); e.style.display = count() ? "" : "none"; });
  $("#bagList").innerHTML = bag.length ? bag.map((b, i) => `<div class="li"><div><b>${esc(b.n)}</b><small>${b.sub ? esc(b.sub) + " · " : ""}${kes(b.p)}${b.q > 1 ? " × " + b.q : ""}</small></div><button data-i="${i}" data-q="-1" aria-label="Remove one ${esc(b.n)}">−</button>${b.one ? "<span></span>" : `<button data-i="${i}" data-q="1" aria-label="Add one ${esc(b.n)}">+</button>`}</div>`).join("") : `<p class="empty">${BIZ.words.empty}</p>`;
  $("#bagT").textContent = kes(total()); $("#bar").classList.toggle("on", !!bag.length); $("#barN").textContent = `${BIZ.words.bag} · ${count()}`; $("#barT").textContent = kes(total());
}
let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 1700); }
function demo(text, call) { $("#toast").classList.remove("on"); $("#mT").textContent = call ? "On your real site, this button calls you" : "On your real site, this opens WhatsApp"; $("#mP").hidden = $("#mM").hidden = !!call; $("#mM").textContent = text; $("#modal").style.display = "grid"; $("#mX").focus(); }
function shut() { $("#modal").style.display = "none"; }
/* scroll progress line, and light that follows the pointer on cards */
addEventListener("scroll", () => { const d = document.documentElement, t = $(".top"); if (t) t.style.setProperty("--read", Math.min(1, scrollY / Math.max(1, d.scrollHeight - innerHeight))); }, { passive: true });
addEventListener("pointermove", e => { const c = e.target.closest && e.target.closest(".card"); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }, { passive: true });
function reveal() { if (!("IntersectionObserver" in window)) return; const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.remove("pre"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -30px" }); $$(".reveal:not(.seen)").forEach(el => { el.classList.add("seen"); if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pre"); io.observe(el); } }); }

function menu() {
  let cat = "All", q = ""; const slug = c => c.toLowerCase().replace(/[^a-z]+/g, "-"), cats = [...new Set(BIZ.items.map(p => p.c))];
  const hash = () => { cat = cats.find(c => slug(c) === location.hash.slice(1)) || "All"; };
  const chips = () => { $("#chips").innerHTML = ["All", ...cats].map(c => `<button aria-pressed="${c === cat}" data-c="${esc(c)}">${esc(c)}</button>`).join(""); };
  const list = () => { const w = q.toLowerCase().split(/\s+/).filter(Boolean), hit = p => (cat === "All" || p.c === cat) && w.every(x => (p.n + " " + p.d + " " + p.c + " " + (p.tags || "")).toLowerCase().includes(x)); $("#list").innerHTML = cats.map(c => { const ps = BIZ.items.filter(p => p.c === c && hit(p)); return ps.length ? `<div class="cat-h"><h2>${esc(c)}</h2><small>${ps.length} option${ps.length > 1 ? "s" : ""}</small></div><div class="grid menu">${ps.map(card).join("")}</div>` : ""; }).join("") || `<p class="none">Nothing matches "${esc(q)}". Ask us on WhatsApp.</p>`; reveal(); };
  if (BIZ.variants) { $("#vars").innerHTML = BIZ.variants.opts.map((o, i) => `<button aria-pressed="${i === variant}" data-v="${i}">${o.n}</button>`).join(""); $("#vars").onclick = e => { const b = e.target.closest("button"); if (!b) return; variant = +b.dataset.v; save(); BIZ.items.filter(p => p.m.k === "car").forEach(p => window.V3 && V3.refresh(p.id)); $$("#vars button").forEach(x => x.setAttribute("aria-pressed", x === b)); list(); }; }
  $("#chips").onclick = e => { const b = e.target.closest("button"); if (!b) return; cat = b.dataset.c; history.replaceState(null, "", cat === "All" ? location.pathname : "#" + slug(cat)); chips(); list(); };
  $("#q").oninput = e => { q = e.target.value; list(); }; addEventListener("hashchange", () => { hash(); chips(); list(); }); hash(); chips(); list();
}
function builder() {
  const B = BIZ.build, st = B.qs.map(q => q.def || 0), box = $("#qs");
  box.innerHTML = B.qs.map((q, i) => `<div class="q" id="q${i}">${q.q}</div><div class="chips" role="group" aria-labelledby="q${i}" data-q="${i}">${q.o.map((o, j) => q.sw ? `<button class="sw" style="--c:${o.c}" aria-label="${o.n}" title="${o.n}" aria-pressed="${st[i] === j}" data-j="${j}"></button>` : `<button aria-pressed="${st[i] === j}" data-j="${j}">${o.n}</button>`).join("")}</div>`).join("");
  const draw = () => {
    const r = B.make(st.map((j, i) => B.qs[i].o[j])); live.live = r.m; window.V3 && V3.refresh("live");
    $("#planT").textContent = r.title; $("#planL").innerHTML = r.lines.map(l => `<li><span>${esc(l[0])}</span><b>${typeof l[1] === "number" ? kes(l[1]) : esc(l[1])}</b></li>`).join("");
    $("#planS").innerHTML = `<span>${r.totalLabel || "Total"}</span><span>${kes(r.total)}</span>`; $("#planN").textContent = r.note || ""; $("#planA").onclick = () => addLine(r.item, r.total, r.one, r.sub || "");
  };
  box.onclick = e => { const b = e.target.closest("button"); if (!b) return; const i = +b.parentElement.dataset.q; st[i] = +b.dataset.j; $$("button", b.parentElement).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); };
  live.live = B.make(st.map((j, i) => B.qs[i].o[j])).m; draw();
}
