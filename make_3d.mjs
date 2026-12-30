// Builds the four 3D previews (home, menu, proposal). Run from demo-spa:  node make_3d.mjs
import { writeFileSync } from "node:fs";
const BASE = "https://shalbet2018-png.github.io/spa-demo/preview/";
const THREE_JS = `<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>`;
const map = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const S = [{
  slug: "precisenailbar", name: "Precise Nail Bar", mark: "Precise", sub: "NAIL BAR · RONGAI", fonts: "Playfair+Display:ital,wght@0,700;1,700&family=Figtree:wght@400;500;600;700;800", theme: "#141012",
  title: "Precise Nail Bar | Nails in Ongata Rongai", desc: "Gel, acrylics, pedicures and nail art in Ongata Rongai. Design your set, see the price and book on WhatsApp.",
  bag: "Booking", menuNav: "Treatments", buildNav: "Design a set", where: "Ongata Rongai · Mon to Sat, 8 am to 8:30 pm",
  h1: "Nails done with <em>precision.</em>", lead: "Gel, acrylics, pedicures and hand-painted art in a calm, red-velvet salon in Rongai. Design your set, see the price, and book your chair on WhatsApp.",
  cta: ["See treatments", "Design my set"], hero: { k: "nails", shape: "almond", len: "long", art: "floral", col: "#c8102e" }, stats: [["4.2★", "30 Google reviews"], ["6 days", "a week, till 8:30 pm"], ["Rongai", "just off Magadi Road"]],
  picksH: "What most people book", picks: ["gelpolish", "acrylic", "pedi", "marble"],
  bH: "Design your set, then <em>see it turn</em>", bP: "Pick a shape, length, colour and art. The nails update as you choose, with the price, so there are no surprises in the chair.", bBtn: "Add this set to my booking",
  extra: `<section><div class="wrap"><h2>Make your set last</h2><div class="grid three">
<div class="card reveal"><h3>Before you come</h3><p>Wearing old gel or acrylic? Add removal to your booking so we set aside the time to take it off gently.</p></div>
<div class="card reveal"><h3>In the chair</h3><p>If anything stings or feels hot, tell us and we stop straight away. Your natural nail comes first.</p></div>
<div class="card reveal"><h3>At home</h3><p>Cuticle oil every night, gloves for washing up, and never peel gel off. Book a refill at two to three weeks.</p></div></div></div></section>`,
  visitH: "Find us in Rongai", dl: [["Where", "Ongata Rongai, off Magadi Road"], ["Hours", "Mon to Sat, 8 am to 8:30 pm. Closed Sunday."]], q: "Precise Nail Bar Ongata Rongai",
  mH: "Treatments", mP: "Hands, feet and nail art. Add what you'd like, pick a day and time, and send the booking on WhatsApp.", ph: "Search: gel, pedicure, French…",
  p: {
    title: "How a website fills more chairs at Precise Nail Bar", h1: "How your own website fills more <em>chairs at Precise.</em>",
    intro: "I went through your Google listing, photos and reviews. The new red-and-white salon looks beautiful, but someone searching online can't see your prices, your designs or an easy way to book. Here is how a website turns those searches into paid appointments, and what I'd build for each point.",
    facts: ["★ 4.2 · 30 Google reviews", "Ongata Rongai", "Open Mon to Sat"],
    ways: [
      [1, "Reviews sit without a reply", "I read about 20 of your Google reviews and saw no answer from the salon, including an unhappy one from 2024 about a soak-off that burned. New clients read that one first.", "write short, kind replies for you to approve, and add a \"tell us if it stings\" promise to the site that shows you take care."],
      [1, "A happy mum gave you 1 star by mistake", "One 1-star review actually says you did her 7-year-old's nails perfectly. It's pulling your 4.2 rating down for nothing.", "draft a friendly message asking her to correct the stars, and add a one-tap review link so more happy clients leave 5."],
      [1, "Google only says \"Ongata Rongai\"", "There's no building, floor or landmark on your listing. A first-time client has to call for directions or picks the salon that's easier to find.", "a \"Find us\" section with your building, landmark and map pin, and the same details fixed on Google."],
      [1, "Your old salon is still on show", "Older pictures of the teal room sit next to the lovely red velvet chairs. People can't tell which one is you today.", "lead with the new salon everywhere: website, Google cover and the picture that shows when you share your link."],
      [0, "Prices answered before they ask", "\"How much is gel?\" is a message you answer all day. Many people never ask; they just move on.", "a full treatment menu with price and time for each one, which you can change whenever you like."],
      [0, "Bookings arrive complete", "Date, time, treatment, name: normally that's five messages back and forth while you're holding a brush.", "one WhatsApp message with everything in it, ready for you to say yes."],
      [0, "Clients design the set, and spend more", "When someone picks a shape, length, colour and art themselves, they add extras they'd never think to ask for.", "the 3D set designer in your preview. It shows the nails and adds up the price as they choose."],
      [0, "Fill the quiet hours", "Mid-morning on a Tuesday is an empty chair you still pay rent for.", "a \"quiet hours\" offer on the home page that you can switch on for slow days."],
      [0, "Be found for \"nails in Rongai\"", "People search \"nail salon Rongai\", \"gel nails near me\" and \"pedicure Ongata Rongai\". Without a website, you rely on your map pin alone.", "pages written for those searches, sent to Google and linked to your listing (free SEO)."],
      [0, "Refills that rebook themselves", "Gel and acrylics need a refill at two to three weeks. If no one reminds the client, she goes wherever is closest that day.", "a \"Book my refill\" link you send on WhatsApp after each visit."]
    ],
    calc: { rows: [["Extra bookings a day", "1"], ["Average booking (example)", "KSh 1,500"], ["Working days a month", "26"]], big: "KSh 39,000", sm: "extra sales a month in this example. At that pace the Business package (KSh 30,000) is covered inside the first month." },
    tries: ["Open \"Design a set\" and change the shape, colour and art", "Add a pedicure, pick a day and time, and press send to see the WhatsApp message you'd receive", "Open Treatments: every item turns in 3D"], shelf: ["gelpolish", "french", "pedi", "floral"],
    pk: { start: "One page with all your treatments, prices and times", biz: ["Full treatment menu with search", "3D set designer, as in your preview", "Google tidy-up: address, cover photo, review replies"], prem: ["Nail art gallery from your own photos", "\"Quiet hours\" offer and refill reminders link", "Pages for \"gel nails Rongai\" and \"pedicure Rongai\""], sig: ["Real 3D colours matched to the polishes you stock", "Printed price list and mirror QR code"], dom: "precisenailbar.co.ke" },
    need: ["Your treatment list with prices and times", "Your logo file, and 10 to 15 photos of recent sets", "Your building and floor, and the nearest landmark"]
  }
}, {
  slug: "bodyandspiritgym", name: "Body and Spirit Gym", mark: "Body <i>&amp;</i> Spirit", sub: "GYM · KAHAWA SUKARI", fonts: "Archivo:wdth,wght@100..125,400..900", theme: "#14181a",
  title: "Body and Spirit Gym | Gym, karate and football in Kahawa Sukari", desc: "Gym, group workouts, CrossFit, martial arts, and kids' karate and football in Kahawa Sukari. Choose a plan and sign up on WhatsApp.",
  bag: "Sign-up", menuNav: "Prices", buildNav: "Find my plan", where: "Baringo Road, Kahawa Sukari · from 5 am",
  h1: "Strong body. <em>Strong spirit.</em> No more excuses.", lead: "Weights, cardio, a 7 am team workout, martial arts and real turf outside. Train yourself, and bring the children for karate and football. More than a gym, a fitness family.",
  cta: ["See prices and classes", "Find my plan"], hero: { k: "kettlebell", col: "#6bbf2b", kg: "16" }, stats: [["4.4★", "42 Google reviews"], ["5 am", "doors open, Mon to Fri"], ["Turf", "outdoor training area"]],
  picksH: "Where people start", picks: ["month", "seven", "karate", "foot"],
  bH: "Find your plan in three taps", bP: "Tell us who's training, what matters and when you're free. We'll suggest where to start and what it costs.", bBtn: "Add this plan",
  extra: `<section><div class="wrap"><h2>A week at Body &amp; Spirit</h2><p class="lead mut">Example timetable. The 7 am class comes from your reviews; the rest we fill in with your real times.</p><div class="card scrollx" style="padding:8px 14px"><table><thead><tr><th>Time</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr></thead><tbody>
<tr><th>7 am</th><td>Team workout</td><td>Team workout</td><td>Team workout</td><td>Team workout</td><td>Team workout</td><td>Team workout</td></tr>
<tr><th>10 am</th><td>Open gym</td><td>Open gym</td><td>Open gym</td><td>Open gym</td><td>Open gym</td><td>Kids' karate</td></tr>
<tr><th>4 pm</th><td>Kids' karate</td><td>Kids' football</td><td>Kids' karate</td><td>Kids' football</td><td>Open turf</td><td>Closed from 2 pm</td></tr>
<tr><th>6 pm</th><td>CrossFit</td><td>Martial arts</td><td>CrossFit</td><td>Martial arts</td><td>Cardio</td><td></td></tr></tbody></table></div></div></section>`,
  visitH: "Come and see the place", dl: [["Where", "Baringo Road, Kahawa Sukari, off Thika Road"], ["Hours", "Mon to Fri, 5 am to 9 pm<br>Saturday, 6 am to 2 pm<br>Sunday closed"], ["Good to know", "Ample parking, per your reviewers"]], q: "Body and Spirit Gym Kahawa Sukari",
  mH: "Prices and classes", mP: "For you and for the children. Choose what suits you, pick a start date and sign up on WhatsApp.", ph: "Search: karate, monthly, morning…",
  p: {
    title: "How a website brings more members to Body and Spirit Gym", h1: "How your own website brings in more <em>members and more children.</em>",
    intro: "I went through your Google listing, photos and reviews. You have a lot to show: real turf, kids' karate, football and trainers people praise again and again. But almost none of that shows up when someone searches. Here is how a website fixes that, and what I'd build for each point.",
    facts: ["★ 4.4 · 42 Google reviews", "Kahawa Sukari", "Open from 5 am"],
    ways: [
      [1, "Someone asked your prices in public. No one answered", "One of your Google reviews is simply a person asking for pricing. It's been sitting there since 2023, and everyone who reads your reviews sees it unanswered.", "a clear price page, a reply on that review with the link, and one link you can send to everyone who asks."],
      [1, "Your address on Google just says \"Nairobi\"", "One reviewer says Kahawa Sukari, another says Kahawa Wendani. Someone new can't tell if you're near them.", "your exact road and landmark on the site and on Google, with a directions button."],
      [1, "Another page sends people somewhere else", "A property blog (Hauzisha) lists Body and Spirit Gym in Zimmerman with a different phone number. If that's out of date, those calls never reach you.", "confirm the right details with you, make your website the one Google trusts, and ask that page to update."],
      [1, "Karate and football are invisible", "Your photos are full of children in karate uniforms and playing football, but the listing only says \"Gym\". A parent searching for kids' karate will never find you.", "a kids' section with its own pages for karate and football, and the right categories added on Google."],
      [0, "Parents sign up in one message", "A parent wants to know the days, the price and the age. That's a long chat, usually while you're training someone.", "a kids' sign-up that sends you the child's name, age, class and start date in one WhatsApp message."],
      [0, "Sell the family, not one person", "A parent who trains while the child does karate is two memberships and stays longer.", "the \"Find my plan\" tool in your preview, which suggests a family plan with one price."],
      [0, "Fill the 7 am class", "A reviewer wrote about the 7 am group. People who don't know about it can't join.", "a timetable on the home page and a \"Join tomorrow at 7\" button."],
      [0, "Show up on Google around Thika Road", "People search \"gym Kahawa Sukari\", \"kids karate Thika Road\" and \"football academy Kahawa Wendani\".", "pages written for those searches, sent to Google and linked to your listing (free SEO)."],
      [0, "Turn the turf into income", "An outdoor pitch is quiet for much of the day.", "a \"Hire the turf\" page for teams, schools and birthday parties, with booking on WhatsApp, if you'd like to offer it."],
      [0, "Your trainers do the selling", "Trainers are the thing reviewers mention most, but there's no page that shows who they are.", "a trainer page with photos, what each one coaches and a button to book a session."]
    ],
    calc: { rows: [["New gym members", "8 × KSh 2,500"], ["New children in karate or football", "6 × KSh 2,000"], ["How often they pay", "every month"]], big: "KSh 32,000", sm: "extra a month in this example, for as long as they stay. The Business package (KSh 30,000) would be covered in the first month." },
    tries: ["Tap \"Find my plan\" and choose \"The whole family\"", "Add kids' karate, type a child's name and age, and press send to see the message you'd receive", "Open Prices: the kettlebell, belts and football all turn in 3D"], shelf: ["month", "karate", "foot", "seven"],
    pk: { start: "One page with your prices, hours, classes and location", biz: ["Price list and timetable, with search", "\"Find my plan\" tool and kids' sign-up form", "Google tidy-up: address, categories, price reply"], prem: ["Separate pages for kids' karate, football and martial arts", "Trainer page and turf hire page", "Pages for \"gym Kahawa Sukari\" and \"kids karate Thika Road\""], sig: ["3D logo and equipment in your colours", "Printed timetable and gate poster with QR code"], dom: "bodyandspiritgym.co.ke" },
    need: ["Your price list and class timetable", "Your logo if you have one, and which phone number is right", "Photos of the gym and turf. For any child's photo, the parent's OK first"]
  }
}, {
  slug: "kingsandqueensgym", name: "Kings and Queens Gym", mark: "Kings <i>&amp;</i> Queens", sub: "GYM · RONGAI · SINCE 2017", fonts: "Anton&family=Barlow:ital,wght@0,400;0,500;0,600;0,700;1,700", theme: "#d3121f",
  title: "Kings and Queens Gym | Gym on Magadi Road, Rongai", desc: "Rongai's 4.9-star gym on Magadi Road. Memberships, coaching and classes. Build your plan and join on WhatsApp.",
  bag: "My plan", menuNav: "Memberships", buildNav: "Load the bar", where: "Think Twice, Olerai · Magadi Road, Rongai",
  h1: "Train like <em>royalty.</em>", lead: "Red walls, heavy plates and trainers who watch every rep. Helping Rongai get stronger since 2017. First day or fiftieth plate, there's a place for you on this floor.",
  cta: ["See memberships", "Load the bar"], hero: { k: "plate", kg: 25, pair: 10 }, stats: [["4.9★", "65 Google reviews"], ["2017", "training Rongai since"], ["5 am", "early start, Mon to Fri"]],
  picksH: "Pick your throne", picks: ["month", "couple", "pt1", "start"],
  bH: "Load the bar. Get your plan.", bP: "Choose your goal, your days and what you bench today. We load the bar and lay out your week.", bBtn: "Start with this plan",
  extra: `<section><div class="wrap"><h2>What Rongai says about us</h2><p class="lead mut">The things people mention most in 65 Google reviews.</p><div class="grid three">
<div class="card reveal"><h3>The trainers</h3><p>Mentioned more than anything else. They know their work and correct your form before it becomes an injury.</p></div>
<div class="card reveal"><h3>The vibe</h3><p>Friendly, full of energy and well run. People come back because of who's in the room.</p></div>
<div class="card reveal"><h3>The equipment</h3><p>Everything you need under one roof, and right by the road so it's easy to reach before or after work.</p></div></div></div></section>`,
  visitH: "Right on Magadi Road", dl: [["Where", "Think Twice, Olerai, Magadi Road, Ongata Rongai"], ["Hours", "Mon and Tue from 5 am to 9 pm<br>Wed and Thu open 24 hours<br>Fri 5 am to 8 pm, Sat 6 am to noon<br><small class=\"mut\">As shown on Google today</small>"]], q: "Kings and Queens gym Ongata Rongai",
  mH: "Memberships", mP: "Choose a membership or a session, pick your start date and join on WhatsApp.", ph: "Search: monthly, personal, class…",
  p: {
    title: "How a website brings more members to Kings and Queens Gym", h1: "How your own website signs up more <em>Kings and Queens.</em>",
    intro: "I went through your Google listing, photos and reviews. 4.9 stars from 65 people is rare; most gyms would pay for that. But when someone reads those reviews and wants to join, there's nothing to tap. Here is how a website turns that reputation into members, and what I'd build for each point.",
    facts: ["★ 4.9 · 65 Google reviews", "Magadi Road, Rongai", "Since 2017"],
    ways: [
      [1, "4.9 stars, and no website button", "Your listing shows no website. People who are already convinced still have to call to learn the price, and many won't.", "a site with your prices and a join button, linked from Google so that 4.9 finally works for you."],
      [1, "Your hours on Google look wrong", "It says open 24 hours on Wednesday and Thursday, but until 9 pm on Monday and Tuesday. If that's a mistake, someone will turn up at 11 pm to a locked door.", "check your real hours with you, then match them on the site and on Google."],
      [1, "Another company is in your gallery", "Some videos in your Google gallery carry another equipment seller's name on screen. They take attention away from your own gym.", "help you put your own floor, members and trainers first, and show you how to report the ones that aren't yours."],
      [0, "Your reviews, where people decide", "Trainers and vibe are what people praise most. That proof is stuck on Google.", "a \"What Rongai says\" section on your home page, next to the join button."],
      [0, "Members join from the matatu", "Someone decides at 9 pm that they'll start on Monday. By Monday the feeling has gone.", "a sign-up that takes 30 seconds and sends you their plan, start date and name on WhatsApp."],
      [0, "A plan before they walk in", "Beginners stay away because they don't know what to do on day one.", "the \"Load the bar\" tool in your preview: goal, days and current bench become a simple weekly plan and a price."],
      [0, "Two memberships at a time", "Kings and Queens is the perfect name for a couples or best-friends deal.", "a \"King + Queen\" membership with its own page to share on WhatsApp status."],
      [0, "Sell equipment too?", "I saw a \"Kings & Queens Equipments\" sign on your leg press. If you make or sell machines, very few people know.", "an equipment page with photos, prices and a quote button, so other gyms and home owners can find you."],
      [0, "Own \"gym in Rongai\" on Google", "People search \"gym in Rongai\", \"gym near me\" and \"personal trainer Rongai\" when they're ready to join, often in January.", "pages written for those searches, sent to Google and linked to your listing (free SEO)."],
      [0, "January, ready", "New-year members are searching right now. After February they've chosen a gym or given up.", "get your site live in 5 to 7 days, with a new-year offer on the home page."]
    ],
    calc: { rows: [["New members from the website", "10"], ["Monthly fee (example)", "KSh 2,500"], ["How often they pay", "every month"]], big: "KSh 25,000", sm: "extra a month in this example, for as long as they stay. The Business package (KSh 30,000) would be covered in the second month." },
    tries: ["Tap \"Load the bar\" and go from an empty bar to 140 kg", "Choose a membership and press send to see the WhatsApp message you'd receive", "Open Memberships: the plates and dumbbells turn in 3D"], shelf: ["month", "quarter", "pt12", "start"],
    pk: { start: "One page with your memberships, hours and location", biz: ["Memberships and classes, with search", "\"Load the bar\" plan builder, as in your preview", "Google tidy-up: website link, hours, photos"], prem: ["Trainer page and members' results page", "Equipment sales page with quote button", "Pages for \"gym in Rongai\" and \"personal trainer Rongai\""], sig: ["Your real machines and plates in 3D", "Printed price board and gate poster with QR code"], dom: "kingsandqueensgym.co.ke" },
    need: ["Your price list and any classes", "Your real opening hours", "Your logo, and 10 photos of the gym and trainers"]
  }
}, {
  slug: "happyvantage", name: "Happy Vantage Car Wash", mark: "Happy <i>Vantage</i>", sub: "CAR WASH · RUAKA · 24 HOURS", fonts: "Sora:wght@700;800&family=Nunito+Sans:wght@400;600;700;800", theme: "#0b5fa5",
  title: "Happy Vantage Car Wash | 24-hour car wash and paint work in Ruaka", desc: "Foam wash, detailing, polishing and paint work on Limuru Road, Ruaka. Open 24 hours. Pick your car, see the price and book on WhatsApp.",
  bag: "Booking", menuNav: "Services", buildNav: "Build my wash", where: "Limuru Road, Ruaka · Open 24 hours",
  h1: "Drive in dusty. <em>Drive out happy.</em>", lead: "Foam washes, deep interior cleaning, polishing and paint work in Ruaka, day or night. Pick your car, see your price and book a slot, so you never wait in a queue.",
  cta: ["See services", "Build my wash"], hero: { k: "car", type: "suv", col: "#e8481f", foam: 1 }, stats: [["4.7★", "30 Google reviews"], ["24 hrs", "every day of the week"], ["Ruaka", "on Limuru Road"]],
  picksH: "Most cars leave with one of these", picks: ["foam", "full", "wax", "scratch"],
  bH: "Build your wash", bP: "Choose your car and its colour, then the wash you want. You see your car, your price and how long it takes.", bBtn: "Add this wash",
  extra: `<section><div class="wrap"><h2>Scratched, dented or faded?</h2><p class="lead">We do paint and body work too. Send three photos and get a price without driving over.</p><div class="grid three">
<div class="card reveal"><h3>The whole car</h3><p>Stand back a few steps so we can see the side that's damaged.</p></div>
<div class="card reveal"><h3>The damage</h3><p>Get close, in daylight, with your hand or a coin next to it for size.</p></div>
<div class="card reveal"><h3>The colour code</h3><p>Usually on a sticker inside the driver's door. It helps us match your paint.</p></div></div>
<p style="margin:20px 0 0"><a class="btn b-wa" href="https://wa.me/254700687050?text=${encodeURIComponent("Hello Happy Vantage Car Wash! I'd like a quote for paint work. Here are my photos: the whole car, the damage and the colour code.")}">Send photos for a quote</a></p></div></section>`,
  visitH: "On Limuru Road, any hour", dl: [["Where", "Limuru Road, Ruaka"], ["Hours", "Open 24 hours, every day"]], q: "Happy Vantage Car Wash Ruaka",
  mH: "Services", mP: "Washes, shine and paint work. Choose your car type for the right price, then book a slot on WhatsApp.", ph: "Search: foam, interior, scratch…",
  p: {
    title: "How a website brings more cars to Happy Vantage", h1: "How your own website brings in more cars, <em>and bigger jobs.</em>",
    intro: "I went through your Google listing, photos and reviews. You're open 24 hours, rated 4.7, and you don't only wash cars: customers praise your paint and detailing too. Almost nobody searching online can tell. Here is how a website fixes that, and what I'd build for each point.",
    facts: ["★ 4.7 · 30 Google reviews", "Limuru Road, Ruaka", "Open 24 hours"],
    ways: [
      [1, "Nobody owns your Google listing yet", "Google still shows \"Claim this business\" on your page. Until you claim it, you can't fix the details or reply to reviews, and someone else could try to claim it.", "walk you through claiming it. It's free, and it's the first thing I'd do."],
      [1, "Your best-paying work is hidden", "Google calls you a \"Car wash\", with no description and no services. But a customer praises your paint job and detailing, and your photos show body work being done.", "a \"Paint and body\" section with photo quotes, and the right services added on Google."],
      [1, "Your address is a code", "Your listing says \"QQW9+PP7, Ruaka\". No driver knows what that means.", "\"Limuru Road, Ruaka\" with your nearest landmark, a map pin and a directions button."],
      [1, "Your sign isn't in the photos", "I couldn't find your own sign in the Google photos I looked at. A driver looking for you can't be sure they've arrived.", "get a clear photo of your entrance and use it on the site and on Google."],
      [0, "Quotes from photos", "Someone with a scratch wants a rough price before driving over. If they can't get one, they ask the garage next door.", "a \"Send 3 photos\" button that opens WhatsApp with the instructions ready."],
      [0, "Your car, your price", "\"How much for a Prado?\" is a call you take many times a day.", "prices that change with the car: saloon, SUV or van. Customers see it before they come."],
      [0, "Every wash earns a little more", "Most people ask for a body wash because that's all they know you offer.", "the \"Build my wash\" tool in your preview, which shows their car and offers tyre shine, wax or interior as they choose."],
      [0, "Sell the night", "Being open 24 hours is rare, but no one hears about it. Taxi and matatu drivers wash when the road is quiet.", "a \"Wash after 9 pm\" offer on the home page, and pages that say 24-hour car wash clearly."],
      [0, "Be found on Limuru Road", "People search \"car wash Ruaka\", \"car wash near Two Rivers\", \"24 hour car wash\" and \"car respray Ruaka\".", "pages written for those searches, sent to Google and linked to your listing (free SEO)."],
      [0, "Fleets and monthly deals", "Taxi owners, delivery companies and offices need cars washed every week.", "a fleet page with a monthly price and a WhatsApp form, so you have work booked in advance."]
    ],
    calc: { rows: [["Extra washes a day", "3 × KSh 500"], ["Days a month", "30"], ["Extra interior details a month", "4 × KSh 4,500"]], big: "KSh 63,000", sm: "extra sales a month in this example. One small paint job on top of that covers even more. At this pace the Business package (KSh 30,000) is covered inside the first month." },
    tries: ["Tap \"Build my wash\": change the car, its colour and add snow foam", "Open Services and switch between saloon, SUV and van to see the prices change", "Add a wash, pick 10 pm, and press send to see the WhatsApp message you'd receive"], shelf: ["foam", "full", "wheels", "scratch"],
    pk: { start: "One page with your services, prices by car type and location", biz: ["Full service menu with prices by car", "\"Build my wash\" tool and photo quotes", "Google tidy-up: claiming, services, address, photos"], prem: ["Before-and-after gallery of your paint work", "Fleet page with monthly deals", "Pages for \"24 hour car wash Ruaka\" and \"car respray Ruaka\""], sig: ["3D cars with your logo on the plates", "Printed price board and loyalty cards with QR code"], dom: "happyvantage.co.ke" },
    need: ["Your price list for saloon, SUV and van", "Your logo or a photo of your sign", "A few before-and-after photos, and your nearest landmark"]
  }
}];

