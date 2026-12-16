/* The stat factory. Everything here is made up.
   To add material, add lines to the lists below; nothing else needs changing. */

const GROUPS = ["dog owners", "left-handed people", "dentists", "people named Greg", "middle managers", "night-shift bakers", "retired librarians", "accordion players", "substitute teachers", "minivan drivers", "amateur beekeepers", "fondue set owners", "crossword solvers", "ferry captains", "wedding DJs", "tall people", "houseplant owners", "trombone players", "lighthouse keepers", "people with four umbrellas"];

// Each must read naturally after a group: "dentists ___"
const HABITS = ["have apologized to a chair", "keep an emergency spatula", "have waved back at someone who wasn't waving at them", "pretend to read the wine list", "own a drawer they are afraid to open", "would trust a goose with their house keys", "rehearse before calling a pizza place", "have a favorite stair", "have lost an argument with a parking meter", "clap when the microwave finishes", "have named at least one lamp", "can identify a cousin by sneeze alone", "carry a key they can't explain", "have been outsmarted by a fitted sheet", "own a spoon they call “the good one”", "walk faster when carrying soup", "think the moon looks smug", "have saluted a tugboat", "say “here we go” before standing up", "have blamed a smell on a houseplant", "hold a grudge against a specific pigeon", "have eaten a sandwich in an elevator on purpose"];

const ORGS = ["Institute for Applied Snacking", "National Sock Census", "Journal of Unverified Averages", "Center for Goose Affairs", "Greater Midwest Spoon Council", "Academy of Competitive Napping", "Bureau of Household Mysteries", "Society for Counting Things Twice", "Drawer Research Group", "International Soup Observatory", "Panel on Things People Mutter", "Lampshade Policy Forum"];

// Splits of a whole: title, then possible slices (4 are used)
const DONUTS = [
  ["What's actually in the junk drawer", ["dead batteries", "mystery keys", "soy sauce packets", "regret", "one birthday candle", "tape, but not the good tape"]],
  ["Why people open the fridge", ["hunger", "boredom", "checking if it changed", "cold air", "to think", "forgot by the time it opened"]],
  ["What geese are thinking about", ["violence", "bread", "pond politics", "your ankles", "real estate", "nothing at all"]],
  ["Where missing socks end up", ["behind the dryer", "another dimension", "the dog", "a neighbor's house", "Ohio", "still on a foot"]],
  ["How meetings are really spent", ["saying “can you hear me?”", "nodding", "thinking about lunch", "talking while muted", "scheduling a meeting", "work"]],
  ["What cats do at 3 a.m.", ["sprinting", "yelling", "staring at a wall", "knocking down a cup", "taxes", "sitting on a face"]],
  ["What dads say when leaving", ["“welp”", "a single knee slap", "“we should beat traffic”", "“alrighty”", "nothing, just keys", "“who's got the keys?”"]]
];

// Rankings: headline (% becomes the winner), unit, possible rows (5 are used)
const BARS = [
  ["% lead the nation in unexplained confidence", "confidence points out of 100", ["Geese", "Toddlers", "Karaoke singers", "Roosters", "New barbecue owners", "Cats", "Small dogs"]],
  ["% are lost under couches more than anything else", "losses per 1,000 couches", ["Pens", "Remotes", "Hair ties", "Popcorn kernels", "Left earbuds", "Cough drops", "Dominoes"]],
  ["% are the most suspicious vegetables, shoppers say", "suspicion per pound", ["Turnips", "Radishes", "Leeks", "Parsnips", "Artichokes", "Beets", "Eggplants"]],
  ["% get the most unearned applause", "claps per week", ["Airplane landings", "Dropped plates", "Birthday candles", "Grill flips", "Parallel parks", "Good sneezes", "Long putts"]],
  ["% are the loudest snacks in a quiet room", "decibels", ["Kettle chips", "Celery sticks", "Wrapped mints", "Corn nuts", "Apples", "Rice cakes", "Pretzel rods"]],
  ["% are the most likely to be hiding something", "secrets per unit", ["Garden gnomes", "Grandfather clocks", "Attics", "Old toasters", "Owls", "Filing cabinets", "Mailboxes"]]
];

const TRENDS = ["Sandwiches cut diagonally", "Unprompted whistling", "Competitive napping", "Conversations with houseplants", "Decorative gourds per household", "Hats worn indoors", "Firm handshakes", "Formal complaints about ducks", "Use of the word “kerfuffle”", "Couches carried up the wrong stairs", "Public yodeling", "Soup eaten with a fork"];
const CAUSES = ["Experts blame the wind.", "Researchers describe the mood as “concerned, but hungry.”", "The cause is unknown, though a man named Doug has been contacted.", "Analysts call it “a lot.”", "Nobody was asked to stop.", "Scientists have agreed not to look into it.", "The trend is expected to continue until someone notices."];

