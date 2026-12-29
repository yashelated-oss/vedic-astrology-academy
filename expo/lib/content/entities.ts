export type Graha = {
  id: string; name: string; en: string; sa: string; vara: string; rep: string; intro: string;
  rules: string[]; exalted?: string; fallen?: string; years: number;
};
export type Rashi = { id: string; name: string; en: string; sa: string; element: string; nature: string; lord: string; rep: string };
export type House = { n: number; name: string; rep: string; intro: string };
export type Nakshatra = { n: number; name: string; symbol: string; lord: string };

/** Weekday order for the first seven, as in the names of the days; then the two shadow grahas. */
export const grahas: Graha[] = [
  { id: "surya", name: "Surya", en: "the Sun", sa: "सूर्य", vara: "Ravivara", rep: "the self, the father and authority", intro: "Surya is the king of the chart. It shows your sense of self, your vitality, and how you stand in front of others.", rules: ["simha"], exalted: "mesha", fallen: "tula", years: 6 },
  { id: "chandra", name: "Chandra", en: "the Moon", sa: "चन्द्र", vara: "Somavara", rep: "the mind, feelings and the mother", intro: "Chandra is the mind. It moves fastest of all the grahas, just as moods do, so many readings start from the Moon.", rules: ["karka"], exalted: "vrishabha", fallen: "vrishchika", years: 10 },
  { id: "mangala", name: "Mangala", en: "Mars", sa: "मङ्गल", vara: "Mangalavara", rep: "courage, drive and siblings", intro: "Mangala is the commander. It shows where you act, compete and defend.", rules: ["mesha", "vrishchika"], exalted: "makara", fallen: "karka", years: 7 },
  { id: "budha", name: "Budha", en: "Mercury", sa: "बुध", vara: "Budhavara", rep: "speech, learning and trade", intro: "Budha is the quick young prince. It shows how you think, talk, count and bargain.", rules: ["mithuna", "kanya"], exalted: "kanya", fallen: "meena", years: 17 },
  { id: "guru", name: "Guru", en: "Jupiter", sa: "गुरु", vara: "Guruvara", rep: "wisdom, teachers and children", intro: "Guru means teacher. It is the most helpful graha, and shows where life grows and where you find guidance.", rules: ["dhanu", "meena"], exalted: "karka", fallen: "makara", years: 16 },
  { id: "shukra", name: "Shukra", en: "Venus", sa: "शुक्र", vara: "Shukravara", rep: "love, beauty and comfort", intro: "Shukra is the artist and the lover. It shows what you find beautiful and how you enjoy life with others.", rules: ["vrishabha", "tula"], exalted: "meena", fallen: "kanya", years: 20 },
  { id: "shani", name: "Shani", en: "Saturn", sa: "शनि", vara: "Shanivara", rep: "discipline, time and hard work", intro: "Shani moves slowly and asks for patience. It shows where results come late, but last.", rules: ["makara", "kumbha"], exalted: "tula", fallen: "mesha", years: 19 },
  { id: "rahu", name: "Rahu", en: "the north node", sa: "राहु", vara: "", rep: "ambition and hunger for the new", intro: "Rahu is a point in the sky, not a planet. In the story it is a serpent's head that swallows the Sun, which is how eclipses were explained.", rules: [], years: 18 },
  { id: "ketu", name: "Ketu", en: "the south node", sa: "केतु", vara: "", rep: "letting go and the spiritual path", intro: "Ketu is the serpent's tail, always exactly opposite Rahu. It shows what you have finished with and can release.", rules: [], years: 7 },
];

export const rashis: Rashi[] = [
  { id: "mesha", name: "Mesha", en: "Aries", sa: "मेष", element: "fire", nature: "movable", lord: "mangala", rep: "the ram" },
  { id: "vrishabha", name: "Vrishabha", en: "Taurus", sa: "वृषभ", element: "earth", nature: "fixed", lord: "shukra", rep: "the bull" },
  { id: "mithuna", name: "Mithuna", en: "Gemini", sa: "मिथुन", element: "air", nature: "dual", lord: "budha", rep: "the couple" },
  { id: "karka", name: "Karka", en: "Cancer", sa: "कर्क", element: "water", nature: "movable", lord: "chandra", rep: "the crab" },
  { id: "simha", name: "Simha", en: "Leo", sa: "सिंह", element: "fire", nature: "fixed", lord: "surya", rep: "the lion" },
  { id: "kanya", name: "Kanya", en: "Virgo", sa: "कन्या", element: "earth", nature: "dual", lord: "budha", rep: "the maiden" },
  { id: "tula", name: "Tula", en: "Libra", sa: "तुला", element: "air", nature: "movable", lord: "shukra", rep: "the scales" },
  { id: "vrishchika", name: "Vrishchika", en: "Scorpio", sa: "वृश्चिक", element: "water", nature: "fixed", lord: "mangala", rep: "the scorpion" },
  { id: "dhanu", name: "Dhanu", en: "Sagittarius", sa: "धनु", element: "fire", nature: "dual", lord: "guru", rep: "the bow" },
  { id: "makara", name: "Makara", en: "Capricorn", sa: "मकर", element: "earth", nature: "movable", lord: "shani", rep: "the sea creature" },
  { id: "kumbha", name: "Kumbha", en: "Aquarius", sa: "कुम्भ", element: "air", nature: "fixed", lord: "shani", rep: "the water pot" },
  { id: "meena", name: "Meena", en: "Pisces", sa: "मीन", element: "water", nature: "dual", lord: "guru", rep: "the two fish" },
];

