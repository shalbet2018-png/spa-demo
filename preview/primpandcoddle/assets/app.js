
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const kes = n => "KSh " + Number(n).toLocaleString("en-KE");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const WA = "254723065510";

// ---- Menu (from primpandcoddlegmail.com) ----
// [name, price, note/desc, flags]  price null = quote; flags: f=from, u=unit text
const CATS = [
 {id:"facials", name:"Facials", blurb:"Corrective serums and advanced technology for visibly transformed skin.", items:[
  ["Skin Analysis",1000,"A full consultation on your skin's health for a targeted treatment plan."],
  ["LED Therapy Mask (add-on)",1000,"Light therapy for acne, fine lines, pigmentation and texture. Pairs with any facial."],
  ["Classic Facial",4500,"Deep cleanse, exfoliation, extractions, Hydrojelly mask and moisture replenish."],
  ["Microneedling",4500,"Collagen induction for acne scars, dark spots, large pores and melasma."],
  ["Nano Infusion",6500,"Non-invasive collagen trigger with corrective serums. Great for sensitive skin."],
  ["Glow Fusion Hydrafacial",7000,"Deep hydration that unclogs pores and brightens dull skin."],
  ["Radiant Lift Hydrafacial",7000,"RF tightening and collagen boost: a non-surgical facelift for ageing skin."],
  ["Hydra-Clear Hydrafacial",8000,"Kills acne bacteria, clears blackheads and calms inflammation."],
  ["Primp Deluxe Hydrafacial",null,"Skin analysis, custom boosters, LED therapy and a foot massage. The ultimate facial."]]},
 {id:"laser", name:"Laser Hair Removal", blurb:"Permanent reduction with laser light. Sessions 4 weeks apart; plan for 10+.", unit:"per session", items:[
  ["Laser: Underarm",3000],["Laser: Lip / Chin",3000],["Laser: Bikini",3500],["Laser: Arms",4000],["Laser: Brazilian",5000],["Laser: Back",5000],["Laser: Stomach",6000],["Laser: Legs",8000],["Laser: Chest",10000]]},
 {id:"waxing", name:"Waxing", blurb:"Smooth, clean results with 100% organic wax and a gentle technique.", items:[
  ["Underarm wax",500],["Lip / Chin wax",400],["Thighs wax",1000],["Stomach wax",1000],["Bikini wax",1000],["Arms wax",1500],["Legs wax",1800],["Chest wax",2000],["Brazilian wax",2000],["Back wax",2500,"Ksh 2,500 – 4,000 depending on area.","f"],["Manzillian wax",4000],
  ["Vajacial",2000,"Luxury treatment for hyperpigmentation, ingrown hairs, pubic acne and scarring."]]},
 {id:"brows", name:"Brows & Permanent Makeup", blurb:"Bespoke shaping and long-lasting cosmetic brows, with consultation and mapping.", items:[
  ["Eyebrow Threading",300],["Eyebrow Tweezing",300],["Eyebrow Waxing",400],
  ["Microshading / Powder / Ombre Brows",10000,"Fuller machine brows with a soft powder gradient. Lasts up to 5 years."],
  ["Brow touch-up (within 6 months)",5000],["Brow touch-up (within 1 year)",7000],["Brow touch-up (after 1 year)",10000],["Brow correction (from another artist)",10000]]},
 {id:"lashes", name:"Lash Extensions", blurb:"Individually applied, from natural to dramatic.", items:[
  ["Classic Lash Set",2000,"Simple and subtle."],["Hybrid Lash Set",3000,"Classic + volume for a wispy look."],["Volume Lash Set",3000,"Glam and fluffy."],["Mega-Volume Lash Set",3500,"Bold and dramatic."],
  ["Classic Lash Infills",1500,"Within 3 weeks, with at least 50% of lashes intact."],["Hybrid Lash Infills",2500],["Volume Lash Infills",2500],["Lash Removal",500]]},
 {id:"nails", name:"Nails", blurb:"Sterilised tools, OPI and gel polishes, and a hand or foot massage with every set.", items:[
  ["Normal Manicure",1000,"Neat nails and cuticles, exfoliation and massage. Normal polish."],["Primp Manicure",1600,"Organic essential-oil scrub and hand massage. Gel polish included."],
  ["Normal Pedicure",1200,"Neat nails and cuticles, exfoliation and massage. Normal polish."],["Primp Pedicure",2200,"Plant-oil bubble soak and foot massage. Gel polish included."],
  ["Paraffin Wax Manicure",1500,"Soothes calluses and stiff joints."],["Paraffin Wax Pedicure",2000],
  ["Acrylics",3500],["Acrylic / Gel Overlays",2500],["Acrylic / Gel Infills",2000],["Stick-ons / Tips",1500],["Gel Polish",1000],["OPI Polish",500],["Nail Art",200,"Ksh 200 – 500 depending on design.","f"],["Soak-off (gel polish)",100],["Soak-off (acrylics, overlays, stick-ons)",500]]},
 {id:"massage", name:"Massage", blurb:"Tailored bodywork that starts with a short consultation.", items:[
  ["Classic Primp Massage · 60 min",3500,"Signature full-body massage that eases tension and boosts circulation."],
  ["Deep Tissue Massage · 60 min",4500,"Pressure-intensive release for chronic tension."],
  ["Aromatherapy Massage · 60 min",5000,"Calming, cleansing oils for stress and anxiety."],
  ["Pre-natal Massage · 60 min",3500,"Customised for second and third trimester mums."],
  ["Head, Neck & Shoulder / Back · 20 min",1500,"Express relief for headaches, back pain and fatigue."]]},
 {id:"hammam", name:"Hammam & Body", blurb:"Steam, Kessa gommage and scrubs to detox, purify and glow.", items:[
  ["Steam Only · 20 min",1000,"Opens pores and detoxifies the skin."],
  ["Moroccan Bath · 45 min",3500,"Steam, Kessa gommage, organic Moroccan scrub, black soap and oils."],
  ["Coffee Body Scrub · 20 min",2000,"Glow, texture and circulation. Helps tighten skin."]]},
 {id:"advanced", name:"Removals & SMP", blurb:"Plasma pen, Pico laser and scalp micropigmentation.", items:[
  ["Skin tag / Mole / DPN Removal",2000,"Plasma pen, one-off and non-invasive. Priced by severity.","f"],
  ["Pico Laser Tattoo Removal",null,"Removes tattoos and old microblading without scarring. Quote at consultation."],
  ["Scalp Micropigmentation",null,"A fuller, defined hairline that lasts up to 8 years. Quote at consultation."]]}
];
const ALL = []; CATS.forEach(c => c.items.forEach(([n,p,d,f]) => ALL.push({cat:c.id, catName:c.name, name:n, price:p, desc:d||"", from:f==="f", unit:c.unit||""})));
const byName = n => ALL.find(i => i.name === n);

