/* Body and Spirit Gym preview. Every price and class time is an example until the owner confirms the real ones. */
window.BIZ = {
  slug: "bs", name: "Body and Spirit Gym", short: "Body & Spirit", phone: "0714 345671", wa: "254714345671", closed: [0], labelFont: "900 {}px Archivo, Arial, sans-serif",
  words: { bag: "My sign-up", total: "To pay", add: "Choose", added: "Added to your sign-up", send: "Sign up on WhatsApp", none: "Choose a membership or class first.", empty: "Nothing here yet. Pick a membership or a class.", msg: "I'd like to sign up for:" },
  form: { date: "Start date", time: "Best time", times: ["5 to 7 am", "7 am class", "Mid-morning", "After school, 4 pm", "Evening, 6 to 9 pm"], fine: "We confirm your place and payment on WhatsApp. Closed on Sundays.", extra: { l: "Child's name and age (kids' classes)", ph: "e.g. Amani, 8" } },
  float: [{ k: "kettlebell", col: "#6bbf2b", kg: "16" }, { k: "football" }, { k: "belts" }, { k: "dumbbell", col: "#6bbf2b", kg: "15" }, { k: "mat", col: "#17a398" }, { k: "football" }, { k: "plate", kg: 10 }],
  items: [
    { id: "day", n: "Day pass", c: "Gym", p: 300, per: "per visit", t: "Open floor", d: "Weights, cardio and the outdoor area for the day.", m: { k: "card", name: "DAY PASS", col: "#4c9a1e", bg: "#17191a", acc: "#b9e986" } },
    { id: "month", n: "Monthly gym", c: "Gym", p: 2500, per: "per month", one: 1, t: "Most popular", d: "Unlimited gym visits with trainers on the floor to guide you.", m: { k: "kettlebell", col: "#6bbf2b", kg: "16" } },
    { id: "all", n: "Gym + all classes", c: "Gym", p: 3500, per: "per month", one: 1, t: "Best value", d: "The full gym plus the 7 am group class and CrossFit.", m: { k: "plate", kg: 10, pair: 20 } },
    { id: "pt", n: "Personal training", c: "Gym", p: 1000, per: "per session", t: "1 hr", d: "One coach, one plan, built around your goal and your week.", m: { k: "dumbbell", col: "#6bbf2b", kg: "15" } },
    { id: "seven", n: "7 am team workout", c: "Classes", p: 300, per: "per class", t: "Mon to Sat, 7 am", d: "Start the day with the group. All levels, lots of energy.", m: { k: "mat", col: "#17a398" }, tags: "morning group" },
    { id: "cross", n: "CrossFit on the turf", c: "Classes", p: 400, per: "per class", t: "45 min", d: "Outdoor strength and conditioning in the fresh air.", m: { k: "barbell", plates: [10, 5] }, tags: "outdoor" },
    { id: "cardio", n: "Cardio session", c: "Classes", p: 300, per: "per class", t: "40 min", d: "Treadmill intervals and floor work to shed some kilos.", m: { k: "treadmill", col: "#4c9a1e" }, tags: "weight loss" },
    { id: "adultma", n: "Adult martial arts", c: "Martial arts", p: 3000, per: "per month", one: 1, t: "Beginners welcome", d: "Technique, fitness and self-defence. Work towards your belt.", m: { k: "gloves", col: "#e2402b" }, tags: "karate" },
    { id: "karate", n: "Kids' karate", c: "Kids", p: 2500, per: "per child, per month", t: "Belts and gradings", d: "Focus, respect and confidence, white belt upwards.", m: { k: "belts" }, tags: "children martial arts" },
    { id: "foot", n: "Kids' football", c: "Kids", p: 2000, per: "per child, per month", t: "On the turf", d: "Skills, small games and teamwork on real turf.", m: { k: "football" }, tags: "children soccer" },
    { id: "kidsboth", n: "Karate + football", c: "Kids", p: 4000, per: "per child, per month", t: "Two sports", d: "One child, both programmes, one monthly fee.", m: { k: "belts", cols: ["#141414", "#ffffff", "#6bbf2b", "#f2c230", "#e2402b"] }, tags: "children" }
  ],
  build: {
    qs: [
      { q: "Who is it for?", o: [{ n: "Me", v: "me" }, { n: "My child", v: "kid" }, { n: "The whole family", v: "fam" }] },
      { q: "What matters most?", o: [{ n: "Getting fit", v: "fit" }, { n: "Losing weight", v: "loss" }, { n: "Confidence and discipline", v: "disc" }, { n: "Fun with others", v: "fun" }] },
      { q: "Best time", o: [{ n: "Before work", v: "am" }, { n: "During the day", v: "mid" }, { n: "After school or work", v: "pm" }, { n: "Saturday", v: "sat" }] }
    ],
    make([w, g, t]) {
      const I = id => BIZ.items.find(x => x.id === id), kid = g.v === "disc" ? "karate" : g.v === "fun" ? "foot" : g.v === "fit" ? "kidsboth" : "foot";
      const me = g.v === "disc" ? "adultma" : g.v === "fit" && t.v !== "am" ? "month" : "all", ids = w.v === "me" ? [me] : w.v === "kid" ? [kid] : [me, kid];
      const when = { am: "Gym from 5 am, team workout at 7 am", mid: "Quiet hours, trainers free to help", pm: "Evenings to 9 pm, kids from 4 pm", sat: "Saturday, 6 am to 2 pm" }[t.v];
      const total = ids.reduce((a, i) => a + I(i).p, 0);
      return { title: w.v === "fam" ? "Your family plan" : w.v === "kid" ? "Your child's plan" : "Your plan", m: I(w.v === "me" ? me : kid).m, lines: [...ids.map(i => [I(i).n, I(i).p]), ["When", when]], total, totalLabel: "Per month", item: ids.map(i => I(i).n).join(" + "), sub: `${w.n}, ${t.n.toLowerCase()}`, one: 1, note: "First visit: ask for a trainer at the desk and they'll show you round." };
    }
  }
};
