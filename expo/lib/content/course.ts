import { dashaOrder, graha, grahas, houses, nakshatras, rashi, rashis } from "./entities";

/** A picture: "surya", "mesha", "gaju", or "h7" for house 7 marked in the chart. */
export type Art = string;
/** In every question the first option is the right one; the lesson shuffles them. */
export type Step =
  | { t: "teach"; title: string; body: string; sa?: string; art?: Art }
  | { t: "choice"; q: string; options: string[]; why: string; art?: Art }
  | { t: "pics"; q: string; options: Art[]; why: string }
  | { t: "match"; q: string; pairs: [string, string][] }
  | { t: "order"; q: string; items: string[]; why: string }
  | { t: "house"; q: string; n: number; why: string };
export type Lesson = { id: string; title: string; about: string; art: Art; steps: Step[] };
export type Chapter = { n: number; title: string; lessons: Lesson[] };

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const teach = (title: string, body: string, art?: Art, sa?: string): Step => ({ t: "teach", title, body, art, sa });
const ask = (q: string, options: string[], why: string, art?: Art): Step => ({ t: "choice", q, options, why, art });
const order = (q: string, items: string[], why: string): Step => ({ t: "order", q, items, why });
const match = (q: string, pairs: [string, string][]): Step => ({ t: "match", q, pairs });

/** Three others from the same list, always the same three for the same item. */
function others<T>(list: T[], at: number): T[] {
  return [2, 4, 5].map((k) => list[(at + k) % list.length]);
}
const G = (id: string) => grahas.findIndex((g) => g.id === id);
const R = (id: string) => rashis.findIndex((r) => r.id === id);

const tG = (id: string): Step => { const g = graha(id); return teach(`${g.name} is ${g.en}`, g.intro, id, g.sa); };
const qG = (id: string): Step => { const g = graha(id); return ask(`Which graha stands for ${g.rep}?`, [g, ...others(grahas, G(id))].map((x) => x.name), `${g.name}, ${g.en}, stands for ${g.rep}.`); };
const pG = (id: string): Step => { const g = graha(id); return { t: "pics", q: `Tap ${g.name}`, options: [g, ...others(grahas, G(id))].map((x) => x.id), why: `This is ${g.name}, ${g.en}.` }; };
const nG = (id: string): Step => { const g = graha(id); return ask("Who is this?", [g, ...others(grahas, G(id))].map((x) => x.name), `This is ${g.name}, ${g.en}.`, id); };
const mG = (...ids: string[]): Step => match("Match each graha to its English name", ids.map((id) => [graha(id).name, cap(graha(id).en)]));
const tR = (id: string, extra: string): Step => { const r = rashi(id); return teach(`${r.name} is ${r.en}`, `${cap(r.rep)}. A ${r.element} sign. ${extra}`, id, r.sa); };
const pR = (id: string): Step => { const r = rashi(id); return { t: "pics", q: `Tap ${r.name}`, options: [r, ...others(rashis, R(id))].map((x) => x.id), why: `${r.name} is ${r.rep}, ${r.en} in English.` }; };
const nR = (id: string): Step => { const r = rashi(id); return ask("Which sign is this?", [r, ...others(rashis, R(id))].map((x) => x.name), `This is ${r.name}, ${r.rep}.`, id); };
const mR = (...ids: string[]): Step => match("Match each rashi to its English name", ids.map((id) => [rashi(id).name, rashi(id).en]));
const lR = (id: string): Step => { const r = rashi(id), g = graha(r.lord); return ask(`Which graha rules ${r.name}?`, [g, ...others(grahas.slice(0, 7), G(g.id))].map((x) => x.name), `${g.name} rules ${r.name}.`, id); };
const eG = (id: string): Step => { const g = graha(id), r = rashi(g.exalted!); return ask(`In which sign is ${g.name} at its strongest?`, [r, ...others(rashis, R(r.id))].map((x) => x.name), `${g.name} is exalted, or strongest, in ${r.name}.`, id); };
const tH = (n: number): Step => { const x = houses[n - 1]; return teach(`House ${n} is ${x.name}`, x.intro, `h${n}`); };
const qH = (n: number): Step => { const x = houses[n - 1]; return ask(`Which house is about ${x.rep}?`, [x, ...others(houses, n - 1)].map((y) => `House ${y.n}`), `House ${n}, ${x.name}, is about ${x.rep}.`); };
const cH = (n: number): Step => ({ t: "house", q: `Tap house ${n} in the chart`, n, why: `This is house ${n}, ${houses[n - 1].name}. Count anticlockwise from the top middle.` });
const mH = (...ns: number[]): Step => match("Match each house to what it covers", ns.map((n) => [`House ${n}`, cap(houses[n - 1].rep.split(/,| and /)[0])]));
const sN = (n: number): Step => { const x = nakshatras[n - 1]; return ask(`What is the symbol of ${x.name}?`, [x, ...others(nakshatras, n - 1)].map((y) => cap(y.symbol)), `The symbol of ${x.name} is ${x.symbol}.`); };