const GOALS = [
 {k:"smooth", t:"Smooth, hair-free skin", items:["Laser: Underarm","Laser: Brazilian","Laser: Legs","Brazilian wax","Legs wax","Underarm wax"]},
 {k:"glow", t:"Glowing skin", items:["Glow Fusion Hydrafacial","Classic Facial","LED Therapy Mask (add-on)","Moroccan Bath · 45 min","Coffee Body Scrub · 20 min"]},
 {k:"acne", t:"Acne & dark spots", items:["Hydra-Clear Hydrafacial","Microneedling","LED Therapy Mask (add-on)","Skin Analysis","Vajacial"]},
 {k:"age", t:"Fine lines & firmness", items:["Radiant Lift Hydrafacial","Nano Infusion","Microneedling","Primp Deluxe Hydrafacial"]},
 {k:"relax", t:"Relax & unwind", items:["Classic Primp Massage · 60 min","Aromatherapy Massage · 60 min","Moroccan Bath · 45 min","Deep Tissue Massage · 60 min","Head, Neck & Shoulder / Back · 20 min"]},
 {k:"brows", t:"Brows & lashes", items:["Microshading / Powder / Ombre Brows","Hybrid Lash Set","Volume Lash Set","Eyebrow Threading","Classic Lash Set"]},
 {k:"hands", t:"Hands & feet", items:["Primp Manicure","Primp Pedicure","Paraffin Wax Pedicure","Gel Polish","Acrylic / Gel Overlays"]},
 {k:"mama", t:"Mum-to-be", items:["Pre-natal Massage · 60 min","Primp Pedicure","Classic Facial"]},
 {k:"remove", t:"Tattoo, mole & hairline", items:["Pico Laser Tattoo Removal","Skin tag / Mole / DPN Removal","Scalp Micropigmentation"]}
];
const BUDGETS = [["Any",0,1e9],["Under 3K",0,2999],["3K – 7K",3000,7000],["7K+",7001,1e9]];
const RITUALS = [
 {n:"The Moroccan Reset", time:"2 treatments", bg:"linear-gradient(150deg,#7a3b4f,#c46f73)", items:["Moroccan Bath · 45 min","Classic Primp Massage · 60 min"]},
 {n:"Bridal Glow", time:"4 treatments", bg:"linear-gradient(150deg,#1d1513,#6a3d3a 60%,#d6b382)", items:["Coffee Body Scrub · 20 min","Glow Fusion Hydrafacial","Primp Manicure","Primp Pedicure"]},
 {n:"Mama's Moment", time:"2 treatments", bg:"linear-gradient(150deg,#a9545a,#e3a68f)", items:["Pre-natal Massage · 60 min","Primp Pedicure"]},
 {n:"Clear Skin Reset", time:"3 treatments", bg:"linear-gradient(150deg,#2a1f1c,#7a3b4f)", items:["Skin Analysis","Hydra-Clear Hydrafacial","LED Therapy Mask (add-on)"]}
];
const TECH = [
 ["Hydrafacial","Cleanse, extract and infuse serums in one deeply hydrating treatment."],
 ["Pico Laser","Ultra-short pulses shatter ink with less heat. Safer for all skin tones."],
 ["ND-Yag Laser","Precision hair reduction designed to be safe on darker skin."],
 ["Plasma Pen","Removes skin tags, moles and DPN without cutting."],
 ["LED Therapy","Light wavelengths that calm acne and soften pigmentation."],
 ["Nano Infusion","Needle-free serum delivery for instant, gentle rejuvenation."]
];
const FAQ = [
 ["Where are you?","Ground floor of Aly's Centre at the junction of Muthithi Road and Mpaka Road, Westlands. There's parking and easy matatu access."],
 ["Do you take walk-ins?","Walk-ins are welcome where there's space, but booking is recommended, especially on Saturdays."],
 ["How many laser sessions will I need?","Sessions are 4 weeks apart and most clients need at least 10 for the best results. Use the planner above to see your course total."],
 ["Is laser safe for dark skin?","Yes. Our ND-Yag and Pico lasers are designed to be safe for all skin tones. We always start with a consultation."],
 ["Is a brow touch-up included?","Touch-ups keep colour and shape crisp. Prices depend on timing: within 6 months, within a year, or after a year."],
 ["How long do ombre brows last?","Up to 5 years. A touch-up within 6 months keeps them crisp; touch-up prices are on the menu."],
 ["Is pre-natal massage safe?","Yes, from the second trimester. Our therapists are experienced in pregnancy massage and adapt every session."],
];
const HOURS = [["Monday","9:00 – 18:00"],["Tuesday","9:00 – 18:00"],["Wednesday","9:00 – 18:00"],["Thursday","9:00 – 18:00"],["Friday","9:00 – 18:00"],["Saturday","9:00 – 18:00"],["Sunday","Closed"]];


