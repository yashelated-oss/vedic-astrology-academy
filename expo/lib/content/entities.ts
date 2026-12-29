export type Graha = {
  id: string; name: string; en: string; sa: string; vara: string; rep: string; intro: string;
  /** The story told about it, how it behaves in a chart, its temperament, its guna and what it stands for in every chart. */
  tale: string; acts: string; nature: string; guna: string; karaka: string;
  rules: string[]; exalted?: string; fallen?: string; years: number;
};
export type Rashi = { id: string; name: string; en: string; sa: string; element: string; nature: string; lord: string; rep: string; intro: string };
export type House = { n: number; name: string; rep: string; intro: string };
export type Nakshatra = { n: number; name: string; symbol: string; lord: string };

/** Weekday order for the first seven, as in the names of the days; then the two shadow grahas. */
export const grahas: Graha[] = [
  { id: "surya", name: "Surya", en: "the Sun", sa: "सूर्य", vara: "Ravivara", rep: "the self, the father and authority", intro: "Surya is the king of the chart. It shows your sense of self, your vitality, and how you stand in front of others.", tale: "Surya crosses the sky in a chariot drawn by seven horses, one for each day of the week. His light is so fierce that his wife Sanjna once left her shadow, Chhaya, in her place. Shani is the son of that shadow.", acts: "Whatever house Surya sits in, you want to be seen and respected there. But the Sun burns as well as lights: it can dry out the gentler matters of the house it occupies.", nature: "Mildly harsh: it burns as well as lights", guna: "Sattva, clarity", karaka: "The soul and the father", rules: ["simha"], exalted: "mesha", fallen: "tula", years: 6 },
  { id: "chandra", name: "Chandra", en: "the Moon", sa: "चन्द्र", vara: "Somavara", rep: "the mind, feelings and the mother", intro: "Chandra is the mind. It moves fastest of all the grahas, just as moods do, so many readings start from the Moon.", tale: "Chandra married the 27 daughters of Daksha, who are the 27 nakshatras, the Moon's stars, but he loved only Rohini. Daksha cursed him to waste away. Shiva softened the curse, so the Moon fades for two weeks and then grows back.", acts: "A bright, growing Moon is gentle and giving. A dark Moon close to the new moon is weak, and the mind feels less settled.", nature: "Gentle when bright, weak when dark", guna: "Sattva, clarity", karaka: "The mind and the mother", rules: ["karka"], exalted: "vrishabha", fallen: "vrishchika", years: 10 },
  { id: "mangala", name: "Mangala", en: "Mars", sa: "मङ्गल", vara: "Mangalavara", rep: "courage, drive and siblings", intro: "Mangala is the commander. It shows where you act, compete and defend.", tale: "Mangala is called Bhauma, son of Bhumi, the Earth. Red as fresh soil and raised as a warrior, he became commander of the army of the devas, the gods.", acts: "Mangala gives heat and speed. Well placed it is the surgeon, the athlete, the protector. Badly placed, the same fire turns into quarrels and haste.", nature: "Harsh: it gives through struggle", guna: "Tamas, inertia", karaka: "Younger siblings, courage and land", rules: ["mesha", "vrishchika"], exalted: "makara", fallen: "karka", years: 7 },
  { id: "budha", name: "Budha", en: "Mercury", sa: "बुध", vara: "Budhavara", rep: "speech, learning and trade", intro: "Budha is the quick young prince. It shows how you think, talk, count and bargain.", tale: "Budha is the child of Chandra and Tara, who was the wife of Guru. Guru raised the brilliant boy anyway. That is why Budha is clever, youthful, and never quite at ease with the Moon.", acts: "Budha is a mirror. Sitting with gentle grahas it turns gentle, with harsh ones it turns sharp. Always check its company.", nature: "Takes on the nature of its company", guna: "Rajas, desire", karaka: "Speech, intellect and trade", rules: ["mithuna", "kanya"], exalted: "kanya", fallen: "meena", years: 17 },
  { id: "guru", name: "Guru", en: "Jupiter", sa: "गुरु", vara: "Guruvara", rep: "wisdom, teachers and children", intro: "Guru means teacher. It is the most helpful graha, and shows where life grows and where you find guidance.", tale: "Guru is Brihaspati, priest and teacher of the devas, the gods. When the gods are lost, they go to him for counsel.", acts: "Guru expands whatever it touches and protects whatever it looks at. Its glance is said to be like nectar, even in a difficult chart.", nature: "The gentlest and most helpful graha", guna: "Sattva, clarity", karaka: "Children, wisdom and wealth", rules: ["dhanu", "meena"], exalted: "karka", fallen: "makara", years: 16 },
  { id: "shukra", name: "Shukra", en: "Venus", sa: "शुक्र", vara: "Shukravara", rep: "love, beauty and comfort", intro: "Shukra is the artist and the lover. It shows what you find beautiful and how you enjoy life with others.", tale: "Shukra is Shukracharya, teacher of the asuras, the rivals of the gods. He alone knew Sanjivani, the secret that revives the dead, so his side could never be finished off.", acts: "Shukra brings charm, taste and the power to renew. It refines the house it sits in. Too much of it brings indulgence.", nature: "Gentle: it gives easily", guna: "Rajas, desire", karaka: "Marriage, the arts and comforts", rules: ["vrishabha", "tula"], exalted: "meena", fallen: "kanya", years: 20 },
  { id: "shani", name: "Shani", en: "Saturn", sa: "शनि", vara: "Shanivara", rep: "discipline, time and hard work", intro: "Shani moves slowly and asks for patience. It shows where results come late, but last.", tale: "Shani is the son of Surya and Chhaya, the shadow. He was born dark and walks with a limp, so he is called Shanaishchara, the slow mover. Father and son have never got on.", acts: "Shani delays, strips away and tests. What survives his test is real. He rewards the humble and the hard-working, late in life.", nature: "The harshest graha, and the great teacher", guna: "Tamas, inertia", karaka: "Long life, sorrow, service and discipline", rules: ["makara", "kumbha"], exalted: "tula", fallen: "mesha", years: 19 },
  { id: "rahu", name: "Rahu", en: "the north node", sa: "राहु", vara: "", rep: "ambition and hunger for the new", intro: "Rahu is a point in the sky, not a planet. In the story it is a serpent's head that swallows the Sun, which is how eclipses were explained.", tale: "When the gods churned the ocean for amrita, the nectar of immortality, the asura Svarbhanu slipped into their line and drank. The Sun and Moon spotted him, and Vishnu cut off his head. But the nectar had passed his throat, so the head lives on as Rahu.", acts: "Rahu is a head with no body: it craves and is never full. It magnifies the house it sits in, brings foreign things and sudden rise, and clouds judgement like smoke.", nature: "Harsh. Said to act like Shani", guna: "Tamas, inertia", karaka: "Obsession, foreign things and illusion", rules: [], years: 18 },
  { id: "ketu", name: "Ketu", en: "the south node", sa: "केतु", vara: "", rep: "letting go and the spiritual path", intro: "Ketu is the serpent's tail, always exactly opposite Rahu. It shows what you have finished with and can release.", tale: "Ketu is the body Svarbhanu left behind. Together the two halves chase the Sun and Moon who betrayed them, and swallow them for a while. That is an eclipse.", acts: "Ketu is a body with no head: it acts on instinct and wants nothing. It cuts you loose from the house it sits in, which hurts in worldly matters and helps in spiritual ones.", nature: "Harsh. Said to act like Mangala", guna: "Tamas, inertia", karaka: "Liberation, detachment and intuition", rules: [], years: 7 },
];

