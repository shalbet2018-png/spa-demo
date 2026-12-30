/* Happy Vantage Car Wash preview. Every price is an example until the owner sends their real list. */
window.BIZ = {
  slug: "hv", name: "Happy Vantage Car Wash", short: "Happy Vantage", phone: "0700 687050", wa: "254700687050", closed: [], labelFont: "800 {}px Sora, Arial, sans-serif",
  words: { bag: "My booking", total: "Total", add: "Add", added: "Added to your booking", send: "Send booking on WhatsApp", none: "Add at least one service first.", empty: "Nothing here yet. Add a wash from the menu, or build one on the home page.", msg: "I'd like to book:" },
  form: { date: "Day", time: "Time", times: ["6:00 am", "8:00 am", "10:00 am", "12 noon", "2:00 pm", "4:00 pm", "6:00 pm", "8:00 pm", "10:00 pm", "After midnight"], fine: "Open 24 hours. We confirm your slot on WhatsApp.", extra: { l: "Number plate (optional)", ph: "e.g. KDA 123A" } },
  variants: { opts: [{ n: "Saloon", type: "saloon", x: 1 }, { n: "SUV / pickup", type: "suv", x: 1.3 }, { n: "Van / matatu", type: "van", x: 1.6 }] },
  float: [{ k: "bubble" }, { k: "bucket", col: "#0b5fa5" }, { k: "bubble" }, { k: "sprayer", col: "#2f9be0" }, { k: "car", col: "#e8481f" }, { k: "bubble" }, { k: "wheel" }, { k: "tin" }, { k: "bubble" }, { k: "car", type: "suv", col: "#0b5fa5", foam: 1 }],
  items: [
    { id: "body", n: "Body wash", c: "Wash", p: 300, t: "20 min", d: "Pressure rinse, shampoo, wheels and a hand dry.", m: { k: "bucket", col: "#0b5fa5" } },
    { id: "foam", n: "Snow foam wash", c: "Wash", p: 500, t: "30 min", d: "Thick foam lifts the grit before anyone touches your paint.", m: { k: "car", col: "#0b5fa5", foam: 1 } },
    { id: "full", n: "Wash + vacuum", c: "Wash", p: 700, t: "45 min", d: "Outside washed, inside vacuumed, dashboard and glass wiped.", m: { k: "vacuum" } },
    { id: "engine", n: "Engine clean", c: "Wash", p: 800, t: "30 min", d: "Degrease and careful rinse, with the electrics covered.", m: { k: "sprayer", name: "Engine Degreaser", sub: "CUTS OIL + GRIME", col: "#e8481f", band: "#0b5fa5" } },
    { id: "wheels", n: "Wheels + tyre shine", c: "Shine", p: 300, t: "15 min", d: "Brake dust off, rims polished, tyres dressed.", m: { k: "wheel" } },
    { id: "wax", n: "Hand wax", c: "Shine", p: 1500, t: "1 hr", d: "A deep gloss that makes rain bead and roll off.", m: { k: "tin" } },
    { id: "buff", n: "Machine polish", c: "Shine", p: 5000, t: "4 hrs", d: "Buffs out swirls and dullness so the colour comes back.", m: { k: "polisher" }, tags: "buffing scratches" },
    { id: "interior", n: "Deep interior detail", c: "Shine", p: 4500, t: "4 hrs", d: "Seats, carpets, roof lining and vents, shampooed and dried.", m: { k: "towels" }, tags: "seats upholstery" },
    { id: "headlight", n: "Headlight restoration", c: "Shine", p: 1500, fixed: 1, per: "per pair", t: "45 min", d: "Cloudy yellow lamps sanded and sealed clear again.", m: { k: "car", type: "saloon", col: "#9ea5ab" } },
    { id: "scratch", n: "Scratch and dent repair", c: "Paint and body", p: 3500, fixed: 1, per: "from, per panel", t: "Quote from photos", d: "Fill, sand and blend so the panel looks untouched.", m: { k: "spraygun" }, btn: "Get a quote", tags: "body work" },
    { id: "panel", n: "Panel respray", c: "Paint and body", p: 6000, fixed: 1, per: "from, per panel", t: "1 to 2 days", d: "Bumper, door or wing, colour-matched to your car.", m: { k: "spraygun", col: "#0b5fa5" }, btn: "Get a quote", tags: "paint job" },
    { id: "respray", n: "Full respray", c: "Paint and body", p: 65000, per: "from", t: "7 to 10 days", d: "Strip, prep and paint. Same colour or a new one.", m: { k: "car", col: "#e8481f" }, btn: "Get a quote", tags: "paint job" }
  ],
  build: {
    qs: [
      { q: "My car", o: [{ n: "Saloon", v: 0 }, { n: "SUV / pickup", v: 1 }, { n: "Van / matatu", v: 2 }] },
      { q: "Its colour", sw: 1, def: 1, o: [{ n: "White", c: "#f1f2f3" }, { n: "Orange", c: "#e8481f" }, { n: "Black", c: "#17181b" }, { n: "Silver", c: "#a3a9ae" }, { n: "Blue", c: "#0b5fa5" }, { n: "Maroon", c: "#6b1420" }, { n: "Green", c: "#1e5b3c" }] },
      { q: "The wash", def: 1, o: [{ n: "Body wash", v: "body" }, { n: "Snow foam", v: "foam" }, { n: "Wash + vacuum", v: "full" }] },
      { q: "Add a shine", o: [{ n: "No thanks", v: "" }, { n: "Tyre shine", v: "wheels" }, { n: "Hand wax", v: "wax" }, { n: "Interior detail", v: "interior" }] }
    ],
    make([v, c, w, s]) {
      const L = [w.v, s.v].filter(Boolean).map(byId).map(p => [p.n, price(p, v.v), p.t]), O = BIZ.variants.opts[v.v];
      return { title: `Your ${c.n.toLowerCase()} ${["saloon", "SUV", "van"][v.v]}`, m: { k: "car", type: O.type, col: c.c, foam: w.v === "foam" }, lines: [...L.map(x => [x[0], x[1]]), ["Time needed", L.map(x => x[2]).join(" + ")]], total: L.reduce((a, x) => a + x[1], 0), item: L.map(x => x[0]).join(" + "), sub: `${O.n}, ${c.n.toLowerCase()}`, note: "Book it, drive in at your time, skip the queue." };
    }
  }
};