// ---- pages (each category has its own page; same addresses as the current site's Google pages) ----
const BASE = document.documentElement.dataset.base || "";
const PAGES = {facials:"facials-in-westlands-nairobi", laser:"laser-hair-removal-in-westlands-nairobi", waxing:"waxing-in-westlands-nairobi", brows:"ombre-brows-in-westlands-nairobi", lashes:"lash-extensions-in-westlands-nairobi", nails:"nails-in-westlands-nairobi", massage:"massage-in-westlands-nairobi", hammam:"moroccan-bath-in-westlands-nairobi"};
const ITEM_PAGES = {"Skin tag / Mole / DPN Removal":"skin-tag-removal-in-nairobi", "Pico Laser Tattoo Removal":"laser-tattoo-removal-in-westlands-nairobi", "Scalp Micropigmentation":"scalp-micropigmentation-in-westlands-nairobi"};
const pageUrl = i => BASE + (ITEM_PAGES[i.name] || PAGES[i.cat]) + "/";

// ---- booking bag (remembered across pages on this device) ----
let bag = [];
try { bag = JSON.parse(localStorage.getItem("pc_bag") || "[]").filter(n => byName(n)); } catch(_) { bag = []; }
const saveBag = () => { try { localStorage.setItem("pc_bag", JSON.stringify(bag)); } catch(_) {} };
const inBag = n => bag.includes(n);
function priceTxt(i){ if (i.price == null) return "Quote"; return (i.from ? "From " : "") + kes(i.price); }
function toggle(n, quiet){
  if (inBag(n)) bag = bag.filter(x => x !== n); else { bag.push(n); if (!quiet) toast("Added: " + n); }
  saveBag(); renderBag(); syncButtons();
}
function addMany(names){ let k = 0; names.forEach(n => { if (!inBag(n)) { bag.push(n); k++; } }); saveBag(); renderBag(); syncButtons(); toast(k ? `Added ${k} treatment${k>1?"s":""} to your booking` : "Already in your booking"); }
function syncButtons(){
  $$("[data-add]").forEach(b => { const on = inBag(b.dataset.add); b.classList.toggle("in", on); if (b.classList.contains("plus")) b.textContent = on ? "✓" : "+"; else b.innerHTML = on ? "✓ Added" : "+ Add"; b.setAttribute("aria-pressed", on); });
  $$("[data-ritual]").forEach(b => { const r = RITUALS[b.dataset.ritual]; const on = r.items.every(inBag); b.classList.toggle("in", on); b.innerHTML = on ? "✓ In booking" : "+ Add ritual"; });
  $("#bagN").textContent = bag.length; $$(".barN").forEach(e => e.textContent = bag.length);
  $("#bagBtn").classList.remove("bump"); void $("#bagBtn").offsetWidth; $("#bagBtn").classList.add("bump");
}
function totals(){ let t = 0, q = false, f = false; bag.forEach(n => { const i = byName(n); if (i.price == null) q = true; else { t += i.price; if (i.from) f = true; } }); return {t,q,f}; }
function renderBag(){
  $("#bagList").innerHTML = bag.length ? bag.map(n => { const i = byName(n); return `<div class="bl"><div><b>${esc(n)}</b><small>${esc(i.catName)}</small></div><span>${priceTxt(i)}</span><button type="button" data-rm="${esc(n)}" aria-label="Remove ${esc(n)}">Remove</button></div>`; }).join("") : `<p class="empty">Nothing added yet. Tap + on any treatment, or use the treatment finder.</p>`;
  const {t,q,f} = totals();
  $("#bagTot").textContent = (f ? "From " : "") + kes(t) + (q ? " + quote" : "");
  $("#bagNote").textContent = q ? "Some treatments are priced at consultation." : (bag.length ? "Final price confirmed at the spa." : "");
}
$("#bagList").addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (b) toggle(b.dataset.rm, true); });