const h = (n: number, name: string, rep: string, intro: string): House => ({ n, name, rep, intro });
export const houses: House[] = [
  h(1, "Tanu", "your body and self", "Tanu means body. How you look, your health, and how you meet the world."),
  h(2, "Dhana", "money, family and speech", "Dhana means wealth. What you save, the family you grew up in, and the words you use."),
  h(3, "Sahaja", "siblings, courage and effort", "Sahaja means born together. Brothers and sisters, short trips, and what you dare to try."),
  h(4, "Sukha", "home, mother and inner peace", "Sukha means happiness. Your home, your mother, land and vehicles."),
  h(5, "Putra", "children and creativity", "Putra means child. Children, study, romance and everything you create."),
  h(6, "Shatru", "illness, debts and rivals", "Shatru means enemy. The everyday problems you work through, and the strength you gain."),
  h(7, "Kalatra", "marriage and partners", "Kalatra means spouse. Marriage, business partners, and everyone you meet face to face."),
  h(8, "Ayu", "lifespan, secrets and sudden change", "Ayu means lifespan. Hidden things, inheritance, and the turns nobody plans."),
  h(9, "Dharma", "fortune, faith and teachers", "Dharma means right path. Luck, belief, higher learning and long journeys."),
  h(10, "Karma", "career and public standing", "Karma means action. Your work, your reputation, and what you are known for."),
  h(11, "Labha", "gains, friends and hopes", "Labha means gain. Income, circles of friends, and wishes that come true."),
  h(12, "Vyaya", "expenses, faraway places and release", "Vyaya means spending. What goes out: money, sleep, retreat, life abroad, and freedom at the end."),
];

const lords = ["ketu", "shukra", "surya", "chandra", "mangala", "rahu", "guru", "shani", "budha"];
export const dashaOrder = lords;
export const nakshatras: Nakshatra[] = (
  [
    ["Ashwini", "a horse's head"], ["Bharani", "the womb"], ["Krittika", "a blade"], ["Rohini", "an ox cart"], ["Mrigashira", "a deer's head"],
    ["Ardra", "a teardrop"], ["Punarvasu", "a quiver of arrows"], ["Pushya", "a cow's udder"], ["Ashlesha", "a coiled serpent"],
    ["Magha", "a royal throne"], ["Purva Phalguni", "the front legs of a bed"], ["Uttara Phalguni", "the back legs of a bed"], ["Hasta", "a hand"],
    ["Chitra", "a bright jewel"], ["Swati", "a young shoot in the wind"], ["Vishakha", "a decorated archway"], ["Anuradha", "a lotus"],
    ["Jyeshtha", "an earring"], ["Mula", "a bunch of roots"], ["Purva Ashadha", "a hand fan"], ["Uttara Ashadha", "an elephant's tusk"],
    ["Shravana", "an ear"], ["Dhanishta", "a drum"], ["Shatabhisha", "an empty circle"], ["Purva Bhadrapada", "the front of a funeral cot"],
    ["Uttara Bhadrapada", "the back of a funeral cot"], ["Revati", "a fish"],
  ] as const
).map(([name, symbol], i) => ({ n: i + 1, name, symbol, lord: lords[i % 9] }));

export const graha = (id: string) => grahas.find((g) => g.id === id)!;
export const rashi = (id: string) => rashis.find((r) => r.id === id)!;

/** Where a nakshatra begins, as "13°20′ Mesha". Each one is a 27th of the circle: 800 minutes of arc. */
export function nakshatraStart(n: number): string {
  const minutes = (n - 1) * 800;
  const inSign = minutes % 1800;
  return `${Math.floor(inSign / 60)}°${String(inSign % 60).padStart(2, "0")}′ ${rashis[Math.floor(minutes / 1800)].name}`;
}

export const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
/** The graha a day belongs to. `day` is Date.getDay(). */
export const dayLord = (day: number) => grahas[day];