const WORK = [
  ["primpandcoddle", "Primp & Coddle", "Aesthetics spa, Westlands", "Client project"], ["zenbymoh", "Zen By Moh", "Massage and wellness, Westlands", "Design preview"], ["kitengelanaturals", "Kitengela Naturals", "Natural beauty shop, 3D menu", "Design preview"], ["veranda", "The Veranda Cafe", "Sudanese café, Kilimani", "Design preview"],
  ["cakeworld", "Cakeworld Kenya", "Cakes, Mbagathi Road", "Design preview"], ["decorgallery", "Decor Gallery Kenya", "Interiors and soft furnishings", "Design preview"], ["kibeti", "Kibeti Kenya", "Sustainable handbags", "Design preview"], ["solange", "Solange Fashion", "Pre-loved luxury", "Design preview"]
];

const head = (s, up, title, desc, extra = "") => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${BASE}${s.slug}/assets/share.jpg">
<meta name="theme-color" content="${s.theme}">
${extra}<link rel="icon" href="${up}assets/icon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${s.fonts}&display=swap">
<link rel="stylesheet" href="${up}../shared3d/site.css?v=3"><link rel="stylesheet" href="${up}assets/brand.css?v=3">
`;
const bar = (s, up, on) => `<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap"><a class="brand" href="${up || "./"}">${s.mark}<small class="hide-s">${s.sub}</small></a>
<nav aria-label="Main"><a href="${up || "./"}" class="hide-s"${on === "home" ? ' aria-current="page"' : ""}>Home</a><a href="${up}menu/"${on === "menu" ? ' aria-current="page"' : ""}>${s.menuNav}</a><a href="${up}#build" class="hide-s">${s.buildNav}</a><a href="${up}#visit" class="hide-s">Visit</a>
<button class="btn cartBtn" data-bag>${s.bag}<b data-count style="display:none">0</b></button></nav></div></header>`;
const foot = s => `<footer class="end"><div class="wrap"><span>${s.name} · ${s.dl[0][1]}</span><span>Preview by Shaldan. Prices are examples until the business confirms them.</span></div></footer>`;
const libs = up => `${THREE_JS}\n<script src="${up}../shared3d/models.js?v=3"></script>\n<script src="${up}assets/data.js?v=3"></script>\n<script src="${up}../shared3d/site.js?v=3"></script>`;
const p3 = m => `<div class="p3d" data-id='${JSON.stringify(m)}'></div>`;

for (const s of S) {
  const dl = s.dl.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("");
  writeFileSync(`preview/${s.slug}/index.html`, `${head(s, "", s.title, s.desc)}</head>