// ---- site menu (every page, chosen from one Menu button) ----
const mPanel = $("#mPanel"), mScrim = $("#mScrim"), menuBtn = $("#menuBtn");
function openMenu(on = true){ mPanel.classList.toggle("on", on); mScrim.classList.toggle("on", on); mPanel.setAttribute("aria-hidden", !on); menuBtn.setAttribute("aria-expanded", on); document.body.style.overflow = on ? "hidden" : ""; if (on) setTimeout(() => $("#mClose").focus(), 300); }
menuBtn.onclick = () => openMenu(); $("#mClose").onclick = () => openMenu(false); mScrim.onclick = () => openMenu(false);
mPanel.addEventListener("click", e => { if (e.target.closest("a")) openMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape") openMenu(false); });

// ---- drawer ----
const drawer = $("#drawer"), scrim = $("#scrim");
function openBag(on = true){ drawer.classList.toggle("on", on); scrim.classList.toggle("on", on); drawer.setAttribute("aria-hidden", !on); document.body.style.overflow = on ? "hidden" : ""; if (on) setTimeout(() => $("#dClose").focus(), 300); }
$("#bagBtn").onclick = () => openBag(); $("#dClose").onclick = () => openBag(false); scrim.onclick = () => openBag(false);
document.addEventListener("click", e => { if (e.target.closest("[data-open-bag]")) openBag(); });

// date + slots (Mon–Sat 9–18 Nairobi)
const dIn = $("#bDate");
const iso = d => new Date(d.getTime() - d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
let d0 = new Date(); d0.setDate(d0.getDate() + 1); if (d0.getDay() === 0) d0.setDate(d0.getDate() + 1);
dIn.min = iso(new Date()); dIn.value = iso(d0);
function checkDate(){ const d = new Date(dIn.value + "T12:00"); $("#bWarn").textContent = d.getDay() === 0 ? "We're closed on Sundays. Please pick Monday to Saturday." : ""; }
dIn.addEventListener("change", checkDate);
const SLOTS = ["9:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00"]; let slot = "10:00";
$("#slots").innerHTML = SLOTS.map(s => `<button type="button" aria-pressed="${s===slot}">${s}</button>`).join("");
$("#slots").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; slot = b.textContent; $$("#slots button").forEach(x => x.setAttribute("aria-pressed", x === b)); });
$("#bSend").onclick = () => {
  if (!bag.length) { toast("Add a treatment first"); return; }
  const name = $("#bName").value.trim(), phone = $("#bPhone").value.trim();
  if (!name || !phone) { const el = name ? $("#bPhone") : $("#bName"); el.focus(); el.style.borderColor = "#c0392b"; return; }
  if (new Date(dIn.value + "T12:00").getDay() === 0) { checkDate(); dIn.focus(); return; }
  const {t,q,f} = totals();
  const d = new Date(dIn.value + "T12:00").toLocaleDateString("en-KE", {weekday:"long", day:"numeric", month:"short"});
  const lines = ["Hello Primp & Coddle! I'd like to book:", "", ...bag.map(n => `• ${n} (${priceTxt(byName(n))})`), "", `Estimated total: ${(f?"from ":"")+kes(t)}${q?" + quote":""}`, `Date: ${d} at ${slot}`];
  if ($("#bNote").value.trim()) lines.push(`Note: ${$("#bNote").value.trim()}`);
  lines.push("", `Name: ${name}`, `Phone: ${phone}`);
  showDemo(lines.join("\n"));
};

// ---- shared clicks ----
let goal = "glow", budget = 0;
document.addEventListener("click", e => {
  const g = e.target.closest("[data-goal]"); if (g && $("#recs")) { goal = g.dataset.goal; renderRecs(); if (g.closest("#heroGoals")) $("#finder").scrollIntoView({behavior:"smooth"}); }
  const b = e.target.closest("[data-b]"); if (b) { budget = +b.dataset.b; $$("[data-b]").forEach(x => x.setAttribute("aria-pressed", x === b)); renderRecs(); }
  const a = e.target.closest("[data-add]"); if (a) toggle(a.dataset.add);
  const r = e.target.closest("[data-ritual]"); if (r) addMany(RITUALS[r.dataset.ritual].items);
});

// ---- finder (home) ----
function recCard(i){ return `<article class="rec"><div class="cat">${esc(i.catName)}</div><h3>${esc(i.name.replace(/^Laser: /,"Laser · "))}</h3><p>${esc(i.desc || (i.unit ? "Priced " + i.unit + "." : ""))}</p><div class="row"><span class="price">${priceTxt(i)}${i.unit?`<small>${esc(i.unit)}</small>`:""}</span><span style="display:flex;gap:8px;align-items:center"><a class="more" href="${pageUrl(i)}">Details</a><button class="add" type="button" data-add="${esc(i.name)}">+ Add</button></span></div></article>`; }
function renderRecs(){
  if (!$("#recs")) return;
  const g = GOALS.find(x => x.k === goal), [_, lo, hi] = BUDGETS[budget];
  const list = g.items.map(byName).filter(i => i && (budget === 0 || (i.price != null && i.price >= lo && i.price <= hi)));
  $("#recs").innerHTML = list.length ? list.map(recCard).join("") : `<p class="empty">Nothing for this goal in that budget. Try another budget.</p>`;
  $$("[data-goal]").forEach(b => b.setAttribute("aria-pressed", b.dataset.goal === goal));
  syncButtons();
}
if ($("#fGoals")) {
  const goalButtons = el => el && el.insertAdjacentHTML("beforeend", GOALS.map(g => `<button type="button" data-goal="${g.k}" aria-pressed="${g.k===goal}">${g.t}</button>`).join(""));
  goalButtons($("#heroGoals")); goalButtons($("#fGoals"));
  $("#budget").insertAdjacentHTML("beforeend", BUDGETS.map((b,i) => `<button type="button" data-b="${i}" aria-pressed="${i===0}">${b[0]}</button>`).join(""));
}

// ---- rituals (home) ----
if ($("#rituals")) $("#rituals").innerHTML = RITUALS.map((r,k) => { const t = r.items.reduce((s,n) => s + byName(n).price, 0); return `<article class="ritual reveal" style="--bg:${r.bg}"><div class="eyebrow">${r.time}</div><h3>${r.n}</h3><ul>${r.items.map(n => `<li>${esc(n.replace(/ · .*/, ""))}</li>`).join("")}</ul><div class="foot"><b>${kes(t)}<small>menu prices combined</small></b><button class="add" type="button" data-ritual="${k}">+ Add ritual</button></div></article>`; }).join("");

// ---- full menu (home) ----
let mcat = "all", query = "";
const hl = s => { if (!query) return esc(s); const i = s.toLowerCase().indexOf(query); return i < 0 ? esc(s) : esc(s.slice(0,i)) + "<mark>" + esc(s.slice(i, i+query.length)) + "</mark>" + esc(s.slice(i+query.length)); };
function renderMenu(){
  if (!$("#menuList")) return;
  const html = CATS.filter(c => mcat === "all" || c.id === mcat).map(c => {
    const items = ALL.filter(i => i.cat === c.id && (!query || (i.name + " " + i.desc + " " + c.name).toLowerCase().includes(query)));
    if (!items.length) return "";
    const head = PAGES[c.id] ? `<a href="${BASE + PAGES[c.id]}/">${esc(c.name)}</a>` : esc(c.name);
    return `<div class="group"><h3>${head} <small>${items.length}</small></h3><p>${esc(c.blurb)}${PAGES[c.id] ? ` <a class="more" href="${BASE + PAGES[c.id]}/">About this treatment →</a>` : ""}</p>${items.map(i => `<div class="item"><div class="nm">${ITEM_PAGES[i.name] ? `<a href="${pageUrl(i)}">${hl(i.name)}</a>` : hl(i.name)}${i.desc?`<small>${hl(i.desc)}</small>`:""}</div><div class="pr">${priceTxt(i)}${i.unit?`<span>${esc(i.unit)}</span>`:""}</div><button class="plus" type="button" data-add="${esc(i.name)}" aria-label="Add ${esc(i.name)}">+</button></div>`).join("")}</div>`;
  }).join("");
  $("#menuList").innerHTML = html || `<p class="empty">No treatments match "${esc(query)}".</p>`;
  syncButtons();
}
if ($("#chips")) {
  $("#chips").innerHTML = [["all","All"], ...CATS.map(c => [c.id, c.name])].map(([id,n]) => `<button type="button" data-c="${id}" aria-pressed="${id==="all"}">${n}</button>`).join("");
  $("#chips").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; mcat = b.dataset.c; $$("#chips button").forEach(x => x.setAttribute("aria-pressed", x === b)); renderMenu(); });
  $("#q").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); renderMenu(); });
}

