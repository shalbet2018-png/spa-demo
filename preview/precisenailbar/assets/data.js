/* Precise Nail Bar preview. Every price is an example until the owner sends their real list. */
window.BIZ = {
  slug: "precise", name: "Precise Nail Bar", short: "Precise", phone: "0789 866882", wa: "254789866882", closed: [0], labelFont: "italic 700 {}px 'Playfair Display', Georgia, serif",
  words: { bag: "My appointment", total: "Total", add: "Add", added: "Added to your appointment", send: "Send booking on WhatsApp", none: "Add at least one treatment first.", empty: "Nothing here yet. Add a treatment from the menu, or design a set.", msg: "I'd like to book:" },
  form: { date: "Day", time: "Time", times: ["8:00 am", "9:30 am", "11:00 am", "12:30 pm", "2:00 pm", "3:30 pm", "5:00 pm", "6:30 pm"], fine: "We confirm your slot on WhatsApp. Open Mon to Sat, 8 am to 8:30 pm." },
  float: [{ k: "polish", col: "#c8102e" }, { k: "nails", art: "floral", col: "#c8102e" }, { k: "polish", col: "#4f9ea3" }, { k: "dropper", name: "Cuticle Oil" }, { k: "polish", col: "#f2a9ba" }, { k: "nails", shape: "coffin", col: "#6d4a78" }, { k: "polish", col: "#141414" }, { k: "powder" }],
  items: [
    { id: "gelpolish", n: "Gel polish manicure", c: "Hands", p: 1200, t: "50 min", d: "Shape, cuticle tidy and high-shine gel, cured under the lamp.", m: { k: "polish", col: "#c8102e", name: "GEL · RUBY RED" }, tags: "shellac" },
    { id: "classic", n: "Classic manicure", c: "Hands", p: 800, t: "40 min", d: "Soak, shape, cuticle care and regular polish.", m: { k: "polish", col: "#f2a9ba", name: "CLASSIC · BLUSH" } },
    { id: "acrylic", n: "Acrylic full set", c: "Hands", p: 2500, t: "1 hr 45 min", d: "Extensions sculpted to your length and shape, any colour.", m: { k: "powder" }, tags: "extensions" },
    { id: "gelx", n: "Builder gel overlay", c: "Hands", p: 2000, t: "1 hr 15 min", d: "Extra strength on your own nails so they can grow.", m: { k: "lamp" }, tags: "biab strength" },
    { id: "pedi", n: "Classic pedicure", c: "Feet", p: 1000, t: "50 min", d: "Warm foot soak, scrub, heel care and polish.", m: { k: "footspa" } },
    { id: "gelpedi", n: "Gel pedicure", c: "Feet", p: 1500, t: "1 hr", d: "Everything in the classic, finished with long-lasting gel.", m: { k: "polish", col: "#4f9ea3", name: "GEL · TEAL" } },
    { id: "footmassage", n: "Foot massage", c: "Feet", p: 800, t: "30 min", d: "Warm oil, slow pressure. A favourite add-on to a pedicure.", m: { k: "dropper", name: "Massage Oil", sub: "WARM · RELAXING", col: "#e0b04c" } },
    { id: "french", n: "French tips", c: "Nail art", p: 500, t: "+20 min", d: "Crisp white or any colour tip, added to a gel set.", m: { k: "nails", shape: "coffin", art: "french", col: "#ffffff" } },
    { id: "floral", n: "Hand-painted flowers", c: "Nail art", p: 300, t: "+15 min", d: "Two accent nails painted by hand.", m: { k: "nails", art: "floral", col: "#c8102e" } },
    { id: "marble", n: "Marble & gold", c: "Nail art", p: 600, t: "+25 min", d: "Soft stone veins with fine gold lines.", m: { k: "nails", shape: "square", art: "marble", col: "#4f9ea3" } },
    { id: "kids", n: "Little ones' polish", c: "Extras", p: 400, t: "20 min", d: "Gentle shape and polish for children.", m: { k: "polish", col: "#f5c93b", name: "SUNSHINE" }, tags: "kids child" },
    { id: "soak", n: "Gel or acrylic removal", c: "Extras", p: 400, t: "25 min", d: "Slow, careful soak-off that protects your own nail.", m: { k: "pump", name: "Gentle Remover", sub: "SOAK-OFF · 250 ML", band: "#c8102e" } }
  ],
  build: {
    qs: [
      { q: "Shape", o: [{ n: "Almond", v: "almond" }, { n: "Square", v: "square" }, { n: "Coffin", v: "coffin" }, { n: "Round", v: "round" }, { n: "Stiletto", v: "stiletto" }] },
      { q: "Length", def: 1, o: [{ n: "Short", v: "short", p: 1200, b: "Gel polish on natural nails" }, { n: "Medium", v: "medium", p: 2500, b: "Acrylic full set" }, { n: "Long", v: "long", p: 2900, b: "Acrylic full set, long" }] },
      { q: "Colour", sw: 1, o: [{ n: "Precise red", c: "#c8102e" }, { n: "Blush", c: "#eda4b4" }, { n: "Teal", c: "#3f9499" }, { n: "Plum", c: "#6d4a78" }, { n: "Sunny yellow", c: "#f2bd1d" }, { n: "Emerald", c: "#1f7a4d" }, { n: "Black", c: "#17171a" }, { n: "White", c: "#ffffff" }] },
      { q: "Art", def: 1, o: [{ n: "Plain", v: "", p: 0 }, { n: "Flowers", v: "floral", p: 300 }, { n: "French tips", v: "french", p: 500 }, { n: "Marble & gold", v: "marble", p: 600 }, { n: "Ombré", v: "ombre", p: 500 }, { n: "Glitter accents", v: "glitter", p: 300 }] },
      { q: "Finish", o: [{ n: "Glossy", v: "gloss", p: 0 }, { n: "Matte", v: "matte", p: 0 }, { n: "Chrome", v: "chrome", p: 500 }] }
    ],
    make([s, l, c, a, f]) {
      const lines = [[l.b, l.p]]; if (a.p) lines.push([a.n, a.p]); if (f.p) lines.push([f.n + " finish", f.p]);
      return { title: `${c.n}, ${s.n.toLowerCase()}, ${l.n.toLowerCase()}`, m: { k: "nails", shape: s.v, len: l.v, col: c.c, art: a.v, finish: f.v }, lines, total: l.p + a.p + f.p, item: "My custom set", sub: [s.n, l.n, c.n, a.n, f.n].join(", "), note: "Your choices go to the salon with your booking." };
    }
  }
};