export const rashis: Rashi[] = [
  { id: "mesha", name: "Mesha", en: "Aries", sa: "मेष", element: "fire", nature: "movable", lord: "mangala", rep: "the ram", intro: "The ram charges head first. Mesha is a fire sign ruled by Mangala, the commander: bold, quick to start and quick to anger, better at beginnings than endings." },
  { id: "vrishabha", name: "Vrishabha", en: "Taurus", sa: "वृषभ", element: "earth", nature: "fixed", lord: "shukra", rep: "the bull", intro: "The bull grazes and will not be hurried. Vrishabha is an earth sign ruled by Shukra: steady, sensual, fond of food, music and things that last." },
  { id: "mithuna", name: "Mithuna", en: "Gemini", sa: "मिथुन", element: "air", nature: "dual", lord: "budha", rep: "the couple", intro: "A couple, one holding a lute and one a mace. Mithuna is an air sign ruled by Budha: curious, talkative, happiest with two things going at once." },
  { id: "karka", name: "Karka", en: "Cancer", sa: "कर्क", element: "water", nature: "movable", lord: "chandra", rep: "the crab", intro: "The crab carries its home on its back. Karka is a water sign ruled by Chandra: caring, protective, and moody as the tides." },
  { id: "simha", name: "Simha", en: "Leo", sa: "सिंह", element: "fire", nature: "fixed", lord: "surya", rep: "the lion", intro: "The lion rules without having to roar. Simha is a fire sign ruled by Surya, the king: proud, warm, generous, and hurt when it is ignored." },
  { id: "kanya", name: "Kanya", en: "Virgo", sa: "कन्या", element: "earth", nature: "dual", lord: "budha", rep: "the maiden", intro: "A maiden in a boat, holding grain and a lamp. Kanya is an earth sign ruled by Budha: careful, skilled, always sorting the useful from the useless." },
  { id: "tula", name: "Tula", en: "Libra", sa: "तुला", element: "air", nature: "movable", lord: "shukra", rep: "the scales", intro: "A merchant's scales in the marketplace. Tula is an air sign ruled by Shukra: fair, charming, forever weighing one side against the other." },
  { id: "vrishchika", name: "Vrishchika", en: "Scorpio", sa: "वृश्चिक", element: "water", nature: "fixed", lord: "mangala", rep: "the scorpion", intro: "The scorpion lives in a hole and strikes only when cornered. Vrishchika is a water sign ruled by Mangala: intense, private, loyal, unafraid of the dark." },
  { id: "dhanu", name: "Dhanu", en: "Sagittarius", sa: "धनु", element: "fire", nature: "dual", lord: "guru", rep: "the bow", intro: "An archer who is half horse. Dhanu is a fire sign ruled by Guru, the teacher: honest, principled, always aiming at something far away." },
  { id: "makara", name: "Makara", en: "Capricorn", sa: "मकर", element: "earth", nature: "movable", lord: "shani", rep: "the sea creature", intro: "A sea creature with a deer's head and a crocodile's body. Makara is an earth sign ruled by Shani: practical, patient, climbing slowly and surely." },
  { id: "kumbha", name: "Kumbha", en: "Aquarius", sa: "कुम्भ", element: "air", nature: "fixed", lord: "shani", rep: "the water pot", intro: "A man carrying a pot of water for others. Kumbha is an air sign ruled by Shani: independent, thoughtful, working for the group more than for himself." },
  { id: "meena", name: "Meena", en: "Pisces", sa: "मीन", element: "water", nature: "dual", lord: "guru", rep: "the two fish", intro: "Two fish swimming in a circle, head to tail. Meena is a water sign ruled by Guru: dreamy, kind, with one fin already in another world." },
];