// ---- laser planner (home + laser page) ----
const LZ = ALL.filter(i => i.cat === "laser"); let lzSel = new Set(["Laser: Underarm"]);
function calcLz(){
  const per = [...lzSel].reduce((s,n) => s + byName(n).price, 0), n = +$("#lzN").value;
  $("#lzNv").textContent = n; $("#lzSess").textContent = kes(per); $("#lzTot").textContent = kes(per * n);
  const end = new Date(); end.setDate(end.getDate() + 28 * (n - 1));
  $("#lzEnd").textContent = per ? end.toLocaleDateString("en-KE", {month:"long", year:"numeric"}) : "–";
}
if ($("#areas")) {
  $("#areas").innerHTML = LZ.map(i => `<button class="area" type="button" data-lz="${esc(i.name)}" aria-pressed="${lzSel.has(i.name)}"><b>${esc(i.name.replace("Laser: ",""))}</b><span>${kes(i.price)} / session</span></button>`).join("");
  $("#areas").addEventListener("click", e => { const b = e.target.closest("[data-lz]"); if (!b) return; const n = b.dataset.lz; lzSel.has(n) ? lzSel.delete(n) : lzSel.add(n); b.setAttribute("aria-pressed", lzSel.has(n)); calcLz(); });
  $("#lzN").addEventListener("input", calcLz);
  $("#lzBook").onclick = () => { if (!lzSel.size) { toast("Choose at least one area"); return; } addMany([...lzSel]); openBag(); };
  calcLz();
}