const L = (id: string, title: string, about: string, art: Art, steps: Step[]): Lesson => ({ id, title, about, art, steps });

export const chapters: Chapter[] = [
  { n: 1, title: "First light", lessons: [
    L("1a", "What is Jyotish?", "The name and the idea", "gaju", [
      teach("Namaste, I'm Gaju", "I'll walk with you. Vedic astrology is called Jyotish, from jyoti, which means light. It is a tradition from India that reads the sky at the moment of birth.", "gaju", "ज्योतिष"),
      ask("What does the word jyoti mean?", ["Light", "Star", "Fate", "Wheel"], "Jyoti means light. Jyotish is the study of the lights in the sky."),
      teach("Three things to learn", "Grahas are the nine planets. Rashis are the twelve signs. Bhavas are the twelve houses, the areas of life. Everything else is built from these.", "surya"),
      match("Match each word to its meaning", [["Graha", "Planet"], ["Rashi", "Sign"], ["Bhava", "House"], ["Jyoti", "Light"]]),
      ask("How many grahas are there?", ["Nine", "Seven", "Ten", "Twelve"], "Nine: the Sun, the Moon, five planets and two shadow points."),
      teach("A tradition, not a science", "Jyotish is a way of telling stories about character and timing. Enjoy it with curiosity, and don't use it for medical, legal or money decisions.", "guru"),
      ask("What are bhavas?", ["Areas of life", "Planets", "Star clusters", "Days of the week"], "Bhavas are houses. Each one covers an area of life."),
    ]),
    L("1b", "Two zodiacs", "Why your sign may change", "chandra", [
      teach("Measured from the stars", "Western astrology starts the zodiac at the spring equinox. Jyotish starts it from the fixed stars. This star-based zodiac is called sidereal."),
      ask("What does Jyotish measure the zodiac from?", ["The fixed stars", "The spring equinox", "The new year", "The full moon"], "Jyotish uses the sidereal zodiac, tied to the fixed stars."),
      teach("The gap is ayanamsa", "The two zodiacs have drifted apart by about 24 degrees. That gap is called the ayanamsa. It is why your Jyotish sign is often one sign earlier.", undefined, "अयनांश"),
      ask("About how large is the gap today?", ["24 degrees", "2 degrees", "90 degrees", "180 degrees"], "About 24 degrees, most of one 30-degree sign."),
      ask("Your Western Sun sign is Taurus, on the 10th degree. What is it in Jyotish?", ["Aries", "Taurus", "Gemini", "Leo"], "Move back about 24 degrees and you land in Aries, called Mesha."),
      match("Match each word to its meaning", [["Sidereal", "Star-based"], ["Ayanamsa", "The gap"], ["Rashi", "Sign"], ["Graha", "Planet"]]),
    ]),
  ] },
  { n: 2, title: "Sun and Moon", lessons: [
    L("2a", "Surya", "The king of the chart", "surya", [
      tG("surya"), nG("surya"), qG("surya"),
      teach("Sunday is Ravivara", "Ravi is another name for the Sun, and vara means day. Each of the seven visible grahas has its own weekday.", "surya", "रविवार"),
      ask("Which day belongs to Surya?", ["Sunday", "Monday", "Thursday", "Saturday"], "Ravivara, Sunday, is the Sun's day."),
      ask("What does vara mean?", ["Day", "Planet", "King", "House"], "Vara means day, as in Ravivara."),
      pG("surya"),
    ]),
    L("2b", "Chandra", "The mind that moves", "chandra", [
      tG("chandra"), pG("chandra"), qG("chandra"),
      teach("Your Moon sign matters most", "In Jyotish, when someone asks for your rashi they usually mean the sign the Moon was in when you were born.", "chandra", "राशि"),
      ask("When an astrologer asks for your rashi, which graha do they mean?", ["Chandra", "Surya", "Shani", "Mangala"], "Your rashi usually means your Moon sign."),
      ask("Which graha moves fastest?", ["Chandra", "Shani", "Guru", "Surya"], "The Moon crosses a sign in about two and a quarter days."),
      match("Match each graha", [["Surya", "The self"], ["Chandra", "The mind"], ["Ravivara", "Sunday"], ["Somavara", "Monday"]]),
    ]),
  ] },
  { n: 3, title: "The four bright planets", lessons: [
    L("3a", "Mangala and Budha", "The commander and the prince", "mangala", [
      tG("mangala"), nG("mangala"), tG("budha"), pG("budha"), qG("mangala"), qG("budha"), mG("surya", "chandra", "mangala", "budha"),
    ]),
    L("3b", "Guru and Shukra", "The teacher and the artist", "guru", [
      tG("guru"), pG("guru"), tG("shukra"), nG("shukra"), qG("guru"), qG("shukra"),
      ask("Which day is Guruvara?", ["Thursday", "Tuesday", "Friday", "Sunday"], "Guruvara is Guru's day, Thursday."),
      mG("guru", "shukra", "budha", "mangala"),
    ]),
  ] },
  { n: 4, title: "The slow and the shadowy", lessons: [
    L("4a", "Shani", "Patience pays", "shani", [
      tG("shani"), nG("shani"), qG("shani"),
      ask("How long does Shani stay in one sign?", ["About two and a half years", "About a month", "About two days", "About twelve years"], "Shani is the slowest visible graha: around 30 years for the whole circle."),
      order("Put the weekdays' grahas in order, from Sunday", ["Surya", "Chandra", "Mangala", "Budha"], "Sunday Surya, Monday Chandra, Tuesday Mangala, Wednesday Budha."),
      order("And from Wednesday", ["Budha", "Guru", "Shukra", "Shani"], "Wednesday Budha, Thursday Guru, Friday Shukra, Saturday Shani."),
    ]),
    L("4b", "Rahu and Ketu", "The serpent of eclipses", "rahu", [
      tG("rahu"), pG("rahu"), tG("ketu"), nG("ketu"),
      ask("Where is Ketu, seen from Rahu?", ["Exactly opposite", "Right beside it", "One sign ahead", "It changes daily"], "Head and tail are always 180 degrees apart."),
      ask("What are Rahu and Ketu in the sky?", ["Points where the Moon's path crosses the Sun's", "Two small planets", "Two bright stars", "Moons of Saturn"], "They are the lunar nodes, which is why eclipses happen near them."),
      qG("rahu"), qG("ketu"),
    ]),
  ] },
  { n: 5, title: "Signs, from ram to maiden", lessons: [
    L("5a", "Mesha, Vrishabha, Mithuna", "The ram, the bull, the couple", "mesha", [
      teach("Twelve equal signs", "The sky's circle is 360 degrees. Each rashi takes 30 of them.", undefined, "राशि"),
      tR("mesha", "Bold and first off the mark."), pR("mesha"), tR("vrishabha", "Steady, and fond of comfort."), nR("vrishabha"), tR("mithuna", "Curious and talkative."), pR("mithuna"),
      ask("How wide is each rashi?", ["30 degrees", "12 degrees", "27 degrees", "45 degrees"], "360 degrees divided by 12 is 30."),
      mR("mesha", "vrishabha", "mithuna"),
    ]),
    L("5b", "Karka, Simha, Kanya", "The crab, the lion, the maiden", "simha", [
      tR("karka", "Caring and protective."), nR("karka"), tR("simha", "Proud and generous."), pR("simha"), tR("kanya", "Careful and precise."), pR("kanya"),
      order("Put the signs in order", ["Mesha", "Vrishabha", "Mithuna", "Karka"], "Mesha, Vrishabha, Mithuna, Karka: the first four."),
      mR("karka", "simha", "kanya", "mesha"),
    ]),
  ] },
  { n: 6, title: "Signs, from scales to fish", lessons: [
    L("6a", "Tula, Vrishchika, Dhanu", "The scales, the scorpion, the bow", "vrishchika", [
      tR("tula", "Fair, and good with people."), pR("tula"), tR("vrishchika", "Intense and private."), nR("vrishchika"), tR("dhanu", "Honest and always aiming further."), pR("dhanu"),
      mR("tula", "vrishchika", "dhanu", "kanya"),
    ]),
    L("6b", "Makara, Kumbha, Meena", "The sea creature, the pot, the fish", "makara", [
      tR("makara", "Practical and patient."), pR("makara"), tR("kumbha", "Independent, and thinks of the group."), nR("kumbha"), tR("meena", "Dreamy and kind."), nR("meena"),
      order("Put the last four signs in order", ["Dhanu", "Makara", "Kumbha", "Meena"], "Dhanu, Makara, Kumbha, Meena close the circle."),
      ask("Which of these is a fire sign?", ["Dhanu", "Makara", "Kumbha", "Meena"], "The fire signs are Mesha, Simha and Dhanu."),
      ask("Which of these is a water sign?", ["Meena", "Mesha", "Tula", "Kanya"], "The water signs are Karka, Vrishchika and Meena."),
    ]),
  ] },
  { n: 7, title: "Who rules what", lessons: [
    L("7a", "Lords of the signs", "Every sign has an owner", "surya", [
      teach("Every rashi has a lord", "The Sun and Moon own one sign each. The other five planets own two each. A graha in its own sign is at home."),
      teach("The two royal signs", "Surya rules Simha, the lion. Chandra rules Karka, the crab, right next door.", "simha"),
      lR("simha"), lR("karka"),
      teach("Then outward, in pairs", "Budha has Mithuna and Kanya. Shukra has Vrishabha and Tula. Mangala has Mesha and Vrishchika. Guru has Dhanu and Meena. Shani has Makara and Kumbha."),
      lR("mesha"), lR("tula"), lR("kumbha"),
      match("Match each sign to its lord", [["Simha", "Surya"], ["Karka", "Chandra"], ["Dhanu", "Guru"], ["Kanya", "Budha"]]),
    ]),
    L("7b", "High and low", "Where grahas shine or struggle", "guru", [
      teach("Exalted means at its best", "Each graha has one sign where it is treated as an honoured guest. This is called uccha, or exalted.", "surya", "उच्च"),
      eG("surya"), eG("chandra"), eG("guru"),
      teach("And one where it struggles", "The sign exactly opposite is neecha, or debilitated. The graha has to work harder there.", "shani", "नीच"),
      ask("Shani is exalted in Tula. Where does it struggle?", ["Mesha", "Karka", "Kumbha", "Dhanu"], "Mesha is exactly opposite Tula."),
      ask("What does uccha mean?", ["Exalted", "At home", "Hidden", "Opposite"], "Uccha means high, or exalted."),
      eG("shukra"),
    ]),
  ] },
  { n: 8, title: "Houses one to six", lessons: [
    L("8a", "Self, wealth, courage", "The first three houses", "h1", [
      teach("The birth chart is a kundli", "In the North Indian drawing, the house at the top middle is always house 1. Count the rest anticlockwise.", "h1", "कुण्डली"),
      cH(1), tH(1), tH(2), cH(2), tH(3), qH(3), qH(2), cH(3), mH(1, 2, 3),
    ]),
    L("8b", "Home, children, rivals", "Houses four, five and six", "h4", [
      tH(4), cH(4), qH(4), tH(5), qH(5), tH(6), cH(6), qH(6), mH(3, 4, 5, 6),
    ]),
  ] },
  { n: 9, title: "Houses seven to twelve", lessons: [
    L("9a", "Partners, change, fortune", "Houses seven, eight and nine", "h7", [
      tH(7), cH(7), qH(7), tH(8), qH(8), tH(9), cH(9), qH(9), mH(6, 7, 8, 9),
    ]),
    L("9b", "Work, gains, release", "The last three houses", "h10", [
      tH(10), cH(10), qH(10), tH(11), qH(11), tH(12), cH(12), qH(12), mH(9, 10, 11, 12),
    ]),
  ] },
  { n: 10, title: "Reading the chart", lessons: [
    L("10a", "Lagna, the rising sign", "Where a reading starts", "h1", [
      teach("The lagna sets the chart", "The lagna is the sign rising in the east at birth. It becomes house 1, and the other signs follow.", "h1", "लग्न"),
      ask("What is the lagna?", ["The sign rising in the east at birth", "The sign of the Moon", "The brightest graha", "The last house"], "The lagna is the rising sign. It becomes house 1."),
      ask("Why does birth time matter so much?", ["The rising sign changes about every two hours", "The Sun changes sign daily", "Grahas stop at night", "Houses follow the clock"], "All twelve signs rise in a day, so each takes about two hours."),
      teach("Numbers name the signs", "In a North Indian chart the small numbers are signs, not houses. 1 is Mesha, 2 is Vrishabha, up to 12 for Meena."),
      ask("You see the number 5 in house 1. What is the lagna?", ["Simha", "Mesha", "Makara", "Kanya"], "Sign number 5 is Simha."),
      ask("If Simha is house 1, which sign is house 2?", ["Kanya", "Karka", "Tula", "Meena"], "Signs follow in order. After Simha comes Kanya."),
      cH(1),
    ]),
    L("10b", "Drishti, the glance", "How grahas look across", "mangala", [
      teach("Every graha looks across", "Drishti means glance. Every graha looks at the seventh house from itself, straight across the chart.", "h7", "दृष्टि"),
      { t: "house", q: "Surya sits in house 1. Tap the house it looks at", n: 7, why: "Straight across from house 1 is house 7." },
      { t: "house", q: "Chandra sits in house 4. Tap the house it looks at", n: 10, why: "Count seven from house 4, counting it as one: house 10." },
      teach("Three grahas see more", "Mangala also looks at the 4th and 8th from itself, Guru at the 5th and 9th, Shani at the 3rd and 10th.", "guru"),
      match("Match each graha to its extra glances", [["Mangala", "4th and 8th"], ["Guru", "5th and 9th"], ["Shani", "3rd and 10th"]]),
      ask("Which graha looks at the 5th and 9th from itself?", ["Guru", "Shani", "Shukra", "Budha"], "Guru blesses the 5th and 9th."),
    ]),
  ] },
  { n: 11, title: "The Moon's 27 stars", lessons: [
    L("11a", "What is a nakshatra?", "The Moon's nightly homes", "chandra", [
      teach("Twenty-seven stops", "The Moon circles the sky in about 27 days. The sky is split into 27 nakshatras, about one for each night.", "chandra", "नक्षत्र"),
      ask("How many nakshatras are there?", ["27", "12", "9", "108"], "Twenty-seven, about one per night of the Moon's trip."),
      teach("The first three", "Ashwini, a horse's head. Bharani, the womb. Krittika, a blade. Each nakshatra has a symbol that hints at its character."),
      sN(1), sN(3), order("Put the first three in order", ["Ashwini", "Bharani", "Krittika"], "Ashwini, Bharani, Krittika."),
      ask("What is your birth star?", ["The nakshatra the Moon was in", "The brightest star at birth", "Your Sun sign", "Your lagna"], "Your janma nakshatra, or birth star, is where the Moon was."),
    ]),
    L("11b", "Stars and quarters", "Padas and symbols", "chandra", [
      teach("Four quarters each", "Every nakshatra has four padas, or steps. 27 times 4 makes 108, a number you will meet everywhere in Indian tradition.", undefined, "पाद"),
      ask("How many padas are there in all?", ["108", "27", "36", "48"], "27 nakshatras with 4 padas each make 108."),
      teach("Four well-known stars", "Rohini, an ox cart, is the Moon's favourite. Pushya is seen as very nourishing. Magha is a throne. Revati, a fish, is the last."),
      sN(4), sN(10), sN(27),
      match("Match each star to its symbol", [["Ashwini", "Horse's head"], ["Magha", "Throne"], ["Hasta", "Hand"], ["Revati", "Fish"]]),
    ]),
  ] },
  { n: 12, title: "Time and the whole picture", lessons: [
    L("12a", "Dasha, the periods", "Whose turn is it?", "shani", [
      teach("Life in chapters", "A dasha is a stretch of years led by one graha. In the most used system, Vimshottari, all nine add up to 120 years.", "shani", "दशा"),
      ask("How long is a full Vimshottari cycle?", ["120 years", "12 years", "27 years", "60 years"], "All nine dashas together last 120 years."),
      teach("The birth star decides who starts", "Your first dasha belongs to the lord of the nakshatra the Moon was in. Then the order never changes."),
      ask("What decides your first dasha?", ["Your birth star", "Your weekday", "Your lagna", "Your Sun sign"], "The lord of your birth star leads the first dasha."),
      order("Put the first four dashas in order", dashaOrder.slice(0, 4).map((id) => graha(id).name), "Ketu, Shukra, Surya, Chandra, and so on."),
      ask("Which dasha is the longest?", ["Shukra, 20 years", "Surya, 6 years", "Ketu, 7 years", "Chandra, 10 years"], "Shukra leads for 20 years, the longest of the nine."),
    ]),
    L("12b", "Your first reading", "Putting it all together", "gaju", [
      teach("Graha, rashi, bhava", "Who is acting, in what style, and in which part of life. Every reading starts with that sentence.", "gaju"),
      ask("Which part tells you the area of life?", ["Bhava, the house", "Rashi, the sign", "Graha, the planet", "Dasha, the period"], "The house shows where in life it happens."),
      teach("An example", "Shukra in Tula in house 7. Love and beauty, in its own fair-minded sign, in the house of marriage.", "shukra"),
      ask("Why is Shukra comfortable in Tula?", ["It rules Tula", "It is debilitated there", "Tula is a fire sign", "It is opposite Rahu"], "Shukra is the lord of Tula, so it is at home."),
      ask("Guru in house 5 most likely speaks of what?", ["Wisdom with children and study", "Quarrels with rivals", "Sudden loss", "Hidden debts"], "Guru brings wisdom and growth. House 5 is children, study and creativity."),
      ask("Mangala exalted in house 10. What would you say?", ["Drive that shows in the career", "A quiet home life", "Trouble with speech", "Love of sleep"], "Strong Mangala is drive. House 10 is career."),
      { t: "house", q: "Someone asks about their career. Tap the house you look at first", n: 10, why: "House 10, Karma, is work and reputation." },
    ]),
  ] },
];

export const lessons: Lesson[] = chapters.flatMap((c) => c.lessons);
export const lessonById = (id: string) => lessons.find((l) => l.id === id);
export const chapterOf = (id: string) => chapters.find((c) => c.lessons.some((l) => l.id === id));

export type Topic = "grahas" | "rashis" | "houses" | "stars";
/** Eight questions on one topic. `rand` returns 0 to 1. */
export function drill(topic: Topic, rand: () => number): Step[] {
  const pool: Step[] =
    topic === "grahas" ? grahas.flatMap((g) => [qG(g.id), nG(g.id), pG(g.id)])
    : topic === "rashis" ? rashis.flatMap((r) => [nR(r.id), pR(r.id), lR(r.id)])
    : topic === "houses" ? houses.flatMap((x) => [qH(x.n), cH(x.n)])
    : nakshatras.map((x) => sN(x.n));
  return shuffle(pool, rand).slice(0, 8);
}

export function shuffle<T>(list: readonly T[], rand: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** A small repeatable random source, so a question keeps its order of options. */
export function seeded(seed: string): () => number {
  let s = 7;
  for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
