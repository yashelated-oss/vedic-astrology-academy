import { dashaOrder, graha, grahas, houses, nakshatras, rashi, rashis } from "./entities";

/** A picture: "surya", "mesha", "gaju", or "h7" for house 7 marked in the chart. */
export type Art = string;
/** In every question the first option is the right one; the lesson shuffles them. */
export type Step =
  | { t: "teach"; title: string; body: string; sa?: string; art?: Art; story?: boolean }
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
const tR = (id: string): Step => { const r = rashi(id); return teach(`${r.name} is ${r.en}`, r.intro, id, r.sa); };
/** The story told about a graha, and how it behaves in a chart. */
const story = (title: string, body: string, art?: Art): Step => ({ t: "teach", title, body, art, story: true });
const sG = (id: string, title: string): Step => story(title, graha(id).tale, id);
const aG = (id: string, title: string): Step => teach(title, graha(id).acts, id);
const tap = (q: string, n: number, why: string): Step => ({ t: "house", q, n, why });
const day = (id: string, d: string, wrong: string[]): Step => ask(`Which day is ${graha(id).vara}?`, [d, ...wrong], `${graha(id).vara} is ${graha(id).name}'s day, ${d}.`);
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
      story("The eye of the Veda", "The Vedas are India's oldest sacred texts. Six helper subjects grew up around them, and Jyotish is called the eye among them, because it sees time: when to sow, when to marry, when to begin."),
      ask("Why is Jyotish called the eye of the Veda?", ["It sees the right time for things", "It was written by the Sun", "It studies the human eye", "It is read only at night"], "It is the eye that sees time, and picks the right moment."),
      teach("Three things to learn", "Grahas are the nine planets. Rashis are the twelve signs. Bhavas are the twelve houses, the areas of life. Everything else is built from these.", "surya"),
      match("Match each word to its meaning", [["Graha", "Planet"], ["Rashi", "Sign"], ["Bhava", "House"], ["Jyoti", "Light"]]),
      teach("Graha means grasper", "The word graha does not really mean planet. It means one that grasps. A graha takes hold of a part of your life and steers it for a while. That is why the Sun, the Moon and two invisible points all count as grahas.", undefined, "ग्रह"),
      ask("What does the word graha literally mean?", ["One that grasps", "A wandering star", "A ball of fire", "A god"], "A graha grasps: it takes hold of part of a life."),
      ask("How many grahas are there?", ["Nine", "Seven", "Ten", "Twelve"], "Nine: the Sun, the Moon, five planets and two shadow points."),
      teach("A tradition, not a science", "Jyotish is a way of telling stories about character and timing. Enjoy it with curiosity, and don't use it for medical, legal or money decisions.", "guru"),
      ask("What are bhavas?", ["Areas of life", "Planets", "Star clusters", "Days of the week"], "Bhavas are houses. Each one covers an area of life."),
    ]),
    L("1b", "Two zodiacs", "Why your sign may change", "chandra", [
      teach("Measured from the stars", "Western astrology starts the zodiac at the spring equinox. Jyotish starts it from the fixed stars. This star-based zodiac is called sidereal."),
      ask("What does Jyotish measure the zodiac from?", ["The fixed stars", "The spring equinox", "The new year", "The full moon"], "Jyotish uses the sidereal zodiac, tied to the fixed stars."),
      teach("The gap is ayanamsa", "The two zodiacs have drifted apart by about 24 degrees. That gap is called the ayanamsa. It is why your Jyotish sign is often one sign earlier.", undefined, "अयनांश"),
      ask("About how large is the gap today?", ["24 degrees", "2 degrees", "90 degrees", "180 degrees"], "About 24 degrees, most of one 30-degree sign."),
      teach("Why the gap keeps growing", "The Earth wobbles slowly, like a spinning top, once in about 26,000 years. So the equinox slides backwards through the stars, one degree every 72 years or so. The two zodiacs matched around 1,700 years ago."),
      ask("How fast does the gap grow?", ["One degree in about 72 years", "One degree a year", "One sign a year", "It never changes"], "About a degree in a human lifetime."),
      ask("Your Western Sun sign is Taurus, on the 10th degree. What is it in Jyotish?", ["Aries", "Taurus", "Gemini", "Leo"], "Move back about 24 degrees and you land in Aries, called Mesha."),
      match("Match each word to its meaning", [["Sidereal", "Star-based"], ["Ayanamsa", "The gap"], ["Rashi", "Sign"], ["Graha", "Planet"]]),
    ]),
    L("1c", "Karma and the chart", "What a chart is a map of", "gaju", [
      teach("A map of karma", "Karma means action, and also the fruit an action bears. Jyotish holds that you arrive with fruit already ripening from before. The chart drawn for your first breath is a map of it.", "gaju", "कर्म"),
      ask("What does karma mean?", ["Action and its fruit", "Luck", "Punishment", "A birth chart"], "Karma is action, and what grows from it."),
      teach("Three kinds of karma", "Sanchita is the whole store you carry. Prarabdha is the part that has ripened for this life, and it is what the chart shows. Kriyamana is what you are making right now."),
      match("Match each kind of karma", [["Sanchita", "The whole store"], ["Prarabdha", "Ripe in this life"], ["Kriyamana", "Made right now"]]),
      ask("Which karma does the birth chart show?", ["Prarabdha", "Kriyamana", "Sanchita", "None of them"], "Prarabdha: the portion that has ripened for this life."),
      story("The archer", "An old image: prarabdha is an arrow already shot. You cannot call it back. But the arrow in your hand is yours to aim, and the quiver on your back is still full. The chart shows the weather. You still choose how to sail."),
      ask("In the image of the archer, what is kriyamana?", ["The arrow in your hand", "The arrow in flight", "The quiver on your back", "The target"], "The arrow in flight is prarabdha. The quiver is sanchita. The one in your hand is still yours to aim."),
      teach("The grahas show, they do not cause", "Most teachers say the grahas are like the hands of a clock. The clock does not make it noon. It tells you that noon has come."),
      ask("In this view, what are the grahas like?", ["The hands of a clock", "Judges handing out sentences", "Dice thrown at birth", "Strings pulling a puppet"], "They show the time. They do not make it."),
    ]),
  ] },
  { n: 2, title: "Sun and Moon", lessons: [
    L("2a", "Surya", "The king of the chart", "surya", [
      tG("surya"), nG("surya"),
      sG("surya", "The chariot of seven horses"),
      ask("How many horses draw Surya's chariot?", ["Seven", "Nine", "Twelve", "Four"], "Seven, one for each day of the week."),
      teach("Atma, the soul", "Each graha is a karaka, a significator: it stands for certain people and things in every chart. Surya is the karaka of the atma, the soul, and of the father. A strong Sun gives a steady sense of who you are.", "surya", "आत्मा"),
      ask("What is a karaka?", ["A graha that stands for something in every chart", "A sign ruled by the Sun", "A house of loss", "A kind of eclipse"], "Karaka means significator. Surya is the karaka of the soul and the father."),
      qG("surya"),
      aG("surya", "The Sun lights, and burns"),
      ask("Surya sits in the house of career. What do you expect?", ["A wish to be seen and respected at work", "Fear of being noticed", "No interest in work", "Work only at night"], "Where the Sun sits, you want to shine."),
      teach("Sunday is Ravivara", "Ravi is another name for the Sun, and vara means day. Each of the seven visible grahas has its own weekday.", "surya", "रविवार"),
      ask("Which day belongs to Surya?", ["Sunday", "Monday", "Thursday", "Saturday"], "Ravivara, Sunday, is the Sun's day."),
      pG("surya"),
    ]),
    L("2b", "Chandra", "The mind that moves", "chandra", [
      tG("chandra"), pG("chandra"),
      sG("chandra", "The Moon's 27 wives"),
      ask("Who are the 27 wives of Chandra?", ["The nakshatras, the Moon's stars", "The rashis, the signs", "The bhavas, the houses", "The weekdays"], "The 27 nakshatras. You will meet them later on the path."),
      ask("In the story, why does the Moon fade and grow?", ["A curse that Shiva softened", "It hides from Rahu", "It follows the Sun's orders", "It grows tired of Rohini"], "Daksha cursed him to waste away. Shiva let him grow back."),
      teach("Manas, the mind", "Chandra is the karaka of manas, the feeling mind, and of the mother. The Sun is who you are. The Moon is how it feels to be you. That is why Jyotish reads so much from the Moon.", "chandra", "मनस्"),
      qG("chandra"),
      teach("Your Moon sign matters most", "In Jyotish, when someone asks for your rashi they usually mean the sign the Moon was in when you were born.", "chandra", "राशि"),
      ask("When an astrologer asks for your rashi, which graha do they mean?", ["Chandra", "Surya", "Shani", "Mangala"], "Your rashi usually means your Moon sign."),
      aG("chandra", "Bright Moon, dark Moon"),
      ask("When is Chandra strongest?", ["When it is bright and near full", "When it is new and dark", "During an eclipse", "When it is beside the Sun"], "A bright Moon is strong and gentle. A dark Moon is weak."),
      ask("Which graha moves fastest?", ["Chandra", "Shani", "Guru", "Surya"], "The Moon crosses a sign in about two and a quarter days."),
    ]),
    L("2c", "The dance of the lights", "Lunar days and the almanac", "chandra", [
      teach("Two wings of the month", "A lunar month has two pakshas, or wings. In Shukla paksha, the bright half, the Moon grows. In Krishna paksha, the dark half, it fades.", "chandra", "पक्ष"),
      match("Match each word", [["Shukla paksha", "Moon growing"], ["Krishna paksha", "Moon fading"], ["Purnima", "Full moon"], ["Amavasya", "New moon"]]),
      teach("Tithi, the lunar day", "Each time the Moon pulls 12 degrees further ahead of the Sun, one tithi passes. Fifteen tithis fill each paksha, thirty fill the month. Festivals such as Diwali are fixed by tithi, which is why their dates move every year.", undefined, "तिथि"),
      ask("How many tithis are there in a lunar month?", ["30", "15", "27", "12"], "Fifteen in the bright half and fifteen in the dark half."),
      ask("Diwali falls on Amavasya. What does the Moon look like that night?", ["It is dark", "It is full", "It is half lit", "It is red"], "Amavasya is the new moon. The lamps are lit on the darkest night."),
      teach("The Moon needs the Sun", "At Amavasya the Moon sits beside the Sun and has no light to show. At Purnima it stands opposite and reflects him fully. So the same Moon is weak or strong by its distance from the Sun.", "surya"),
      ask("Where is the Moon at Purnima, the full moon?", ["Opposite the Sun", "Beside the Sun", "Just ahead of the Sun", "Hidden by Rahu"], "Opposite the Sun, the Moon reflects all his light."),
      order("Put these in order through the month, from the new moon", ["Amavasya", "Shukla paksha", "Purnima", "Krishna paksha"], "Dark, growing, full, fading."),
      teach("Panchanga, the five limbs", "The Indian almanac describes every day with five things: tithi, the weekday, the Moon's nakshatra, and two finer measures called yoga and karana. Together they give the flavour of a day.", undefined, "पञ्चाङ्ग"),
      ask("What is a panchanga?", ["An almanac with five measures of each day", "A chart with five houses", "The five bright planets", "A five-year period"], "Pancha is five, anga is limb: the five limbs of the day."),
    ]),
  ] },
  { n: 3, title: "The four bright planets", lessons: [
    L("3a", "Mangala", "The commander", "mangala", [
      tG("mangala"), nG("mangala"),
      sG("mangala", "Son of the Earth"),
      ask("Who is Mangala's mother in the story?", ["Bhumi, the Earth", "Chhaya, the shadow", "Tara, the star", "Rohini, the favourite"], "He is Bhauma, son of Bhumi, red as her soil."),
      aG("mangala", "Fire that builds or burns"),
      ask("A well placed Mangala is most like…", ["A surgeon's steady knife", "A calm lake", "A scholar's library", "A merchant's scales"], "Sharp, hot and precise: the same force that can also wound."),
      qG("mangala"),
      teach("Kuja dosha", "Mangala is also called Kuja. When it sits in certain houses tied to marriage, people speak of Kuja dosha, or being Manglik, and worry about quarrels between partners. It is very common and many things in a chart cancel it. Treat it as one note, not a verdict.", "mangala", "कुज"),
      ask("What is another name for Mangala?", ["Kuja", "Ravi", "Soma", "Brihaspati"], "Kuja, or Bhauma: born of the Earth."),
      day("mangala", "Tuesday", ["Monday", "Thursday", "Saturday"]),
      pG("mangala"),
    ]),
    L("3b", "Budha", "The quick young prince", "budha", [
      tG("budha"), pG("budha"),
      sG("budha", "The Moon's brilliant son"),
      ask("Who are Budha's parents in the story?", ["Chandra and Tara", "Surya and Chhaya", "Guru and Bhumi", "Shukra and Rohini"], "The Moon and Tara, though Guru raised him."),
      aG("budha", "The mirror"),
      ask("Budha sits with gentle Guru. How does it behave?", ["Gently, like its company", "Harshly, to balance Guru", "It stops working", "Like Shani"], "Budha takes the colour of whoever it sits with."),
      qG("budha"),
      teach("A prince, not a king", "Budha is the kumara, the young prince: curious, playful, quick with numbers and jokes, never fully grown up. It governs the nerves, the hands and the tongue. Where Budha sits, you stay a student.", "budha", "कुमार"),
      ask("Which of these belongs to Budha?", ["Wit and quick hands", "Brute strength", "Deep sleep", "Old age"], "Budha is nimble: in thought, speech and fingers."),
      day("budha", "Wednesday", ["Tuesday", "Friday", "Sunday"]),
      mG("surya", "chandra", "mangala", "budha"),
    ]),
    L("3c", "Guru", "The teacher of the gods", "guru", [
      tG("guru"), pG("guru"),
      sG("guru", "Counsellor of the gods"),
      ask("Whom does Guru teach, in the stories?", ["The devas, the gods", "The asuras, their rivals", "The serpents", "The ancestors"], "Brihaspati is the teacher and priest of the gods."),
      aG("guru", "A glance like nectar"),
      ask("What does Guru do to the house it sits in?", ["Expands it", "Shrinks it", "Hides it", "Burns it"], "Guru means heavy, large. It makes things grow."),
      qG("guru"),
      teach("Slow and generous", "Guru spends about a year in each sign, so it takes twelve years to circle the sky. Many people feel life open up when Guru returns to where it stood at their birth: around the ages of 12, 24 and 36."),
      ask("How long does Guru take to circle the zodiac?", ["About 12 years", "About 1 year", "About 30 years", "About 27 days"], "One year a sign, twelve signs."),
      day("guru", "Thursday", ["Tuesday", "Friday", "Sunday"]),
      nG("guru"),
    ]),
    L("3d", "Shukra", "The teacher of the other side", "shukra", [
      tG("shukra"), nG("shukra"),
      sG("shukra", "The secret of revival"),
      ask("What secret did Shukra alone know?", ["How to revive the dead", "How to stop the Sun", "How to churn the ocean", "How to read the stars"], "Sanjivani, the knowledge that brings the fallen back to life."),
      teach("Two teachers, two paths", "Guru teaches the gods: wisdom, duty, the long view. Shukra teaches their rivals: desire, pleasure, how to enjoy this world well. Both are teachers and both are kind to you, but they do not agree with each other.", "guru"),
      ask("How do Guru and Shukra differ?", ["Guru teaches duty, Shukra teaches enjoyment", "Guru is harsh, Shukra is gentle", "Guru is fast, Shukra is slow", "Guru rules night, Shukra rules day"], "Both are gentle. They simply point at different goods."),
      aG("shukra", "Charm, and renewal"),
      qG("shukra"),
      day("shukra", "Friday", ["Monday", "Wednesday", "Saturday"]),
      mG("guru", "shukra", "budha", "mangala"),
    ]),
  ] },
  { n: 4, title: "The slow and the shadowy", lessons: [
    L("4a", "Shani", "The slow teacher", "shani", [
      tG("shani"), nG("shani"),
      sG("shani", "Son of the shadow"),
      ask("Why is Shani called the slow mover?", ["He walks with a limp", "He sleeps by day", "He carries the Sun", "He is chained by Rahu"], "Shanaishchara: the one who moves slowly."),
      aG("shani", "The test"),
      ask("What does Shani do to the matters of the house it sits in?", ["Delays them, then makes them last", "Gives them at once", "Ends them forever", "Makes them a secret"], "Late, but lasting."),
      qG("shani"),
      ask("How long does Shani stay in one sign?", ["About two and a half years", "About a month", "About two days", "About twelve years"], "Shani is the slowest visible graha: around 30 years for the whole circle."),
      teach("Sade Sati", "Sade sati means seven and a half. It is the seven and a half years Shani takes to cross the sign before your Moon, your Moon sign itself, and the sign after. It is feared as a heavy time, and also known as the years that make a person grow up.", "shani", "साढ़े साती"),
      ask("Sade Sati is counted from which graha in your chart?", ["Chandra", "Surya", "Guru", "Mangala"], "It is Shani's slow walk across your Moon."),
      order("Put the weekdays' grahas in order, from Sunday", ["Surya", "Chandra", "Mangala", "Budha"], "Sunday Surya, Monday Chandra, Tuesday Mangala, Wednesday Budha."),
      order("And from Wednesday", ["Budha", "Guru", "Shukra", "Shani"], "Wednesday Budha, Thursday Guru, Friday Shukra, Saturday Shani."),
    ]),
    L("4b", "Rahu and Ketu", "The serpent of eclipses", "rahu", [
      tG("rahu"), pG("rahu"),
      sG("rahu", "The churning of the ocean"),
      ask("What were the gods and asuras churning the ocean for?", ["The nectar of immortality", "A mountain of gold", "The Moon", "A lost city"], "Amrita, the nectar that ends death."),
      ask("Who spotted the asura drinking the nectar?", ["The Sun and the Moon", "Guru and Shukra", "Shani", "Mangala"], "Surya and Chandra gave him away, and he has not forgiven them."),
      tG("ketu"), nG("ketu"),
      sG("ketu", "Why eclipses happen"),
      ask("Where is Ketu, seen from Rahu?", ["Exactly opposite", "Right beside it", "One sign ahead", "It changes daily"], "Head and tail are always 180 degrees apart."),
      ask("What are Rahu and Ketu in the sky?", ["Points where the Moon's path crosses the Sun's", "Two small planets", "Two bright stars", "Moons of Saturn"], "They are the lunar nodes, which is why eclipses happen near them."),
      aG("rahu", "A head without a body"),
      aG("ketu", "A body without a head"),
      ask("Rahu in a house tends to…", ["Magnify it with craving", "Cut you loose from it", "Leave it untouched", "Make it slow and steady"], "The head is always hungry."),
      ask("Ketu in a house tends to…", ["Cut you loose from it", "Magnify it with craving", "Fill it with gold", "Make you famous for it"], "The body with no head wants nothing."),
    ]),
    L("4c", "Gentle and harsh", "The temperaments of the nine", "guru", [
      teach("Shubha and krura", "Grahas are sorted by temperament. The shubha, or gentle ones, give easily: Guru, Shukra, a bright Chandra, and Budha in good company. The krura, or harsh ones, give through effort and loss: Surya, Mangala, Shani, Rahu and Ketu.", undefined, "शुभ"),
      ask("Which of these is a gentle graha?", ["Shukra", "Shani", "Mangala", "Rahu"], "Shukra gives easily, like Guru."),
      ask("Which of these is a harsh graha?", ["Shani", "Guru", "Shukra", "A full Chandra"], "Shani gives through delay and effort."),
      teach("Harsh is not bad", "A harsh graha is like a strict coach. Shani builds endurance. Mangala builds courage. In the difficult houses of a chart, harsh grahas often do better work than gentle ones.", "shani"),
      ask("What is a harsh graha most like?", ["A strict coach", "A thief", "A broken clock", "A stranger"], "It asks a lot, and you are stronger for it."),
      teach("The three gunas", "Everything in nature is woven from three gunas, or qualities. Sattva is clarity. Rajas is desire and motion. Tamas is weight and inertia. Surya, Chandra and Guru are sattva. Budha and Shukra are rajas. Mangala, Shani, Rahu and Ketu are tamas.", undefined, "गुण"),
      match("Match each guna to its quality", [["Sattva", "Clarity"], ["Rajas", "Desire"], ["Tamas", "Inertia"]]),
      ask("Which guna do Budha and Shukra share?", ["Rajas", "Sattva", "Tamas", "All three"], "Rajas: the restless quality of trade, talk and desire."),
      ask("Which of these grahas is sattva?", ["Guru", "Shani", "Shukra", "Rahu"], "Surya, Chandra and Guru are the sattva grahas."),
    ]),
    L("4d", "Friends and enemies", "Two camps in the sky", "surya", [
      teach("Two camps", "The grahas have friendships. Roughly, there are two camps. Surya, Chandra, Mangala and Guru stand together. Budha, Shukra and Shani stand together. Rahu leans to Shani's side, Ketu to Mangala's."),
      ask("Which graha is in Surya's camp?", ["Guru", "Shukra", "Shani", "Budha"], "Surya, Chandra, Mangala and Guru are friends."),
      ask("Which graha is in Shani's camp?", ["Shukra", "Surya", "Mangala", "Chandra"], "Budha, Shukra and Shani are friends."),
      story("The stories explain it", "Shani is the son Surya never accepted, so they are enemies. Guru and Shukra teach rival armies. Budha resents Chandra, the father who caused a scandal. Remember the stories and you remember the friendships."),
      ask("Why are Surya and Shani enemies?", ["A father and son who never got on", "They fought over Rohini", "Shani stole the nectar", "They rule the same sign"], "Shani is Surya's son by Chhaya, the shadow."),
      teach("Why friendship matters", "A graha in a friend's sign is a welcome guest: relaxed and able to give. In an enemy's sign it is on edge. It gives less, or gives with strings attached."),
      ask("Surya sits in a sign ruled by Shani. How does it feel?", ["Uneasy, a guest in an enemy's house", "At home", "At its very best", "Invisible"], "The king is lodging with the son he quarrelled with."),
      ask("Guru sits in a sign ruled by Mangala. How does it feel?", ["Welcome, in a friend's house", "Uneasy", "At its very worst", "Eclipsed"], "Guru and Mangala are in the same camp."),
      teach("Chandra has no enemies", "The Moon, like a mother, treats no graha as an enemy. Not everyone returns the favour.", "chandra"),
      ask("Which graha treats no one as an enemy?", ["Chandra", "Shani", "Mangala", "Surya"], "The Moon is friendly or neutral to all."),
    ]),
    L("4e", "Backwards and burnt", "Two unusual states", "budha", [
      teach("Vakri, the backward walk", "Seen from Earth, a planet sometimes seems to slow, stop and drift backwards for weeks. This is called vakri, or retrograde. It is a trick of viewpoint, like a slower train that seems to roll back as yours overtakes it.", undefined, "वक्री"),
      ask("What is a vakri graha doing?", ["Appearing to move backwards", "Moving faster than usual", "Hiding behind the Moon", "Changing its colour"], "Vakri means crooked: the graha seems to walk backwards."),
      teach("Strong, but turned inward", "A vakri graha is close to Earth and bright, so Jyotish counts it as strong. But it works in an unusual way: it revisits, rethinks, does things out of order. A vakri Budha may think deeply and speak late."),
      ask("How does Jyotish treat a retrograde graha?", ["Strong, but unusual in how it acts", "Weak and useless", "The same as any other", "As if it were absent"], "Bright and strong, with a habit of going back over things."),
      teach("Who never turns back", "Surya and Chandra never go retrograde. Rahu and Ketu almost always move backwards. The five planets in between do both."),
      ask("Which graha is never retrograde?", ["Surya", "Shani", "Budha", "Guru"], "The Sun and Moon only ever move forward."),
      teach("Asta, lost in the glare", "A graha too close to Surya is lost in his glare and cannot be seen in the sky. It is called asta, set, or combust. Its own voice is drowned out by the king's.", "surya", "अस्त"),
      ask("What makes a graha combust?", ["Being too close to the Sun", "Being opposite the Moon", "Being in a water sign", "Being retrograde twice"], "The Sun outshines whatever stands beside him."),
      ask("Shukra is combust in a chart. What might suffer?", ["Ease in love and comfort", "Courage in a fight", "Patience at work", "Luck with siblings"], "Whatever the burnt graha stands for is harder to reach."),
      match("Match each word to its meaning", [["Vakri", "Retrograde"], ["Asta", "Combust"], ["Shubha", "Gentle"], ["Krura", "Harsh"]]),
    ]),
  ] },
  { n: 5, title: "Signs, from ram to maiden", lessons: [
    L("5a", "Mesha, Vrishabha, Mithuna", "The ram, the bull, the couple", "mesha", [
      teach("Twelve equal signs", "The sky's circle is 360 degrees. Each rashi takes 30 of them. A sign is a place with a mood: any graha passing through has to act in that sign's style.", undefined, "राशि"),
      tR("mesha"), pR("mesha"), tR("vrishabha"), nR("vrishabha"), tR("mithuna"), pR("mithuna"),
      ask("How wide is each rashi?", ["30 degrees", "12 degrees", "27 degrees", "45 degrees"], "360 degrees divided by 12 is 30."),
      story("The body of time", "The twelve signs are pictured as the body of Kalapurusha, time in the form of a person. Mesha is the head, Vrishabha the face, Mithuna the arms, and so on down to the feet."),
      ask("In the body of Kalapurusha, which sign is the head?", ["Mesha", "Vrishabha", "Mithuna", "Karka"], "Mesha, the first sign, is the head."),
      ask("Which sign is quick to start and quick to anger?", ["Mesha", "Vrishabha", "Mithuna", "Kanya"], "The ram charges first and thinks later."),
      mR("mesha", "vrishabha", "mithuna"),
    ]),
    L("5b", "Karka, Simha, Kanya", "The crab, the lion, the maiden", "simha", [
      tR("karka"), nR("karka"), tR("simha"), pR("simha"), tR("kanya"), pR("kanya"),
      ask("Which sign is ruled by Surya, the king?", ["Simha", "Karka", "Kanya", "Mesha"], "The lion belongs to the Sun."),
      ask("Which sign is always sorting the useful from the useless?", ["Kanya", "Simha", "Karka", "Mithuna"], "The maiden with her grain: careful and skilled."),
      order("Put the signs in order", ["Mesha", "Vrishabha", "Mithuna", "Karka"], "Mesha, Vrishabha, Mithuna, Karka: the first four."),
      mR("karka", "simha", "kanya", "mesha"),
    ]),
  ] },
  { n: 6, title: "Signs, from scales to fish", lessons: [
    L("6a", "Tula, Vrishchika, Dhanu", "The scales, the scorpion, the bow", "vrishchika", [
      tR("tula"), pR("tula"), tR("vrishchika"), nR("vrishchika"), tR("dhanu"), pR("dhanu"),
      ask("Which sign is forever weighing one side against the other?", ["Tula", "Dhanu", "Vrishchika", "Simha"], "The scales in the marketplace."),
      ask("Which sign is intense, private and unafraid of the dark?", ["Vrishchika", "Tula", "Dhanu", "Kanya"], "The scorpion in its hole."),
      mR("tula", "vrishchika", "dhanu", "kanya"),
    ]),
    L("6b", "Makara, Kumbha, Meena", "The sea creature, the pot, the fish", "makara", [
      tR("makara"), pR("makara"), tR("kumbha"), nR("kumbha"), tR("meena"), nR("meena"),
      order("Put the last four signs in order", ["Dhanu", "Makara", "Kumbha", "Meena"], "Dhanu, Makara, Kumbha, Meena close the circle."),
      ask("Which sign is the feet of Kalapurusha, the body of time?", ["Meena", "Mesha", "Kanya", "Dhanu"], "The last sign is the feet, where the journey ends."),
      ask("Which two signs does slow Shani rule?", ["Makara and Kumbha", "Dhanu and Meena", "Mesha and Vrishchika", "Vrishabha and Tula"], "The patient climber and the water bearer."),
    ]),
    L("6c", "Fire, earth, air, water", "The four elements", "simha", [
      teach("Four tattvas", "Every sign belongs to one of four tattvas, or elements. They repeat in order around the circle: fire, earth, air, water, three times over.", undefined, "तत्त्व"),
      order("Put the elements in the order they repeat", ["Fire", "Earth", "Air", "Water"], "Mesha is fire, Vrishabha earth, Mithuna air, Karka water. Then it repeats."),
      teach("Fire wants meaning", "Mesha, Simha, Dhanu. Fire signs act from conviction. They are tied to dharma, the urge to live rightly and with purpose.", "mesha"),
      teach("Earth wants something solid", "Vrishabha, Kanya, Makara. Earth signs build and keep. They are tied to artha, the need for security and resources.", "vrishabha"),
      teach("Air wants connection", "Mithuna, Tula, Kumbha. Air signs trade ideas and make ties. They are tied to kama, desire and enjoyment with others.", "tula"),
      teach("Water wants release", "Karka, Vrishchika, Meena. Water signs feel, and dissolve. They are tied to moksha, freedom from all the rest.", "meena"),
      match("Match each element to its aim", [["Fire", "Dharma, purpose"], ["Earth", "Artha, security"], ["Air", "Kama, desire"], ["Water", "Moksha, freedom"]]),
      ask("Which of these is an earth sign?", ["Kanya", "Simha", "Mithuna", "Karka"], "The earth signs are Vrishabha, Kanya and Makara."),
      ask("Which element is Simha?", ["Fire", "Earth", "Air", "Water"], "The fire signs are Mesha, Simha and Dhanu."),
      ask("A graha in a water sign tends to act through…", ["Feeling", "Planning", "Talking", "Competing"], "Water feels its way."),
      ask("Mangala is a fiery graha. Where is it most at ease?", ["In fiery Mesha", "In watery Karka", "In airy Mithuna", "In earthy Kanya"], "Fire in fire, and its own sign too. In watery Karka, Mangala is at its weakest."),
    ]),
    L("6d", "Movable, fixed, dual", "Three ways of moving", "tula", [
      teach("Three ways of moving", "Signs also differ in how they move. Chara, movable signs, start things. Sthira, fixed signs, hold things. Dvisvabhava, dual signs, adapt and stand between.", undefined, "चर"),
      match("Match each word to its meaning", [["Chara", "Movable"], ["Sthira", "Fixed"], ["Dvisvabhava", "Dual"]]),
      teach("This pattern repeats too", "Mesha is movable, Vrishabha fixed, Mithuna dual, and the pattern repeats four times. So each element has one sign of each kind."),
      ask("Mesha is movable, Vrishabha is fixed. What is Mithuna?", ["Dual", "Movable", "Fixed", "It has no nature"], "Movable, fixed, dual, and round again."),
      ask("Which of these is a fixed sign?", ["Simha", "Mesha", "Kanya", "Tula"], "Vrishabha, Simha, Vrishchika and Kumbha are fixed."),
      ask("Which of these is a movable sign?", ["Karka", "Vrishabha", "Dhanu", "Kumbha"], "Mesha, Karka, Tula and Makara are movable."),
      teach("Reading it in a person", "Many grahas in movable signs: a starter who gets restless. In fixed signs: someone who finishes, and resists change. In dual signs: flexible, and often of two minds."),
      ask("Someone starts many projects and finishes few. Which signs are probably crowded?", ["Movable", "Fixed", "Dual", "Earth"], "Movable signs begin. Fixed signs see things through."),
      ask("Simha is fire and fixed. Which picture fits?", ["A steady hearth fire", "A spark that leaps", "A candle in the wind", "A cooling ember"], "Fixed fire burns steadily. Mesha, movable fire, is the spark."),
      ask("Which sign is movable water?", ["Karka", "Meena", "Vrishchika", "Makara"], "Karka is water that starts things: the first to care."),
    ]),
  ] },
  { n: 7, title: "Who rules what", lessons: [
    L("7a", "Lords of the signs", "Every sign has an owner", "surya", [
      teach("Every rashi has a lord", "The Sun and Moon own one sign each. The other five planets own two each. A graha in its own sign is at home."),
      teach("The two royal signs", "Surya rules Simha, the lion. Chandra rules Karka, the crab, right next door.", "simha"),
      lR("simha"), lR("karka"),
      teach("A mirror around the palace", "Picture Simha and Karka side by side as the palace. Step outward on both sides. Budha's signs come first, Mithuna and Kanya. Then Shukra's, Vrishabha and Tula. Then Mangala's, Mesha and Vrishchika. Then Guru's, Meena and Dhanu. Shani's, Kumbha and Makara, lie at the far edge. It is the order of the planets from the Sun."),
      ask("Whose signs lie farthest from the royal pair?", ["Shani", "Budha", "Guru", "Mangala"], "Shani, the slowest and most distant, has the outer signs."),
      lR("mesha"), lR("tula"), lR("kumbha"),
      match("Match each sign to its lord", [["Simha", "Surya"], ["Karka", "Chandra"], ["Dhanu", "Guru"], ["Kanya", "Budha"]]),
    ]),
    L("7b", "High and low", "Where grahas shine or struggle", "guru", [
      teach("Exalted means at its best", "Each graha has one sign where it is treated as an honoured guest. This is called uccha, or exalted.", "surya", "उच्च"),
      eG("surya"), eG("chandra"), eG("guru"),
      story("Why there?", "The tradition gives reasons. Surya is exalted in Mesha, where the year's light is reborn in spring. Chandra in Vrishabha, among lush pasture and beside his beloved Rohini. Shani in Tula, the scales, because he is the judge."),
      ask("Why is Shani honoured in Tula, the scales?", ["He is the judge who weighs actions", "He was born there", "Tula is the slowest sign", "Shukra invited him"], "Shani weighs what each person has done."),
      teach("And one where it struggles", "The sign exactly opposite is neecha, or debilitated. The graha has to work harder there.", "shani", "नीच"),
      ask("Shani is exalted in Tula. Where does it struggle?", ["Mesha", "Karka", "Kumbha", "Dhanu"], "Mesha is exactly opposite Tula."),
      eG("shukra"),
      teach("A ladder of comfort", "From best to worst: exalted, in its own sign, in a friend's sign, in an enemy's sign, debilitated. The higher a graha stands on this ladder, the more freely it gives what it promises."),
      order("Order these from strongest to weakest", ["Exalted", "Own sign", "Friend's sign", "Debilitated"], "Honoured guest, at home, with a friend, struggling."),
    ]),
    L("7c", "The landlord", "No graha acts alone", "shukra", [
      teach("Every guest has a host", "A graha in a sign is a guest in that sign's house. The lord of the sign is its host. The guest can only be as comfortable as the host allows."),
      ask("Mangala sits in Vrishabha. Who is its host?", ["Shukra", "Budha", "Shani", "Guru"], "Shukra rules Vrishabha."),
      ask("Chandra sits in Dhanu. Who is its host?", ["Guru", "Shani", "Mangala", "Surya"], "Guru rules Dhanu."),
      teach("Follow the chain", "So you never read a graha alone. Chandra in Dhanu depends on Guru. If Guru is strong, the mind is hopeful and well guided. If Guru is weak, the Moon has a poor host, and feels it.", "chandra"),
      ask("Chandra is in Dhanu and Guru is exalted. What do you expect?", ["A mind with good support", "A mind with no support", "Nothing, they are unrelated", "A weak Guru"], "A strong host looks after the guest."),
      teach("At home", "A graha in its own sign is its own host. It answers to no one, so it acts purely as itself. Shani in Makara is plain Shani: patient, dry and thorough.", "shani", "स्वक्षेत्र"),
      ask("Which graha is in its own sign?", ["Guru in Meena", "Guru in Makara", "Surya in Tula", "Chandra in Vrishchika"], "Guru rules Meena and Dhanu."),
      ask("Budha is in Simha. Whose condition should you check next?", ["Surya", "Chandra", "Shukra", "Shani"], "Surya rules Simha, so the Sun is Budha's host."),
      teach("An exchange of houses", "Sometimes two grahas sit in each other's signs, like Mangala in Dhanu and Guru in Mesha. This is parivartana, an exchange. Each is the other's host, and they work as close allies.", undefined, "परिवर्तन"),
      ask("Which pair is in parivartana?", ["Surya in Karka, Chandra in Simha", "Surya in Simha, Chandra in Karka", "Surya in Mesha, Shani in Tula", "Mangala in Makara, Budha in Kanya"], "Each sits in the sign the other rules."),
    ]),
  ] },
  { n: 8, title: "Houses one to six", lessons: [
    L("8a", "Self, wealth, courage", "The first three houses", "h1", [
      teach("The birth chart is a kundli", "In the North Indian drawing, the house at the top middle is always house 1. Count the rest anticlockwise.", "h1", "कुण्डली"),
      cH(1), tH(1),
      teach("Signs are style, houses are stage", "A graha is an actor. The sign is the costume it wears. The house is the stage it performs on: the part of your life where its story plays out."),
      ask("What does a house tell you?", ["The part of life where a graha acts", "The mood a graha acts in", "How fast a graha moves", "Which day a graha rules"], "The house is the stage. The sign is the style."),
      tH(2), cH(2), tH(3), qH(3), qH(2), cH(3), mH(1, 2, 3),
    ]),
    L("8b", "Home, children, rivals", "Houses four, five and six", "h4", [
      tH(4), cH(4), qH(4), tH(5), qH(5),
      ask("House 5 also holds something you carry from before. What?", ["Merit earned in the past", "Debts to rivals", "Your lifespan", "Foreign journeys"], "House 5 shows the good you arrive with."),
      tH(6), cH(6), qH(6), mH(3, 4, 5, 6),
    ]),
  ] },
  { n: 9, title: "Houses seven to twelve", lessons: [
    L("9a", "Partners, change, fortune", "Houses seven, eight and nine", "h7", [
      tH(7), cH(7), qH(7), tH(8), qH(8),
      ask("Which house covers the occult, Jyotish included?", ["House 8", "House 2", "House 5", "House 11"], "House 8 holds what is hidden."),
      tH(9), cH(9), qH(9), mH(6, 7, 8, 9),
    ]),
    L("9b", "Work, gains, release", "The last three houses", "h10", [
      tH(10), cH(10), qH(10), tH(11), qH(11), tH(12), cH(12), qH(12), mH(9, 10, 11, 12),
    ]),
    L("9c", "The four aims of life", "Why the houses mean what they mean", "h9", [
      teach("Four aims", "Indian thought names four aims that every life pursues. Dharma, purpose. Artha, security. Kama, desire. Moksha, freedom. The twelve houses deal them out in turn, three houses each.", undefined, "पुरुषार्थ"),
      match("Match each aim to its meaning", [["Dharma", "Purpose"], ["Artha", "Security"], ["Kama", "Desire"], ["Moksha", "Freedom"]]),
      teach("Count round in fours", "Houses 1, 5 and 9 are dharma. Houses 2, 6 and 10 are artha. Houses 3, 7 and 11 are kama. Houses 4, 8 and 12 are moksha.", "h1"),
      ask("House 1 is dharma, house 2 is artha. What is house 3?", ["Kama", "Moksha", "Dharma", "Artha"], "Dharma, artha, kama, moksha, and round again."),
      ask("Houses 2, 6 and 10 share which aim?", ["Artha, security", "Kama, desire", "Dharma, purpose", "Moksha, freedom"], "Savings, daily work and career."),
      teach("Now the meanings connect", "Wealth, daily work and career are all artha. Courage, partnership and gains are all kama: wanting, and getting. Home, the hidden, and release are moksha: three stages of letting go."),
      ask("Why do houses 2, 6 and 10 belong together?", ["Savings, daily work and career all build security", "They are all about family", "They are the unlucky houses", "They face each other"], "All three are artha."),
      tap("Tap the first of the three moksha houses", 4, "House 4 begins the moksha group: 4, 8 and 12."),
      tap("Tap the last of the three dharma houses", 9, "The dharma houses are 1, 5 and 9."),
      ask("Many grahas in houses 4, 8 and 12 suggest a life drawn towards…", ["Inner freedom", "Fame", "Trade", "Rivalry"], "These are the moksha houses."),
    ]),
    L("9d", "Pillars, blessings, thorns", "Strong houses and hard ones", "h10", [
      teach("Kendras, the four pillars", "Houses 1, 4, 7 and 10 are the kendras, the four corners that hold the chart up: self, home, partner, work. Grahas here are strong and visible in a life.", "h1", "केन्द्र"),
      tap("Tap the kendra that stands for work", 10, "House 10, Karma, is the pillar at the top of the sky."),
      teach("Trikonas, houses of blessing", "Houses 1, 5 and 9 form a triangle called the trikona. They carry your good fortune and earned merit, and are linked with Lakshmi, the goddess of fortune.", "h5", "त्रिकोण"),
      ask("Which house is both a kendra and a trikona?", ["House 1", "House 4", "House 9", "House 10"], "The first house is a pillar and a blessing at once."),
      teach("Dusthanas, the thorns", "Houses 6, 8 and 12 are dusthanas, hard places: illness, upheaval, loss. Grahas here have to struggle. Yet healers, researchers and monks are made here.", "h8", "दुःस्थान"),
      ask("Which houses are the dusthanas?", ["6, 8 and 12", "1, 5 and 9", "1, 4, 7 and 10", "2 and 11"], "The three hard houses."),
      teach("Upachayas, houses that grow", "Houses 3, 6, 10 and 11 are upachayas, growing houses. Things here start rough and improve with age and effort. Harsh grahas do well in them: Shani or Mangala here gives grit.", "h11"),
      ask("What is special about houses 3, 6, 10 and 11?", ["They improve with time and effort", "They never change", "They are ruled by the Moon", "They only matter in old age"], "Upachaya means growth."),
      match("Match each group to its houses", [["Kendra", "1, 4, 7, 10"], ["Trikona", "1, 5, 9"], ["Dusthana", "6, 8, 12"], ["Upachaya", "3, 6, 10, 11"]]),
      ask("Guru sits in house 9. How do you judge it?", ["A gentle graha in a house of blessing: very good", "A gentle graha among thorns: wasted", "A harsh graha in a pillar", "It cannot be judged"], "The teacher in the house of teachers and fortune."),
      ask("Where does harsh Shani often do well?", ["House 11, a growing house", "House 5, a house of blessing", "House 4, the home", "House 2, the family"], "Harsh grahas suit the growing houses."),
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
      teach("Three charts in one", "Astrologers read from three starting points. From the lagna, for the body and the outer life. From Chandra, for the mind. From Surya, for the soul. When all three tell the same story, it is certain to matter."),
      ask("Reading the chart from the Moon tells you most about…", ["The mind", "The body", "The ancestors", "The career"], "Chandra is the mind."),
      cH(1),
    ]),
    L("10b", "Drishti, the glance", "How grahas look across", "mangala", [
      teach("Every graha looks across", "Drishti means glance. Every graha looks at the seventh house from itself, straight across the chart, and touches it with its own nature.", "h7", "दृष्टि"),
      tap("Surya sits in house 1. Tap the house it looks at", 7, "Straight across from house 1 is house 7."),
      tap("Chandra sits in house 4. Tap the house it looks at", 10, "Count seven from house 4, counting it as one: house 10."),
      teach("Three grahas see more", "Mangala also looks at the 4th and 8th from itself, Guru at the 5th and 9th, Shani at the 3rd and 10th.", "guru"),
      match("Match each graha to its extra glances", [["Mangala", "4th and 8th"], ["Guru", "5th and 9th"], ["Shani", "3rd and 10th"]]),
      story("Why those three?", "Mangala, the soldier, watches the gates. Guru, the teacher, blesses his students. Shani, the old servant, keeps an eye on the work. A glance carries the graha's nature: Guru's protects, Shani's presses down and delays."),
      ask("Which graha looks at the 5th and 9th from itself?", ["Guru", "Shani", "Shukra", "Budha"], "Guru blesses the 5th and 9th."),
      tap("Guru sits in house 1. Tap the house his 9th glance falls on", 9, "Count nine from house 1, counting it as one: house 9."),
      tap("Mangala sits in house 1. Tap the house his 4th glance falls on", 4, "Count four from house 1, counting it as one: house 4."),
      ask("Shani looks at your house of career. What does his glance bring?", ["Pressure and delay, then lasting results", "Quick luck", "Nothing at all", "Sudden fame"], "Shani's glance is heavy, and what survives it lasts."),
    ]),
    L("10c", "Lords carry their houses", "How houses link up", "h9", [
      teach("Every house has a lord", "Each house holds a sign, and each sign has a lord. So the lord of your house 7 is the graha that rules whatever sign fell there. That graha carries marriage with it, wherever it sits."),
      ask("The lagna is Mesha, so house 7 holds Tula. Who is the lord of house 7?", ["Shukra", "Mangala", "Shani", "Budha"], "Shukra rules Tula."),
      ask("The lagna is Simha, so house 2 holds Kanya. Who is the lord of house 2?", ["Budha", "Surya", "Shukra", "Guru"], "Budha rules Kanya."),
      teach("Where the lord goes, the house follows", "The lord of house 10 in house 9: a career tied to teaching, law, faith or travel. The lord of house 4 in house 12: a home far from the birthplace. Join the two meanings.", "h9"),
      ask("The lord of house 5 sits in house 10. What might you say?", ["Creativity or children shape the career", "Losses through siblings", "A hidden illness", "A quiet life abroad"], "House 5, what you create, is carried into house 10, your work."),
      ask("The lord of house 7 sits in house 12. What might you say?", ["A partner from far away", "A partner who is a rival", "Marriage brings fame", "A partner met at school"], "House 12 is faraway places."),
      teach("The lagna lord is the captain", "The lord of house 1 is called the lagnesha. It stands for you. The house it sits in shows where your life keeps pulling you.", "h1", "लग्नेश"),
      ask("The lagna lord sits in house 4. Where is life centred?", ["Home and inner peace", "Rivals and debts", "Foreign lands", "Sudden upheaval"], "House 4 is home, mother and peace."),
      teach("Raja yoga, the royal link", "A yoga is a meaningful combination. When the lord of a kendra, a pillar, joins the lord of a trikona, a blessing, effort meets luck. This is raja yoga, a mark of rise and recognition.", undefined, "राजयोग"),
      ask("What makes a raja yoga?", ["Lords of a kendra and a trikona joining", "Two harsh grahas in house 8", "The Moon alone in house 12", "Any graha in its enemy's sign"], "A pillar and a blessing, tied together."),
      ask("Which pair of lords can form a raja yoga?", ["Lords of houses 9 and 10", "Lords of houses 6 and 8", "Lords of houses 3 and 12", "Lords of houses 6 and 12"], "House 9 is a trikona, house 10 a kendra: the most famous raja yoga."),
    ]),
    L("10d", "Karakas", "Who stands for whom", "guru", [
      teach("Two ways to ask one question", "To judge any matter, Jyotish looks twice: at the house, and at the karaka, the graha that stands for that matter in every chart. For the mother: house 4, and Chandra.", undefined, "कारक"),
      match("Match each graha to the person it stands for", [["Surya", "Father"], ["Chandra", "Mother"], ["Mangala", "Siblings"], ["Guru", "Children"]]),
      match("And these", [["Shukra", "Spouse"], ["Budha", "Learning"], ["Shani", "Long life"], ["Ketu", "Liberation"]]),
      ask("Which graha is the karaka of the mother?", ["Chandra", "Shukra", "Guru", "Surya"], "Chandra stands for the mother in every chart."),
      ask("Which graha is the karaka of children?", ["Guru", "Mangala", "Budha", "Chandra"], "Guru stands for children, and for wisdom."),
      teach("When both agree", "If house 5 is strong and Guru is strong, the promise of children is clear. If one is strong and one weak, the result is mixed. If both are troubled, the matter asks for patience.", "guru"),
      ask("To judge marriage, which two do you check?", ["House 7 and Shukra", "House 10 and Surya", "House 4 and Chandra", "House 3 and Mangala"], "The house of the spouse, and the karaka of the spouse."),
      ask("To judge the father, which two do you check?", ["House 9 and Surya", "House 4 and Chandra", "House 6 and Shani", "House 7 and Shukra"], "House 9 holds the father, and Surya stands for him."),
      teach("The karaka can crowd its house", "An odd old rule: a karaka sitting in the very house it stands for can harm it, like a boss hovering over a desk. Guru alone in house 5 is the classic example. Rules like this are why astrologers argue."),
      ask("What does that rule warn about?", ["A karaka in the very house it stands for", "A karaka in a water sign", "Two karakas in one sign", "A karaka with no house"], "Too much of the significator in its own place."),
      tap("Someone asks about their mother. Tap the house you check, along with Chandra", 4, "House 4, Sukha, is the mother and the home."),
    ]),
  ] },
  { n: 11, title: "The Moon's 27 stars", lessons: [
    L("11a", "What is a nakshatra?", "The Moon's nightly homes", "chandra", [
      teach("Twenty-seven stops", "The Moon circles the sky in about 27 days. The sky is split into 27 nakshatras, about one for each night.", "chandra", "नक्षत्र"),
      ask("How many nakshatras are there?", ["27", "12", "9", "108"], "Twenty-seven, about one per night of the Moon's trip."),
      story("The Moon's wives, again", "Remember Chandra's 27 wives? These are they. Each night the Moon stays with a different one and takes on her mood. That is why the nakshatra describes the mind more finely than the sign does."),
      teach("A finer ruler", "Each nakshatra is 13 degrees and 20 minutes wide, a 27th of the circle. So one 30-degree sign holds two and a quarter nakshatras."),
      ask("How wide is one nakshatra?", ["13 degrees 20 minutes", "30 degrees", "1 degree", "27 degrees"], "360 degrees divided by 27."),
      teach("The first three", "Ashwini, a horse's head. Bharani, the womb. Krittika, a blade. Each nakshatra has a symbol that hints at its character."),
      sN(1), sN(3), order("Put the first three in order", ["Ashwini", "Bharani", "Krittika"], "Ashwini, Bharani, Krittika."),
      ask("What is your birth star?", ["The nakshatra the Moon was in", "The brightest star at birth", "Your Sun sign", "Your lagna"], "Your janma nakshatra, or birth star, is where the Moon was."),
    ]),
    L("11b", "Stars and quarters", "Padas and symbols", "chandra", [
      teach("Four quarters each", "Every nakshatra has four padas, or steps. 27 times 4 makes 108, a number you will meet everywhere in Indian tradition, from prayer beads to temple steps.", undefined, "पाद"),
      ask("How many padas are there in all?", ["108", "27", "36", "48"], "27 nakshatras with 4 padas each make 108."),
      teach("Four well-known stars", "Rohini, an ox cart, is the Moon's favourite. Pushya is seen as very nourishing. Magha is a throne. Revati, a fish, is the last."),
      sN(4), sN(10), sN(27),
      teach("Naming a child", "Each pada has its own syllable. In many Indian families a baby's name begins with the syllable of the pada the Moon was in at birth. The name itself records the birth star."),
      ask("What traditionally sets the first syllable of a baby's name?", ["The pada of the Moon at birth", "The weekday of birth", "The father's lagna", "The season"], "Each of the 108 padas has a sound."),
      match("Match each star to its symbol", [["Ashwini", "Horse's head"], ["Magha", "Throne"], ["Hasta", "Hand"], ["Revati", "Fish"]]),
    ]),
    L("11c", "Gods in the stars", "Deities and rulers", "chandra", [
      teach("Every star has a deity", "Each nakshatra is watched over by a deity, and that is the key to its character. Ashwini belongs to the Ashwini Kumaras, twin horsemen and physicians of the gods. So Ashwini is swift, and healing."),
      ask("Who watches over Ashwini, the first nakshatra?", ["The twin physicians of the gods", "Yama, lord of death", "Agni, the fire", "Brahma, the creator"], "The Ashwini Kumaras: fast horses and quick cures."),
      teach("Restraint, then fire", "Bharani belongs to Yama, lord of death and of restraint: it can carry heavy things. Krittika belongs to Agni, fire: it cuts, cooks and purifies."),
      match("Match each star to its deity", [["Ashwini", "Twin healers"], ["Bharani", "Yama"], ["Krittika", "Agni, fire"], ["Rohini", "Brahma"]]),
      story("Rohini, the favourite", "Rohini belongs to Brahma, the creator, and lies in Vrishabha, the sign where the Moon is exalted. Fertile, beautiful, magnetic. No wonder Chandra would not leave."),
      ask("Why is the Moon so happy in Rohini?", ["It lies in the sign where he is exalted", "It is the Sun's own star", "It is the last nakshatra", "It is ruled by Shani"], "Rohini is in Vrishabha, the Moon's sign of exaltation."),
      teach("Every star has a graha too", "Each nakshatra also has a ruling graha, in a fixed order of nine that repeats three times: Ketu, Shukra, Surya, Chandra, Mangala, Rahu, Guru, Shani, Budha. This order is about to matter a great deal."),
      ask("Which graha rules Ashwini, the first star?", ["Ketu", "Surya", "Chandra", "Mangala"], "The order begins with Ketu."),
      ask("How many nakshatras does each graha rule?", ["Three", "One", "Nine", "Twelve"], "Nine grahas, three stars each, make 27."),
      teach("Pushya and Magha", "Pushya belongs to Brihaspati, Guru himself, and is the most welcome star for beginning things. Magha belongs to the ancestors, which is why its symbol is a throne: power that is inherited."),
      ask("Whose star is Magha, the throne?", ["The ancestors", "The twin healers", "The fire god", "The creator"], "Magha carries what is handed down."),
      ask("Someone's Moon is in Krittika, the star of Agni. What nature would you guess?", ["Sharp and purifying, a little fiery", "Slow and sleepy", "Shy and hidden", "Cold and distant"], "Fire's star gives a cutting, cleansing mind."),
    ]),
  ] },
  { n: 12, title: "Time and the whole picture", lessons: [
    L("12a", "Dasha, the periods", "Whose turn is it?", "shani", [
      teach("Life in chapters", "A dasha is a stretch of years led by one graha. In the most used system, Vimshottari, all nine add up to 120 years.", "shani", "दशा"),
      ask("How long is a full Vimshottari cycle?", ["120 years", "12 years", "27 years", "60 years"], "All nine dashas together last 120 years."),
      teach("The birth star decides who starts", "Your first dasha belongs to the graha that rules the nakshatra the Moon was in. Then the order never changes, and it is the same order as the rulers of the stars."),
      ask("What decides your first dasha?", ["Your birth star", "Your weekday", "Your lagna", "Your Sun sign"], "The lord of your birth star leads the first dasha."),
      order("Put the first four dashas in order", dashaOrder.slice(0, 4).map((id) => graha(id).name), "Ketu, Shukra, Surya, Chandra, and so on."),
      match("Match each graha to the length of its dasha", [["Shukra", "20 years"], ["Shani", "19 years"], ["Rahu", "18 years"], ["Surya", "6 years"]]),
      teach("How a dasha feels", "During a graha's dasha its themes move to the front of life: the houses it rules, the house it sits in, the things it stands for. A Shukra dasha tends to bring relationships and comforts. A Shani dasha, work and responsibility.", "shukra"),
      ask("Someone enters their Guru dasha. What themes come forward?", ["Learning, teachers, children, growth", "Rivalry and combat", "Isolation and loss", "Machines and foreigners"], "Guru brings what Guru stands for."),
      teach("Periods within periods", "Each dasha is split into nine antardashas, sub-periods, one for each graha. You might be in Shani's dasha and Budha's antardasha: Shani sets the season, Budha the week's weather.", undefined, "अन्तर्दशा"),
      ask("What is an antardasha?", ["A sub-period inside a dasha", "The last dasha of life", "A dasha that is skipped", "The dasha of the Moon"], "Antar means inside."),
    ]),
    L("12b", "The moving sky", "Transits, and Sade Sati explained", "guru", [
      teach("The sky did not stop", "The birth chart is a photograph. But the grahas kept moving, and where they are today, measured against your chart, is called gochara, or transit.", undefined, "गोचर"),
      ask("What is gochara?", ["Where the grahas are now, compared with your chart", "The chart of your parents", "A kind of eclipse", "The first dasha"], "Gochara is the sky today, laid over the sky of your birth."),
      teach("Counted from the Moon", "Transits are usually counted from your Moon sign. Guru passing through the 2nd, 5th, 7th, 9th or 11th sign from your Moon is welcome: doors open.", "chandra"),
      ask("Transits are usually counted from…", ["Your Moon sign", "Your Sun sign", "Mesha", "House 10"], "The mind is what feels the passing sky."),
      teach("Sade Sati, explained", "You met Sade Sati with Shani. Now you can see how it works: Shani passes through the 12th, 1st and 2nd signs from your Moon, two and a half years in each. He leans on the mind itself.", "shani"),
      order("Put Shani's path through Sade Sati in order, counted from the Moon", ["12th sign", "1st sign", "2nd sign"], "The sign before the Moon, the Moon's sign, the sign after."),
      ask("Why does Sade Sati weigh on the mind?", ["Shani is crossing the Moon, which stands for the mind", "Shani is crossing the Sun", "Guru has gone retrograde", "Rahu has swallowed the Moon"], "Chandra is the karaka of the mind."),
      teach("Promise, season, trigger", "A rule of thumb: the birth chart shows what is possible, the dasha shows when its season has come, and the transit pulls the trigger. All three must agree before an astrologer speaks firmly."),
      order("Order these from the widest view to the finest", ["Birth chart", "Dasha", "Transit"], "What is possible, when its season comes, and the day it lands."),
      ask("Shani returns to where it stood at your birth, a famous turning point, at about age…", ["29 to 30", "12", "18", "45"], "Shani takes about 30 years to go round."),
    ]),
    L("12c", "Yogas", "Famous combinations", "guru", [
      teach("Yoga means joining", "A yoga is a named pattern in a chart: grahas joined in a way that tradition has watched for centuries. There are hundreds. Here are three you can already spot.", undefined, "योग"),
      teach("Gaja Kesari, elephant and lion", "Guru in a kendra, a pillar house, counted from Chandra: together with the Moon, or in the 4th, 7th or 10th from it. Wisdom supports the mind. It is said to give a good name and a steady heart.", "guru"),
      ask("Which two grahas form Gaja Kesari yoga?", ["Guru and Chandra", "Surya and Budha", "Shani and Mangala", "Rahu and Ketu"], "The teacher holding up the mind."),
      ask("Chandra is in house 2. Guru in which house makes Gaja Kesari?", ["House 5", "House 3", "House 7", "House 1"], "House 5 is the 4th from house 2, a kendra from the Moon."),
      teach("Budhaditya, the lit mind", "Aditya is a name of the Sun. When Surya and Budha sit in the same sign, the intellect is lit by the soul: a sharp, articulate mind. It is common, since Budha never strays far from the Sun, and it works best when Budha is not so close that it is burnt.", "budha"),
      ask("What weakens Budhaditya yoga?", ["Budha too close to the Sun, and burnt", "Budha in an air sign", "The Moon being full", "Guru looking at it"], "A combust Budha loses its own voice."),
      teach("Kala Sarpa, the serpent of time", "When all seven visible grahas sit on one side of the line between Rahu and Ketu, it is called Kala Sarpa. It is widely feared and much debated: the old texts barely mention it. Know the name, and hold it lightly.", "rahu"),
      ask("What is the pattern of Kala Sarpa?", ["All grahas on one side of Rahu and Ketu", "Rahu and Ketu in the same sign", "Shani opposite the Sun", "No grahas in the kendras"], "The serpent's head and tail fence everything in."),
      teach("A promise, not a delivery", "A yoga gives fully only if its grahas are strong, and their dashas arrive in your lifetime. Many charts hold fine yogas that sleep."),
      ask("When does a yoga give its results most clearly?", ["In the dashas of the grahas that form it", "In the first year of life", "Only during eclipses", "Every Thursday"], "The dasha is when a graha's promises come due."),
      match("Match each yoga to what forms it", [["Gaja Kesari", "Guru and Chandra"], ["Budhaditya", "Surya and Budha"], ["Raja yoga", "Kendra and trikona"]]),
    ]),
    L("12d", "Upaya, the remedies", "What can be done", "gaju", [
      teach("Can anything be done?", "Upaya means a way, a remedy. Jyotish has always come with practices meant to steady a person through a hard period. They work on you, not on the planet.", "gaju", "उपाय"),
      teach("Mantra, dana, vrata", "Three classic kinds. Mantra: repeating a sacred sound. Dana: giving, such as food on a graha's weekday. Vrata: a vow, such as a simple fast."),
      match("Match each word to its meaning", [["Mantra", "Sacred sound"], ["Dana", "Giving"], ["Vrata", "A vow or fast"], ["Upaya", "Remedy"]]),
      ask("On which day would a remedy for Shani traditionally be done?", ["Saturday", "Sunday", "Thursday", "Monday"], "Shanivara, Saturday, is Shani's day."),
      teach("Become what the graha asks", "The deepest remedy is conduct. Shani asks for humility, patience and service to those who labour. Guru asks for respect for teachers. Surya asks for honesty. Live a graha's virtue and you are already in tune with it.", "shani"),
      ask("What is the deepest remedy for a difficult Shani?", ["Patience and service to others", "Avoiding work", "Wearing only black", "Sleeping more"], "Do willingly what Shani would otherwise force."),
      teach("A word on gems and fear", "Gemstones are also prescribed: ruby for Surya, pearl for Chandra, and so on. They are costly and disputed. Be wary of anyone who uses a chart to frighten you and then sells the cure."),
      ask("Which is a warning sign in an astrologer?", ["Frightening you, then selling a cure", "Asking your birth time", "Looking at the Moon first", "Saying a result is mixed"], "Fear is not a remedy."),
      ask("Which gem belongs to Chandra?", ["Pearl", "Ruby", "Blue sapphire", "Emerald"], "The pearl, pale and born of water, is the Moon's."),
    ]),
    L("12e", "Your first reading", "Putting it all together", "gaju", [
      teach("Graha, rashi, bhava", "Who is acting, in what style, and in which part of life. Every reading starts with that sentence.", "gaju"),
      ask("Which part tells you the area of life?", ["Bhava, the house", "Rashi, the sign", "Graha, the planet", "Dasha, the period"], "The house shows where in life it happens."),
      teach("An example", "Shukra in Tula in house 7. Love and beauty, in its own fair-minded sign, in the house of marriage.", "shukra"),
      ask("Why is Shukra comfortable in Tula?", ["It rules Tula", "It is debilitated there", "Tula is a fire sign", "It is opposite Rahu"], "Shukra is the lord of Tula, so it is at home."),
      ask("Guru in house 5 most likely speaks of what?", ["Wisdom with children and study", "Quarrels with rivals", "Sudden loss", "Hidden debts"], "Guru brings wisdom and growth. House 5 is children, study and creativity."),
      ask("Mangala exalted in house 10. What would you say?", ["Drive that shows in the career", "A quiet home life", "Trouble with speech", "Love of sleep"], "Strong Mangala is drive. House 10 is career."),
      teach("Then weigh its strength", "Ask how comfortable the graha is: exalted, at home, with a friend, or struggling? Then check its host, the lord of the sign it is in."),
      ask("Chandra in Vrishchika in house 4. What do you notice first?", ["The Moon is debilitated in the house of home", "The Moon is exalted", "The Moon is in its own sign", "Nothing stands out"], "Vrishchika is where the Moon struggles, and house 4 is home and mother."),
      ask("Whose strength would you check next for that Moon?", ["Mangala, lord of Vrishchika", "Shukra, lord of Tula", "Budha, lord of Kanya", "Surya, lord of Simha"], "Mangala is the Moon's host there."),
      teach("Then add time", "Last, ask what is switched on now: the dasha that is running, and the slow transits of Guru and Shani."),
      ask("A strong Shukra rules house 7, and Shukra's dasha begins at 26. What is fair to say?", ["Relationships are likely to come forward in these years", "Marriage will happen on a fixed date", "Nothing will change", "The career will collapse"], "A season, not a date."),
      tap("Someone asks about their career. Tap the house you look at first", 10, "House 10, Karma, is work and reputation."),
      teach("Speak in tendencies", "A good reading uses words like likely, tends to, a season for. You now know the alphabet of Jyotish. Real fluency takes years, and a kind teacher.", "joy"),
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