// ---- tech, faq, hours, gift, marquee (home) ----
const TI = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z"/></svg>';
if ($("#tech")) $("#tech").innerHTML = TECH.map(t => `<div class="tcard reveal"><div class="ic">${TI}</div><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join("");
if ($("#faq")) $("#faq").innerHTML = FAQ.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("");
const nb = () => { const p = new Intl.DateTimeFormat("en-GB", {timeZone:"Africa/Nairobi", weekday:"short", hour:"numeric", minute:"numeric", hourCycle:"h23"}).formatToParts(new Date()); const g = k => p.find(x => x.type === k).value; return {wd:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].indexOf(g("weekday")), h:+g("hour") + (+g("minute"))/60}; };
const now = nb();
if ($("#hours")) $("#hours").innerHTML = HOURS.map((h,i) => `<tr class="${i===now.wd?"today":""}"><td>${h[0]}${i===now.wd?" · today":""}</td><td>${h[1]}</td></tr>`).join("");
$$(".openNow").forEach(el => { const open = now.wd < 6 && now.h >= 9 && now.h < 18; el.classList.toggle("on", open);
  el.querySelector("span").textContent = open ? `Open now · until 6pm` : (now.wd < 6 && now.h < 9 ? "Opens today at 9am" : (now.wd === 5 || now.wd === 6 ? "Closed · opens Monday 9am" : "Closed · opens tomorrow 9am")); });
const VA = [2000, 3500, 5000, 7000, 10000]; let va = 5000;
function setGift(){ $("#vBuy").href = `https://wa.me/${WA}?text=` + encodeURIComponent(`Hello Primp & Coddle! I'd like to order a gift card for ${kes(va)}.\n\nIt's for: \nFrom: `); }
if ($("#vAmts")) {
  $("#vAmts").innerHTML = VA.map(v => `<button type="button" data-va="${v}" style="border:1.5px solid var(--line);background:${v===va?"var(--ink)":"var(--card)"};color:${v===va?"#fff":"var(--ink)"};border-radius:99px;padding:9px 15px;font-weight:800;cursor:pointer">${kes(v)}</button>`).join("");
  $("#vAmts").addEventListener("click", e => { const b = e.target.closest("[data-va]"); if (!b) return; va = +b.dataset.va; $("#vAmt").textContent = kes(va); $$("#vAmts button").forEach(x => { const on = x === b; x.style.background = on ? "var(--ink)" : "var(--card)"; x.style.color = on ? "#fff" : "var(--ink)"; }); setGift(); });
  setGift();
}
const words = ["Hydrafacials","Pico laser","Ombre brows","Moroccan bath","Lash extensions","Primp pedicure","Laser hair removal","Vajacials","Scalp micropigmentation"];
if ($("#marq")) $("#marq").innerHTML = [...words, ...words].map(w => `<span>${w}</span>`).join("");

// ---- toast, demo modal ----
let tt; function toast(m){ const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 1800); }
const modal = $("#demoModal");
function showDemo(text, call){ $("#dmT").textContent = call ? "On your real site, this calls you" : "On your real site, this opens WhatsApp"; $("#dmP").style.display = call ? "none" : ""; $("#dmMsg").style.display = call ? "none" : ""; $("#dmMsg").textContent = text || ""; modal.style.display = "grid"; $("#dmClose").focus(); }
const closeDemo = () => modal.style.display = "none";
$("#dmClose").onclick = closeDemo; modal.addEventListener("click", e => { if (e.target === modal) closeDemo(); });
addEventListener("keydown", e => { if (e.key === "Escape") { closeDemo(); openBag(false); } });
document.addEventListener("click", e => { const a = e.target.closest('a[href^="https://wa.me"],a[href^="tel:"]'); if (!a) return; e.preventDefault();
  if (a.href.startsWith("tel:")) return showDemo("", true);
  let t = ""; try { t = new URL(a.href).searchParams.get("text") || ""; } catch(_) {} showDemo(t); }, true);

renderRecs(); renderMenu(); renderBag(); syncButtons(); $("#bagBtn").classList.remove("bump");

// reveal on scroll (content stays visible without JS)
document.documentElement.classList.add("js");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.remove("pre"); io.unobserve(x.target); } }), {rootMargin:"0px 0px -40px"});
  $$(".reveal").forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pre"); io.observe(el); } });
}