<body>
<canvas id="bg3d" data-mode="home" aria-hidden="true"></canvas>
${bar(s, "", "home")}
<main id="main">
<section class="hero"><div class="wrap"><div><span class="where">${s.where}</span><h1>${s.h1}</h1><p class="lead">${s.lead}</p>
<div class="ctas"><a class="btn b-acc" href="menu/">${s.cta[0]}</a><a class="btn b-line" href="#build">${s.cta[1]}</a></div>
<div class="stats">${s.stats.map(([a, b]) => `<div class="card"><b>${a}</b><small>${b}</small></div>`).join("")}</div></div>
<div class="heroStage" aria-hidden="true">${p3(s.hero)}</div></div></section>
<section style="padding-top:20px"><div class="wrap"><h2>${s.picksH}</h2><div class="grid picks" id="picks"></div><p style="margin:22px 0 0"><a class="btn b-line" href="menu/">See everything and prices</a></p></div></section>
<section class="solid" id="build"><div class="wrap bld"><div><h2>${s.bH.replace(/<\/?em>/g, "")}</h2><p class="mut">${s.bP}</p><div id="qs"></div></div>
<div class="plan" aria-live="polite"><div class="stage"><div class="p3d" data-id="live"></div></div><h3 id="planT"></h3><ul id="planL"></ul><div class="tot" id="planS"></div><button class="btn b-acc" id="planA" style="width:100%">${s.bBtn}</button><p class="fine" id="planN" style="margin-top:10px"></p></div></div></section>
${s.extra}
<section id="visit" style="padding-top:0"><div class="wrap grid two2"><div class="card"><h2>${s.visitH}</h2><dl>${dl}<dt>Phone</dt><dd><a href="tel:+__WA__">__PHONE__</a></dd></dl><div class="ctas"><a class="btn b-wa" href="https://wa.me/__WA__?text=${encodeURIComponent(`Hello ${s.name}!`)}">Chat on WhatsApp</a><a class="btn b-line" href="${map(s.q)}" target="_blank" rel="noopener">Directions</a></div></div>
<a class="card mapc" href="${map(s.q)}" target="_blank" rel="noopener"><span>${s.name}: open the map</span></a></div></section>
</main>
${foot(s)}
${libs("")}
<script>shell(); $("#picks").innerHTML = ${JSON.stringify(s.picks)}.map(byId).map(card).join(""); builder(); reveal();</script>
<script src="../shared3d/bg.js?v=3"></script><script src="../shared3d/viewer.js?v=3"></script>
</body>
</html>
`);
  writeFileSync(`preview/${s.slug}/menu/index.html`, `${head(s, "../", `${s.mH} | ${s.name}`, s.mP)}</head>