// Comparisons: thing A, thing B, what they have in common
const VERSUS = [
  ["spoons", "forks", "are dropped each year"], ["ducks", "mayors", "have attended a parade"], ["lawn chairs", "dentists", "are outside at 4 a.m."], ["garden gnomes", "accountants", "have seen a comet"],
  ["left shoes", "right shoes", "wash up on beaches"], ["ghosts", "plumbers", "are in basements right now"], ["kazoos", "violins", "are played before noon"], ["pigeons", "commuters", "ride the train without paying"],
  ["pickles", "olives", "are eaten standing up"], ["scarecrows", "tourists", "spend August in Nebraska"]
];
const MEDDLERS = ["raccoon", "cousin", "marching band", "strong breeze", "substitute mayor"];

const WEEK = ["sighs heard in offices", "eggs dropped", "naps that went too long", "jokes explained", "pushing doors that say pull", "texts sent to the wrong Steve", "songs hummed incorrectly", "sandwiches regretted", "birds insulted", "leftovers labeled out of spite"];

// "The average person spends N years ___"
const LIFETIME = ["looking for the thing they are holding", "waiting for soup to cool", "untangling cords", "pretending to know a song", "deciding what to watch", "standing in a room wondering why they came in", "saying goodbye at the door", "reading the back of the shampoo bottle", "trying to find the end of the tape", "reading menus they have already memorized"];

const r = (a, b) => a + Math.random() * (b - a);
const int = (a, b) => Math.floor(r(a, b + 1));
const fmt = n => n.toLocaleString("en-US");
const pct = () => r(3, 97).toFixed(1) + "%";

// Quick facts: how to make the number, then the text
const QUICK = [
  [pct, "of all squirrels are running late."],
  [pct, "of wet floor signs are lying."],
  [pct, "of elevator buttons feel underused."],
  [pct, "of wedding cakes are load-bearing."],
  [pct, "of statistics about owls were written by owls."],
  [pct, "of umbrellas are currently in the wrong house."],
  [pct, "of people nodding along did not hear you."],
  [pct, "of left turns are emotional decisions."],
  [() => int(3, 19) + " lbs", "is the average weight of a grudge."],
  [() => int(12, 88) + " mph", "is the top speed of a motivated casserole."],
  [() => fmt(int(1200, 9800)), "jars are opened each hour by someone after “I loosened it.”"],
  [() => r(1.2, 8.9).toFixed(1), "is the number of geese the average adult believes they could defeat."],
  [() => "1 in " + int(4, 40), "doorbells is rung purely for the sound."],
  [() => int(14, 96) + " ft", "is how far a whispered secret travels at a barbecue."],
  [() => int(6, 47) + " min", "is the average time between buying a kayak and regretting it."],
  [() => "$" + fmt(int(140, 2900)), "in loose change lives inside the typical recliner."],
  [() => int(2, 11) + "x", "more soup is spilled on white shirts than on all other shirts."],
  [() => fmt(int(21, 640)), "people are stuck in a turtleneck right now."],
  [() => int(31, 79) + " yrs", "is the average age of a garage sale waffle iron."],
  [() => "1 in " + int(5, 30), "ladders is afraid of heights."],
  [() => int(102, 480) + "%", "more effort goes into avoiding a chore than doing it."],
  [() => r(2, 9).toFixed(1) + " sec", "is how long a person can hold a watermelon with dignity."]
];

// Live counters: how many happen per second, then the text
const LIVE = [
  [[2, 9], "shopping carts chosen with one bad wheel"],
  [[11, 40], "people saying “no worries” while worrying"],
  [[0.4, 2], "standoffs won by geese"],
  [[5, 22], "pens borrowed forever"],
  [[1, 6], "toes introduced to coffee tables"],
  [[20, 70], "chips eaten over the sink"],
  [[3, 12], "emails opened, sighed at and closed"],
  [[0.2, 1], "kayaks purchased optimistically"],
  [[4, 15], "dogs told they are good"],
  [[1, 5], "lids put on the wrong container"]
];

/* ---------- Picking, with recently seen items sent to the back of the line ---------- */
let recent = {};
try { recent = JSON.parse(localStorage.getItem("nickstats-recent")) || {}; } catch {}

function draw(name, list, count = 1) {
  const seen = Array.isArray(recent[name]) ? recent[name] : [];
  const got = list
    .map((_, i) => ({ i, rank: Math.random() + (seen.includes(i) ? 1 : 0) }))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, count)
    .map(x => x.i);
  recent[name] = [...got, ...seen.filter(i => !got.includes(i))].slice(0, Math.floor(list.length / 2));
  return got.map(i => list[i]);
}
const one = (name, list) => draw(name, list)[0];

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const cap = s => s[0].toUpperCase() + s.slice(1);
const THIS_YEAR = new Date().getFullYear();