const h = (n: number, name: string, rep: string, intro: string): House => ({ n, name, rep, intro });
export const houses: House[] = [
  h(1, "Tanu", "your body and self", "Tanu means body. The first house is you: your body, your nature, and the way life greets you. Its lord is the captain of the whole chart."),
  h(2, "Dhana", "money, family and speech", "Dhana means wealth. What you store up: savings, food, the family you were born into, and speech, since words are the first thing you were fed."),
  h(3, "Sahaja", "siblings, courage and effort", "Sahaja means born together. Younger brothers and sisters, your own two hands, short trips, and the courage to try."),
  h(4, "Sukha", "home, mother and inner peace", "Sukha means happiness. The roots of the chart: mother, home, land, vehicles, and the peace you feel when the door is shut."),
  h(5, "Putra", "children and creativity", "Putra means child. Whatever you bring into the world: children, ideas, romance. Also the merit you carry from before."),
  h(6, "Shatru", "illness, debts and rivals", "Shatru means enemy. Illness, debts, rivals and the daily grind. A house of struggle that also shows the strength struggle builds."),
  h(7, "Kalatra", "marriage and partners", "Kalatra means spouse. Straight across from you stands the other: husband or wife, business partners, the public."),
  h(8, "Ayu", "lifespan, secrets and sudden change", "Ayu means lifespan. What is hidden and cannot be controlled: sudden turns, inheritance, secrets, and the occult, Jyotish included."),
  h(9, "Dharma", "fortune, faith and teachers", "Dharma means the right path. The most fortunate house: luck, faith, the father, teachers, and long journeys."),
  h(10, "Karma", "career and public standing", "Karma means action. The top of the sky at birth: your work, your standing, and what the world will know you for."),
  h(11, "Labha", "gains, friends and hopes", "Labha means gain. What comes back to you: income, elder siblings, friends, and wishes fulfilled."),
  h(12, "Vyaya", "expenses, faraway places and release", "Vyaya means spending. What leaves: money, sleep, ties to home. Faraway lands, hospitals and ashrams, and finally release."),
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
