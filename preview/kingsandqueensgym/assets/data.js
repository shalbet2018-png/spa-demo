/* Kings and Queens Gym preview. Every price is an example until the owner sends their real list. */
window.BIZ = {
  slug: "kq", name: "Kings and Queens Gym", short: "Kings & Queens", phone: "0721 762248", wa: "254721762248", closed: [0], labelFont: "italic 400 {}px Anton, Impact, sans-serif",
  words: { bag: "My plan", total: "To pay", add: "Choose", added: "Added to your plan", send: "Join on WhatsApp", none: "Choose a membership or session first.", empty: "Nothing here yet. Pick a membership, or build a plan on the home page.", msg: "I'd like to join:" },
  form: { date: "Start date", time: "I'll usually train", times: ["Early, 5 to 8 am", "Mid-morning", "Lunch hour", "Evening, 5 to 9 pm"], fine: "Pay at the gym or by M-PESA after we confirm on WhatsApp." },
  float: [{ k: "plate", kg: 25 }, { k: "kettlebell", col: "#f2e500", kg: "24" }, { k: "dumbbell", kg: "30" }, { k: "barbell", plates: [25, 25] }, { k: "plate", kg: 10, col: "#f2e500" }, { k: "shaker" }, { k: "dumbbell", col: "#f2e500", kg: "12" }],
  items: [
    { id: "day", n: "Day pass", c: "Memberships", p: 300, per: "per visit", d: "Try the floor before you commit. Full use of the equipment.", m: { k: "card", name: "DAY PASS" }, t: "Open floor" },
    { id: "month", n: "Monthly membership", c: "Memberships", p: 2500, per: "per month", one: 1, d: "Unlimited visits, a starter plan and trainers on the floor.", m: { k: "plate", kg: 25, pair: 10 }, t: "Most popular" },
    { id: "quarter", n: "3-month membership", c: "Memberships", p: 6500, per: "for 3 months", one: 1, d: "Long enough to see the change. One progress check a month.", m: { k: "barbell", plates: [25, 20, 10] }, t: "Best value" },
    { id: "couple", n: "King + Queen", c: "Memberships", p: 4500, per: "per month, 2 people", one: 1, d: "Train together, one price. Partners, siblings or best friends.", m: { k: "gloves" }, t: "For two" },
    { id: "student", n: "Student membership", c: "Memberships", p: 1800, per: "per month", one: 1, d: "Same gym, lighter price. Bring your student ID.", m: { k: "shaker", name: "STUDENT POWER" }, t: "With student ID" },
    { id: "pt1", n: "Personal training session", c: "Coaching", p: 1000, per: "per session", d: "One hour, one coach, your goal. Form checked on every rep.", m: { k: "kettlebell", col: "#d3121f", kg: "24" }, t: "1 hr" },
    { id: "pt12", n: "12-session coaching block", c: "Coaching", p: 10000, per: "12 sessions", one: 1, d: "Three sessions a week for a month, with a written plan.", m: { k: "dumbbell", kg: "30" }, t: "4 weeks" },
    { id: "start", n: "First-timer walk-through", c: "Coaching", p: 0, per: "with any membership", one: 1, d: "Never used a gym? A trainer shows you each machine first.", m: { k: "rack" }, t: "30 min" },
    { id: "glutes", n: "Queens' glutes & legs", c: "Sessions", p: 500, per: "per class", d: "Hip thrusts, kickbacks and sled work in a small group.", m: { k: "ball", col: "#7a3fb5" }, t: "45 min", tags: "women ladies" },
    { id: "burn", n: "Fat-burn circuit", c: "Sessions", p: 500, per: "per class", d: "Treadmill, kettlebells and floor work. Expect to sweat.", m: { k: "treadmill" }, t: "45 min", tags: "cardio weight loss" },
    { id: "bench", n: "Kings' bench club", c: "Sessions", p: 500, per: "per class", d: "Build a bigger bench safely, with a spotter every set.", m: { k: "barbell", plates: [25, 10] }, t: "60 min", tags: "strength men" }
  ],
  build: {
    qs: [
      { q: "My goal", o: [{ n: "Build muscle", v: 0 }, { n: "Lose weight", v: 1 }, { n: "Get stronger", v: 2 }, { n: "Just start", v: 3 }] },
      { q: "Days a week", def: 1, o: [{ n: "2 days", v: 2 }, { n: "3 days", v: 3 }, { n: "4 days", v: 4 }, { n: "5 days", v: 5 }] },
      { q: "I bench about", def: 1, o: [{ n: "Just the bar", v: 20, pl: [] }, { n: "40 kg", v: 40, pl: [10] }, { n: "60 kg", v: 60, pl: [20] }, { n: "80 kg", v: 80, pl: [25, 5] }, { n: "100 kg", v: 100, pl: [25, 15] }, { n: "140 kg", v: 140, pl: [25, 25, 10] }] },
      { q: "Coaching", o: [{ n: "I'll train alone", v: 0 }, { n: "One session a week", v: 4 }, { n: "12-session block", v: 12 }] }
    ],
    make([g, d, w, c]) {
      const days = [["Chest + triceps", "Back + biceps", "Legs + core", "Shoulders + arms", "Glutes + hamstrings"], ["Circuit + treadmill", "Lower body", "Upper body + skipping", "Circuit + core", "Long steady cardio"], ["Bench", "Squat", "Deadlift", "Overhead press", "Accessories"], ["Machines, full body", "Walk + core", "Free weights, light", "Machines, full body", "Stretch + cardio"]][g.v].slice(0, d.v);
      const cost = c.v === 12 ? 10000 : c.v * 1000, next = w.v < 40 ? 30 : w.v + (w.v >= 100 ? 5 : 10);
      return { title: `${g.n}, ${d.n.toLowerCase()} a week`, m: { k: "barbell", plates: w.pl }, lines: [...days.map((x, i) => [({ 2: ["Mon", "Thu"], 3: ["Mon", "Wed", "Fri"], 4: ["Mon", "Tue", "Thu", "Fri"], 5: ["Mon", "Tue", "Wed", "Thu", "Fri"] })[d.v][i], x]), ["Next bench goal", next + " kg"], ["Monthly membership", 2500], ...(cost ? [[c.n, cost]] : [])], total: 2500 + cost, totalLabel: "First month", item: "Monthly plan: " + g.n.toLowerCase(), sub: `${d.n} a week, ${c.n.toLowerCase()}`, one: 1, note: "A starting point. A trainer adjusts it with you on day one." };
    }
  }
};