<body>
<canvas id="bg3d" data-mode="menu" aria-hidden="true"></canvas>
${bar(s, "../", "menu")}
<main id="main"><section class="mhero"><div class="wrap"><h1>${s.mH}</h1><p>${s.mP}</p></div></section>
<div class="wrap" style="padding-bottom:70px"><div class="tools card">${s.slug === "happyvantage" ? `<div class="chips" id="vars" role="group" aria-label="My car"></div>` : ""}<input class="field" id="q" type="search" placeholder="${s.ph}" aria-label="Search"><div class="chips" id="chips" role="group" aria-label="Category"></div></div>
<div id="list"></div><p class="note">This is a preview. The services and prices are examples to show how it works; we replace them with ${s.name}'s real list.</p></div></main>
${foot(s)}
${libs("../")}
<script>shell(); menu();</script>
<script src="../../shared3d/bg.js?v=3"></script><script src="../../shared3d/viewer.js?v=3"></script>
</body>
</html>
`);
  const P = s.p, k = P.pk, li = a => a.map(x => `<li>${x}</li>`).join("");
  writeFileSync(`preview/${s.slug}/proposal/index.html`, `${head(s, "../", P.title, `Proposal for ${s.name}: how a website brings in more customers, what we build, and what it costs.`, `<meta name="robots" content="noindex">\n`)}<link rel="stylesheet" href="../../shared3d/proposal.css?v=5">