/* ---------- One maker per chart type ---------- */
const MAKERS = {
  people() {
    const n = int(12, 94);
    return { n, title: `${n}% of ${one("groups", GROUPS)} ${one("habits", HABITS)}`, note: `The other ${100 - n}% asked us to leave.`, alt: `${n} of 100 figures filled in` };
  },
  oneIn() {
    const n = int(3, 10);
    return { n, title: `Only 1 in ${n} ${one("groups", GROUPS)} will admit they ${one("habits", HABITS)}`, note: `The rest changed the subject within ${int(2, 14)} seconds.`, alt: `1 of ${n} figures highlighted` };
  },
  donut() {
    const [title, all] = one("donuts", DONUTS);
    const names = shuffle([...all]).slice(0, 4), w = names.map(() => r(1, 6)), sum = w.reduce((a, b) => a + b);
    const v = w.map(x => Math.round(x / sum * 100)).sort((a, b) => b - a);
    v[0] += 100 - v.reduce((a, b) => a + b);
    const rows = names.map((name, i) => ({ name, v: v[i] }));
    return { rows, title, note: `Margin of error: ${int(12, 60)} points, or one good breeze.`, alt: rows.map(x => `${x.name} ${x.v}%`).join(", ") };
  },
  bars() {
    const [title, unit, all] = one("bars", BARS);
    let v = int(78, 99);
    const rows = shuffle([...all]).slice(0, 5).map(name => { const x = { name, v }; v = Math.max(4, v - int(6, 21)); return x; });
    return { rows, title: title.replace("%", rows[0].name), note: `Measured in ${unit}. ${rows[4].name} declined to comment.`, alt: rows.map(x => `${x.name} ${x.v}`).join(", ") };
  },
  line() {
    const up = Math.random() < .65, years = int(9, 16), start = THIS_YEAR - years;
    const a = up ? int(8, 24) : int(70, 96), b = up ? int(66, 97) : int(6, 24);
    const pts = Array.from({ length: years + 1 }, (_, i) => {
      const t = i / years, edge = i === 0 || i === years;
      return { year: start + i, v: Math.max(3, Math.min(99, Math.round(a + (b - a) * t * t * (3 - 2 * t) + (edge ? 0 : r(-9, 9))))) };
    });
    const change = Math.round(Math.abs(b - a) / a * 100);
    return { pts, title: `${one("trends", TRENDS)}: ${up ? "up" : "down"} ${change}% since ${start}`, note: one("causes", CAUSES), alt: `Line going ${up ? "up" : "down"} from ${a} in ${start} to ${b} in ${THIS_YEAR}` };
  },
  versus() {
    const [a, b, what] = one("versus", VERSUS), x = int(2, 9), small = int(11, 99) * 100;
    return { a: cap(a), b: cap(b), va: small * x, vb: small, x, title: `${x} times as many ${a} as ${b} ${what}`, note: `The gap has widened every year since ${int(1961, 2012)}, when a ${one("meddlers", MEDDLERS)} got involved.`, alt: `${a} ${fmt(small * x)}, ${b} ${fmt(small)}` };
  },
  week() {
    const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], peak = int(0, 6);
    const rows = names.map((name, i) => ({ name, v: i === peak ? int(88, 99) : int(14, 72) }));
    return { rows, peak, title: `${names[peak]} is the peak day for ${one("week", WEEK)}`, note: `The busiest minute is ${int(1, 12)}:${String(int(0, 59)).padStart(2, "0")} p.m. Plan accordingly.`, alt: "Per 1,000 people: " + rows.map(x => `${x.name} ${x.v}`).join(", ") };
  },
  life() {
    const n = int(2, 14);
    return { n, title: `The average person spends ${n} years ${one("life", LIFETIME)}`, note: `That is ${fmt(n * 8766)} hours, not counting holidays.`, alt: `${n} of 80 years filled in` };
  }
};

function makeEdition() {
  const slides = shuffle(Object.keys(MAKERS)).map(kind => ({
    kind, ...MAKERS[kind](),
    source: `Source: ${one("orgs", ORGS)}, ${THIS_YEAR}. Based on ${fmt(int(212, 9870))} interviews, ${int(3, 60)} of them voluntary.`
  }));
  const edition = {
    slides,
    facts: draw("quick", QUICK, 8).map(([n, text]) => ({ n: n(), text })),
    live: draw("live", LIVE, 3).map(([[a, b], text]) => ({ rate: r(a, b), text })),
    number: int(1000, 99999),
    fake: r(97, 99.9).toFixed(1)
  };
  try { localStorage.setItem("nickstats-recent", JSON.stringify(recent)); } catch {}
  return edition;
}