</head>
<body>
<header class="phero solid"><div class="wrap"><div><div class="kick">Website proposal for ${s.name}</div><h1>${P.h1.replace(/<\/?em>/g, "")}</h1><p>${P.intro}</p><div class="meta"><span>Prepared by Shaldan, 30 December 2026</span>${P.facts.map(f => `<span>${f}</span>`).join("")}</div></div><div class="heroStage" aria-hidden="true">${p3(s.hero)}</div></div></header>
<main>
<section><div class="wrap"><h2>${P.ways.length} ways a website earns money for you</h2><p class="lead">The points marked "Found on Google" are things I noticed on your listing that may be costing you customers today. Under every point is exactly what I'd do about it.</p>
<div class="ways">${P.ways.map(([f, h, t, d]) => `<div class="card way${f ? " flag" : ""}">${f ? '<span class="fl">Found on Google</span>' : ""}<h3>${h}</h3><p>${t}</p><p class="do"><b>What we do:</b> ${d}</p></div>`).join("\n")}</div></div></section>
<section><div class="wrap math"><div><h2>What it could mean</h2><p class="lead">A simple example with a small number of extra customers.</p><p class="mut">This is an example, not a promise. I've used sample prices because I don't have your real ones, so swap in your own numbers. The more you share the link (Google, WhatsApp status, the wall by the till), the faster it works.</p></div>
<div class="calc solid">${P.calc.rows.map(([a, b]) => `<div class="r"><span>${a}</span><b>${b}</b></div>`).join("")}<div class="big">${P.calc.big}</div><small>${P.calc.sm}</small></div></div></section>
<section><div class="wrap math"><div><h2>Your preview is ready</h2><p class="lead">Try it on your phone like a customer would:</p><ul class="ticks">${li(P.tries)}</ul><div class="ctas"><a class="btn b-acc" href="../">Open your website preview</a><a class="btn b-line" href="../menu/">Go straight to ${s.menuNav}</a></div></div>
<div class="card shelf" id="shelf" aria-hidden="true"></div></div></section>
<section id="packages"><div class="wrap"><h2>Packages</h2><p class="lead">Every package includes WhatsApp booking, a design in your colours that works on any phone, and <b>free SEO</b> so Google can find you.</p>
<div class="plans">
<div class="card pk"><h3>Starter</h3><div class="price">KSh 18,000</div><p class="mut">Online and taking bookings, fast.</p><ul>${li([k.start, "Bookings sent to your WhatsApp", "Linked from your Google listing", "Free hosting and free SEO", "1 round of changes, live in 5 days", `Add your own web address (like ${k.dom}, if it's free) for KSh 2,000`])}</ul></div>
<div class="card pk rec"><span class="tag">My pick for you</span><h3>Business</h3><div class="price">KSh 30,000</div><p class="mut">The site in your preview, on your own address.</p><ul>${li(["<b>Everything in Starter</b>", "Your own web address, first year included", ...k.biz, "3D home page and spinning menu", "2 rounds of changes, live in 7 days"])}</ul></div>
<div class="card pk"><h3>Premium</h3><div class="price">KSh 45,000</div><p class="mut">To grow faster on Google.</p><ul>${li(["<b>Everything in Business</b>", ...k.prem, "Your own email address", "Visitor report each month for 3 months", "3 rounds of changes, live in 10 days"])}</ul></div>
<div class="card pk"><h3>Signature</h3><div class="price">KSh 60,000</div><p class="mut">The full brand, done for you.</p><ul>${li(["<b>Everything in Premium</b>", ...k.sig, "All the writing done for you", "3 months of maintenance included", "Unlimited changes before launch, live in 14 days"])}</ul></div></div>
<div class="x2"><div class="card"><h3>Maintenance: KSh 5,000, only when you need it</h3><p>No monthly fee. When you want new prices, photos or an offer, message me and I update it within 48 hours. Your web address renews at about KSh 1,500 a year from year two.</p></div><div class="card"><h3>Payment in two halves</h3><p>50% to start and 50% when your site is live. <span class="nb">M-PESA</span> is fine.</p></div></div></div></section>
<section><div class="wrap math"><div><h2>Live in 5 to 14 days</h2><ol class="time"><li><b>Day 0</b><span>You choose a package, send your price list and pay the deposit.</span></li><li><b>Day 2</b><span>You see your site with your real details, on your phone.</span></li><li><b>Next</b><span>I make your changes.</span></li><li><b>Launch</b><span>Your site goes live and gets linked from Google and WhatsApp.</span></li></ol></div><div><h2>What I need from you</h2><ul class="ticks">${li(P.need)}</ul></div></div></section>
<section><div class="wrap"><div class="fin solid"><h2>Ready to start?</h2><p>Reply on WhatsApp with <b>Starter</b>, <b>Business</b>, <b>Premium</b> or <b>Signature</b>, and I'll send the <span class="nb">M-PESA</span> details and a short checklist. If you'd like something changed in the preview first, just tell me.</p><a class="btn b-line noprint" href="../">Open your preview again</a></div></div></section>
<section id="work" style="border:0"><div class="wrap"><h2>Work I've done</h2><p class="lead">Tap any of these to open it. Design previews are concepts I built to show a business what its site could be, so some prices and items in them are samples.</p>
<div class="works">${WORK.map(([w, n, d, st]) => `<a class="card work" href="../../${w}/"><img src="../../shared3d/work/${w}.jpg" alt="${n.replace("&", "&amp;")} website" width="640" height="400"><div><span class="st">${st}</span><b>${n.replace("&", "&amp;")}</b><small>${d}</small></div></a>`).join("\n")}</div></div></section>
</main>
<footer class="end"><div class="wrap"><span>Prepared by Shaldan for ${s.name}</span><span>Prices valid for 30 days</span></div></footer>
${libs("../")}
<script>$("#shelf").innerHTML = ${JSON.stringify(P.shelf)}.map(id => '<div class="stage"><div class="p3d" data-id="' + id + '"></div></div>').join("");</script>
<script src="../../shared3d/viewer.js?v=3"></script><script src="../../shared3d/pdf.js?v=3"></script>
</body>
</html>
`);
}
// fill in phone numbers from each data file
import { readFileSync } from "node:fs";
for (const s of S) { const d = readFileSync(`preview/${s.slug}/assets/data.js`, "utf8"), wa = d.match(/wa: "(\d+)"/)[1], ph = d.match(/phone: "([\d ]+)"/)[1], f = `preview/${s.slug}/index.html`; writeFileSync(f, readFileSync(f, "utf8").replaceAll("__WA__", wa).replaceAll("__PHONE__", ph)); }
const ICON = { precisenailbar: ["#c0102b", "#fff", "P"], bodyandspiritgym: ["#14181a", "#8fdc4e", "B"], kingsandqueensgym: ["#d3121f", "#f2e500", "K"], happyvantage: ["#0b5fa5", "#fff", "H"] };
for (const [k, [b, f, l]] of Object.entries(ICON)) writeFileSync(`preview/${k}/assets/icon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${b}"/><text x="32" y="46" font-family="Arial" font-weight="900" font-size="40" text-anchor="middle" fill="${f}">${l}</text></svg>`);
console.log("built", S.map(s => s.slug).join(", "));
