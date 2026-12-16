/* The stat factory. Everything here is made up.
   To add material, add lines to the lists below; nothing else needs changing.
   Lists marked MIX are combined with each other, so every entry must make
   sense next to every entry of its partner list. */

const r = (a, b) => a + Math.random() * (b - a);
const int = (a, b) => Math.floor(r(a, b + 1));
const fmt = n => n.toLocaleString("en-US");
const pct = () => r(3, 97).toFixed(1) + "%";

/* ========== People charts. MIX: "44% of GROUPS HABITS" ========== */
const GROUPS = [
  "dog owners", "left-handed people", "dentists", "people named Greg", "middle managers", "night-shift bakers", "retired librarians", "accordion players", "substitute teachers", "minivan drivers",
  "amateur beekeepers", "fondue set owners", "crossword solvers", "ferry captains", "wedding DJs", "tall people", "houseplant owners", "trombone players", "lighthouse keepers", "people with four umbrellas",
  "bowling alley regulars", "people who say “howdy”", "crossing guards", "hot air balloon pilots", "kayak owners", "people named Brenda", "lawn mower enthusiasts", "birdwatchers", "puppeteers", "locksmiths",
  "people with a guest towel", "mini golf champions", "potluck organizers", "uncles", "banjo owners", "carpool drivers", "chess club treasurers", "people who iron jeans", "zookeepers", "yard sale hosts",
  "piano tuners", "people with a good chair", "ice cream truck drivers", "amateur magicians", "barbershop quartets", "people who own a cape", "campground hosts", "spelling bee runners-up", "grocery baggers", "people with a label maker",
  "marching band parents", "folding chair salesmen", "referees", "people who wave at trains", "cheese mongers", "stamp collectors", "ventriloquists", "people on their second waffle", "hammock owners", "elevator repair crews"
];
const HABITS = [
  "have apologized to a chair", "keep an emergency spatula", "have waved back at someone who wasn't waving at them", "pretend to read the wine list", "own a drawer they are afraid to open", "would trust a goose with their house keys", "rehearse before calling a pizza place", "have a favorite stair",
  "have lost an argument with a parking meter", "clap when the microwave finishes", "have named at least one lamp", "can identify a cousin by sneeze alone", "carry a key they can't explain", "have been outsmarted by a fitted sheet", "own a spoon they call “the good one”", "walk faster when carrying soup",
  "think the moon looks smug", "have saluted a tugboat", "say “here we go” before standing up", "have blamed a smell on a houseplant", "hold a grudge against a specific pigeon", "have eaten a sandwich in an elevator on purpose", "have whispered to a vending machine", "own a hat for emergencies",
  "have been humbled by a revolving door", "keep one sock just in case", "believe their toaster is trying its best", "have thanked an automatic door", "hum when they are lying", "have a backup backup flashlight", "would lose a staring contest with an owl", "have bowed to a mannequin",
  "refuse to make eye contact with a scarecrow", "have hidden from a doorbell", "keep a list of suspicious squirrels", "have forgotten why they own a ladder", "think they could land a plane", "have never finished a lip balm", "talk to their car on hills", "have high-fived a statue",
  "know exactly one fact about otters", "have pretended to take a call to avoid a kazoo", "eat the middle of the brownie pan first", "have a signature sneeze", "have been locked out by their own cat", "save the box just in case", "consider soup a beverage", "have given directions to a place they have never been",
  "keep a rock they feel good about", "have raced a stranger without telling them", "fold maps incorrectly with confidence", "have accidentally joined a parade", "narrate while parallel parking", "have a nemesis at the garden center", "laugh at jokes they didn't hear", "have lost a hat to a bridge",
  "consider Tuesday a personal attack", "have tried to pull a door that slides", "own a candle they refuse to light", "believe ducks are planning something", "have said “nice” to an empty room", "keep a chair nobody is allowed to sit in", "have bought a melon out of pity", "clear their throat before texting",
  "would describe themselves as “a lot of elbows”", "have a strong opinion about ladles", "have set a timer and then feared it", "knock on their own front door", "have been followed by a duck for over a mile", "own more tongs than friends", "have practiced a casual lean", "can't name three kinds of cloud but will try",
  "have returned a wave 40 minutes late", "store soup in the good vase", "have bluffed their way through a fondue", "rate sunsets out of ten", "have told a secret to a horse", "consider gravy a hobby", "have jogged to look like they meant to run", "own a whistle they can't be trusted with"
];
const PEOPLE_NOTES = [
  n => `The other ${100 - n}% asked us to leave.`, n => `The other ${100 - n}% are lying.`, () => `That is ${int(2, 9)} points higher than last year, and nobody is doing anything about it.`, n => `The other ${100 - n}% said “who told you that?”`,
  () => "Respondents were interviewed through a closed door.", () => "One respondent cried, but in a good way.", () => `The figure rises sharply after ${int(6, 11)} p.m.`, () => "A man named Doug answered four times.", () => "Nobody has been charged.", n => `The other ${100 - n}% pointed at the first ${n}%.`,
  () => "Results were identical when we asked again, louder.", () => "Most described it as “a Tuesday thing.”", () => "We did not ask follow-up questions. We wanted to.", () => `The figure in Nebraska is ${int(101, 140)}%.`
];
const ONEIN_NOTES = [
  () => `The rest changed the subject within ${int(2, 14)} seconds.`, () => "The rest climbed out a window.", () => "The rest are watching this one closely.", () => "That person has asked not to be named. It's Doug.", () => "The rest suddenly had to take a call.", () => "The rest answered a different question, beautifully.",
  () => "The true figure is believed to be all of them.", () => "The rest looked at the floor, then at each other.", () => "The rest requested a lawyer, or a snack.", () => `The rest admitted it after ${int(2, 6)} minutes of silence.`
];

const ORGS = [
  "Institute for Applied Snacking", "National Sock Census", "Journal of Unverified Averages", "Center for Goose Affairs", "Greater Midwest Spoon Council", "Academy of Competitive Napping", "Bureau of Household Mysteries", "Society for Counting Things Twice", "Drawer Research Group", "International Soup Observatory",
  "Panel on Things People Mutter", "Lampshade Policy Forum", "Foundation for Louder Libraries", "Committee on Sandwich Geometry", "Doug", "Institute of Rough Guesses", "Quarterly Review of Hats", "Global Elbow Survey", "Department of Leftovers", "Alliance for Responsible Yodeling",
  "Regional Gravy Authority", "Museum of Recent Events", "Coalition of Concerned Uncles", "Laboratory for Advanced Shrugging", "Annals of Minor Inconvenience", "Porch Studies Collective", "Royal Society of Pointing at Things", "Casserole Safety Board", "Federation of Suspicious Ducks", "Bench Research Initiative",
  "Institute for Wobbly Tables", "Office of Unclaimed Umbrellas", "Pickle Futures Group", "Center for the Study of That Noise", "Council on Waving", "Ladder Transparency Project", "Journal of Things Overheard on Ferries", "Trombone Impact Assessment", "Union of Amateur Meteorologists", "Archive of Lost Lids"
];

/* ========== Donuts: title, then possible slices (4 are used, keep them short) ========== */
const DONUTS = [
  ["What's actually in the junk drawer", ["dead batteries", "mystery keys", "soy sauce packets", "regret", "one birthday candle", "tape, but not the good tape"]],
  ["Why people open the fridge", ["hunger", "boredom", "checking if it changed", "cold air", "to think", "forgot by the time it opened"]],
  ["What geese are thinking about", ["violence", "bread", "pond politics", "your ankles", "real estate", "nothing at all"]],
  ["Where missing socks end up", ["behind the dryer", "another dimension", "the dog", "a neighbor's house", "Ohio", "still on a foot"]],
  ["How meetings are really spent", ["saying “can you hear me?”", "nodding", "thinking about lunch", "talking while muted", "scheduling a meeting", "work"]],
  ["What cats do at 3 a.m.", ["sprinting", "yelling", "staring at a wall", "knocking down a cup", "taxes", "sitting on a face"]],
  ["What dads say when leaving", ["“welp”", "a single knee slap", "“we should beat traffic”", "“alrighty”", "nothing, just keys", "“who's got the keys?”"]],
  ["Why the printer stopped", ["spite", "low cyan", "it sensed urgency", "a ghost", "paper, emotionally", "it's Monday"]],
  ["What squirrels bury", ["acorns", "evidence", "a second squirrel's acorns", "small maps", "grudges", "car keys"]],
  ["What people do in elevators", ["look at the numbers", "press it again", "hold their breath", "regret the sandwich", "become very small", "hum"]],
  ["Contents of a typical purse", ["receipts", "older receipts", "loose mints", "a smaller purse", "gum, historical", "a rock from a child"]],
  ["Why dogs bark at nothing", ["it's not nothing", "practice", "a leaf", "an old enemy", "attention", "the moon started it"]],
  ["What makes that noise upstairs", ["pipes", "a raccoon", "the house thinking", "bowling", "a smaller house", "Doug"]],
  ["How people choose a wine", ["the label has a horse", "second cheapest", "panic", "nice bottle shape", "pointing", "asking, then ignoring it"]],
  ["What's under the couch", ["popcorn", "a remote", "a second, older couch", "dust with opinions", "coins", "the missing puzzle piece"]],
  ["Why the line isn't moving", ["a coupon", "a check", "someone's chatting", "the till is sad", "no line, just people", "price of one grapefruit"]],
  ["How sandwiches end", ["eaten", "dropped", "taken by a gull", "saved, then mourned", "given to a nephew", "still going"]],
  ["What owls say", ["who", "whom", "a long list of names", "nothing on record", "“you again”", "weather updates"]],
  ["Reasons for wearing a cape", ["drama", "weather", "lost a bet", "work", "why not", "hiding a smaller cape"]],
  ["What the GPS is feeling", ["recalculating", "disappointed", "recalculating, louder", "fond of bridges", "lost too", "over it"]],
  ["How long “five minutes” is", ["20 minutes", "an hour", "five minutes", "until dark", "never", "depends who's driving"]],
  ["What toddlers want", ["the blue cup", "not that blue cup", "a stick", "to be carried", "to not be carried", "your sandwich"]],
  ["Who ate the last cookie", ["you", "your brother", "nobody, apparently", "the dog", "a guest", "wind"]],
  ["What's slowing down traffic", ["one couch", "geese", "a very good sunset", "everyone looking", "a man waving", "nothing, then it's over"]],
  ["How people fix electronics", ["off and on again", "blowing on it", "a gentle slap", "a firm slap", "bargaining", "calling a nephew"]],
  ["What pirates worry about", ["parrot health", "dental work", "X, the mark", "other pirates", "seagulls", "retirement"]],
  ["What ghosts do all day", ["doors", "standing in hallways", "sighing", "reorganizing spoons", "missing cable TV", "working from home"]],
  ["Why we have a garage", ["boxes", "a bike nobody rides", "the other fridge", "paint, mostly lids", "a car, allegedly", "to own a garage"]],
  ["What the waiter heard", ["“you too”", "a nervous laugh", "“surprise me”", "six different answers", "a chair scraping", "an entire life story"]],
  ["How barbecues go wrong", ["a guitar appears", "wind", "one uncle", "no ice", "too much ice", "bees with a plan"]],
  ["What clouds look like", ["a rabbit", "a different rabbit", "Florida", "a boot", "someone's landlord", "clouds"]],
  ["Things found in a beard", ["crumbs", "wisdom", "a second beard", "twigs", "soup", "a tiny lost-and-found"]],
  ["Where the time goes", ["looking for the remote", "stairs", "the kitchen, somehow", "saying goodbye", "2 p.m. to 4 p.m.", "Doug has it"]],
  ["Why people buy a kayak", ["a sunny day", "a brochure", "someone else's kayak", "to become a kayak person", "a divorce", "it was on sale"]],
  ["What a casserole contains", ["cheese", "more cheese", "Tuesday", "noodles", "a mystery layer", "community spirit"]],
  ["How to tell it's about to rain", ["a knee", "cows", "just washed the car", "an aunt", "the smell", "it's raining"]]
];
const DONUT_NOTES = [
  () => `Margin of error: ${int(12, 60)} points, or one good breeze.`, () => "Percentages have been rounded to the nearest feeling.", () => "Respondents could pick only one answer and were furious about it.", x => `“${cap(x)}” has led every year since records began, in March.`, () => "The chart was round when we found it.",
  () => `Another ${int(3, 19)}% answered, but we couldn't read the handwriting.`, () => "Fieldwork was suspended twice because of geese.", x => `Experts had expected more “${x}.”`, () => "Doug disputes these findings.", () => "Figures exclude weekends, holidays and the truth."
];

/* ========== Rankings. MIX: "Turnips CLAIM of any vegetable" ========== */
const POOLS = [
  ["vegetable", ["Turnips", "Radishes", "Leeks", "Parsnips", "Artichokes", "Beets", "Eggplants", "Brussels sprouts"]],
  ["farm animal", ["Geese", "Goats", "Roosters", "Donkeys", "Llamas", "Barn cats", "Sheep", "Cows"]],
  ["piece of furniture", ["Ottomans", "Recliners", "Bunk beds", "Futons", "Folding chairs", "Bean bags", "Bar stools", "Loveseats"]],
  ["kitchen tool", ["Whisks", "Ladles", "Tongs", "Garlic presses", "Spatulas", "Melon ballers", "Rolling pins", "Egg slicers"]],
  ["musical instrument", ["Kazoos", "Bagpipes", "Trombones", "Banjos", "Tubas", "Accordions", "Triangles", "Harps"]],
  ["hat", ["Top hats", "Berets", "Sombreros", "Bucket hats", "Bowlers", "Beanies", "Visors", "Paper crowns"]],
  ["snack", ["Corn nuts", "Pretzel rods", "Rice cakes", "Cheese puffs", "Trail mixes", "Pork rinds", "Fig bars", "Celery sticks"]],
  ["vehicle", ["Minivans", "Tandem bikes", "Hovercrafts", "Golf carts", "Tugboats", "Unicycles", "Zambonis", "Ice cream trucks"]],
  ["bird", ["Pigeons", "Owls", "Seagulls", "Pelicans", "Flamingos", "Emus", "Crows", "Ducks"]],
  ["lawn ornament", ["Garden gnomes", "Birdbaths", "Plastic flamingos", "Sundials", "Pinwheels", "Stone frogs", "Gazing balls", "Tiny bridges"]],
  ["cheese", ["Goudas", "Bries", "Cheddars", "Blue cheeses", "Fetas", "String cheeses", "Swiss cheeses", "Mozzarellas"]],
  ["relative", ["Uncles", "Second cousins", "Great-aunts", "Nephews", "Stepbrothers", "Grandmothers", "In-laws", "Twins"]],
  ["dessert", ["Bundt cakes", "Cannolis", "Eclairs", "Rice puddings", "Cobblers", "Tiramisus", "Fruitcakes", "Sundaes"]],
  ["small appliance", ["Toasters", "Blenders", "Bread machines", "Waffle irons", "Crock pots", "Egg timers", "Electric kettles", "Salad spinners"]],
  ["office supply", ["Staplers", "Binder clips", "Hole punches", "Sticky notes", "Rubber bands", "Tape dispensers", "Thumbtacks", "Swivel chairs"]],
  ["building", ["Lighthouses", "Barns", "Gazebos", "Bowling alleys", "Windmills", "Toll booths", "Sheds", "Roller rinks"]]
];
const CLAIMS = [ // the claim, then the unit it is measured in
  ["hold the most grudges", "grudges per dozen"], ["have the most unexplained confidence", "confidence points out of 100"], ["tell the most lies", "fibs per hour"], ["keep the most secrets", "secrets per unit"], ["get the most unearned applause", "claps per week"], ["cause the most sighing", "sighs per household"],
  ["receive the most apologies", "sorries per day"], ["inspire the most poetry", "stanzas per year"], ["have ruined the most weddings", "weddings per decade"], ["start the most arguments", "arguments per 1,000 dinners"], ["attract the most geese", "geese per acre"], ["have failed the most background checks", "failures per 100 checks"],
  ["show up uninvited to the most meetings", "meetings per quarter"], ["get blamed for the most noise", "complaints per month"], ["are owed the most money", "dollars, before interest"], ["have the most fans in Nebraska", "fan letters per mile"], ["are the subject of the most rumors", "rumors per capita"], ["win the most staring contests", "wins per 100 stares"],
  ["have let down the most people", "letdowns per summer"], ["get the most mail", "postcards per week"], ["have survived the most falls down the stairs", "stairs per year"], ["are mentioned in the most wills", "mentions per 100 wills"], ["cause the most traffic", "honks per mile"], ["have the most suspicious alibis", "holes per story"]
];
const BAR_NOTES = [
  (u, last) => `Measured in ${u}. ${last} declined to comment.`, u => `Measured in ${u}, the international standard.`, (u, last) => `Measured in ${u}. ${last} are said to be “working on it.”`, u => `Measured in ${u}. Judges were blindfolded, for their own reasons.`,
  (u, last, first) => `Measured in ${u}. ${first} have retained a lawyer.`, u => `Measured in ${u}. Doug kept score.`, (u, last) => `Measured in ${u}. ${last} demanded a recount and did worse.`, u => `Measured in ${u}, then measured again because nobody wrote it down.`
];

/* ========== Trends and weekdays. MIX: "yodeling" + "in elevators" ========== */
const ACTIVITIES = [
  "yodeling", "napping", "whistling", "loud sighing", "tap dancing", "soup eating", "juggling", "bragging", "hat swapping", "arm wrestling", "slow clapping", "whispering", "unlicensed puppetry", "finger pointing", "joke explaining",
  "competitive humming", "sandwich trading", "dramatic exits", "spontaneous haircuts", "map folding", "air guitar", "pretending to be on the phone", "kazoo solos", "foot tapping", "gossip about geese", "interpretive dance", "leaning", "poetry", "melon thumping", "duck impressions"
];
const PLACES = [
  "in elevators", "at the dentist", "at weddings", "on ferries", "in line at the bank", "during board meetings", "at garden centers", "in parking garages", "near geese", "at the DMV", "in hot air balloons", "at yard sales", "in quiet libraries", "behind the gym", "at bus stops",
  "in other people's kitchens", "at mini golf", "on escalators", "in Nebraska", "at the aquarium", "during haircuts", "in the cheese aisle", "on tandem bikes", "at funerals for goldfish", "in rowboats"
];
const TRENDS = [
  "Sandwiches cut diagonally", "Decorative gourds per household", "Hats worn indoors", "Firm handshakes", "Formal complaints about ducks", "Use of the word “kerfuffle”", "Couches carried up the wrong stairs", "Conversations with houseplants", "Soup eaten with a fork", "Number of Dougs",
  "Public trust in ladders", "Average size of a novelty check", "Capes per capita", "Doors held open too early", "Gazebo sightings", "Pies left on windowsills", "Unsolicited facts about otters", "Towns with a giant fiberglass fish", "Trombones left on trains", "Confidence in gravy"
];
const CAUSES = [
  "Experts blame the wind.", "Researchers describe the mood as “concerned, but hungry.”", "The cause is unknown, though a man named Doug has been contacted.", "Analysts call it “a lot.”", "Nobody was asked to stop.", "Scientists have agreed not to look into it.", "The trend is expected to continue until someone notices.",
  "Economists say this is either very good or the other one.", "Officials have responded by folding their arms.", "The numbers were checked by someone's dad.", "Most of the change happened on one afternoon.", "Doug could not be reached, which is unlike him.", "A task force was formed and has since become a book club.", "Early warnings were mistaken for jazz.",
  "It has nothing to do with the geese, say the geese.", "Schools have been told to act natural.", "Historians place the turning point at a potluck.", "We turned the chart upside down and it got worse.", "Leaders are urging calm and, separately, snacks.", "No one over 40 is surprised."
];
const WEEK = [
  "sighs heard in offices", "dropping eggs", "naps that went too long", "explaining a joke", "pushing doors that say pull", "texts sent to the wrong Steve", "songs hummed incorrectly", "sandwich regret", "insulting a bird", "leftovers labeled out of spite", "losing a staring contest with a dog", "forgetting a neighbor's name",
  "buying a melon under pressure", "saying “living the dream”", "waving at strangers by mistake", "lids that don't fit anything", "finding a screw and not knowing from what", "ladder-related bragging", "unnecessary trips to the garage", "Doug"
];
const WEEK_NOTES = [
  () => `The busiest minute is ${int(1, 12)}:${String(int(0, 59)).padStart(2, "0")} p.m. Plan accordingly.`, () => "Experts recommend staying home, or going out, depending.", () => "Nobody can explain the Wednesday numbers.", () => "Figures are per 1,000 people, all of them tired.", () => "The pattern reverses in leap years and near water.", () => "Counting was done by hand, by one very patient woman.", () => "Weekend totals include brunch.", () => "Employers have been notified and did not care."
];

/* ========== Comparisons. MIX: "5 times as many ducks as mayors FACT" ========== */
const CREATURES = [
  "ducks", "mayors", "dentists", "plumbers", "scarecrows", "garden gnomes", "pigeons", "accountants", "lawn chairs", "ghosts", "trombones", "toasters", "clowns", "geese", "uncles", "magicians", "snowmen", "kazoos", "goats", "librarians",
  "mimes", "owls", "spoons", "wizards", "astronauts", "mannequins", "llamas", "referees", "pirates", "teapots", "cowboys", "canoes", "landlords", "raccoons", "barbers", "tubas"
];
const FACTS = [
  "have attended a parade", "have seen a comet", "are outside at 4 a.m.", "own property in Ohio", "have been to Nebraska", "have been asked to leave a library", "know a guy named Doug", "are in basements right now", "have been hit with a pie", "have ridden a train without paying", "have fallen off a pier", "are named Steve",
  "have been mistaken for a celebrity", "have been left at an airport", "have appeared in court", "are considered “good listeners”", "have been buried at sea", "are banned from bowling alleys", "have been to prom", "float", "have a statue somewhere", "have been photographed next to a giant fish", "are up for adoption", "have survived a tornado", "get invited back"
];
const MEDDLERS = ["raccoon", "cousin", "marching band", "strong breeze", "substitute mayor", "traveling salesman", "very confident child", "goose", "man with a clipboard", "second, taller raccoon", "barbershop quartet", "retired wizard"];
const VERSUS_NOTES = [
  () => `The gap has widened every year since ${int(1961, 2012)}, when a ${one("meddlers", MEDDLERS)} got involved.`, (a, b) => `${cap(b)} say the count was rigged by ${a}.`, () => "We stopped counting when it got dark.", (a, b) => `Both ${a} and ${b} have asked us to drop it.`, a => `Spokespeople for the ${a} called the figure “flattering.”`, () => `A ${one("meddlers", MEDDLERS)} was counted twice and then released.`, (a, b) => `Scientists once had to separate the ${a} from the ${b} by hand.`, () => "The circles are to scale. The truth is not."
];

/* ========== Lifetime: "The average person spends N years ___" ========== */
const LIFETIME = [
  "looking for the thing they are holding", "waiting for soup to cool", "untangling cords", "pretending to know a song", "deciding what to watch", "standing in a room wondering why they came in", "saying goodbye at the door", "reading the back of the shampoo bottle", "trying to find the end of the tape", "reading menus they have already memorized",
  "nodding at mechanics", "pressing the crosswalk button again", "moving a chair slightly", "being “on the way”", "searching for a matching lid", "waiting for a jar to give up", "thinking of a comeback in the shower", "reading the same paragraph", "holding a door for someone too far away", "patting their pockets",
  "explaining which Steve they mean", "pretending to check the time", "losing to a ketchup bottle", "guessing what that light switch does", "peeling a sticker that will not peel", "looking at a hole in a sock", "saying “no, you go ahead”", "trying to fold a fitted sheet", "walking back to check the stove", "looking for parking near the other parking",
  "agreeing with a dentist", "wondering if that was thunder", "trying to remember an actor's name", "adjusting a thermostat in secret", "scrolling past the recipe's life story", "waiting for someone to finish a story about a boat", "laughing half a second late", "shaking a nearly empty bottle", "trying to look natural in photos", "choosing a watermelon"
];
const LIFE_NOTES = [
  n => `That is ${fmt(n * 8766)} hours, not counting holidays.`, () => "Most of it happens on weekends.", () => "Doug is already past his limit.", n => `That is enough time to walk to the moon ${int(2, 5)} times, if it stayed put.`, () => "Doctors say this is “about right.”", n => `Left-handed people finish in ${n - 1}.`, () => "It cannot be refunded, though many have tried.", () => "Previous generations did it in half the time, uphill."
];

/* ========== Quick facts: how to make the number, then the text ========== */
// MIX: "41.7% of THINGS STATES."
const THINGS = [
  "squirrels", "toasters", "owls", "umbrellas", "mailboxes", "lampposts", "casseroles", "pigeons", "scarecrows", "doorbells", "ladders", "wet floor signs", "elevators", "lawn gnomes", "trombones", "shopping carts", "ceiling fans", "wedding cakes", "ducks", "garden hoses",
  "coat racks", "traffic cones", "left shoes", "stuffed animals", "barn doors", "canoes", "bagels", "mannequins", "sundials", "park benches", "gravy boats", "parrots", "piñatas", "weather vanes", "bowling pins", "turnips"
];
const STATES = [
  "are running late", "feel underused", "are keeping a secret", "are faking it", "would prefer a nap", "are being watched by a goose", "peaked in 1987", "know what you did", "have never been to Ohio", "are doing their best", "are somebody's favorite", "are smaller than advertised", "could use a compliment", "are technically antiques",
  "are in the wrong house", "have been moved slightly since you last looked", "are lying about their age", "used to be in a band", "are just here for the snacks", "have met Doug", "belong to a man in Nebraska", "are not speaking to each other", "would do it all again", "are emotionally available", "are facing north for some reason", "have a twin somewhere"
];
const QUICK = [
  [pct, "of statistics about owls were written by owls."],
  [pct, "of people nodding along did not hear you."],
  [pct, "of left turns are emotional decisions."],
  [pct, "of shortcuts are longer but have better cows."],
  [pct, "of all advice is about tires."],
  [pct, "of secrets are about casseroles."],
  [pct, "of “quick questions” are neither."],
  [pct, "of hammocks have won."],
  [() => int(101, 138) + "%", "of people give 100%, according to people."],
  [() => int(102, 480) + "%", "more effort goes into avoiding a chore than doing it."],
  [() => int(3, 19) + " lbs", "is the average weight of a grudge."],
  [() => int(2, 9) + " lbs", "of a typical suitcase is “just in case.”"],
  [() => int(40, 400) + " lbs", "of mashed potatoes are lost at sea each week."],
  [() => int(12, 88) + " mph", "is the top speed of a motivated casserole."],
  [() => int(3, 11) + " mph", "is how fast a rumor travels through a church picnic."],
  [() => int(19, 61) + " mph", "is the speed at which a hat becomes the wind's hat."],
  [() => fmt(int(1200, 9800)), "jars are opened each hour by someone after “I loosened it.”"],
  [() => fmt(int(21, 640)), "people are stuck in a turtleneck right now."],
  [() => fmt(int(2, 14)), "people know how the fondue set works."],
  [() => fmt(int(300, 4000)), "Steves are being confused with other Steves at this moment."],
  [() => fmt(int(11, 90)), "geese could, in theory, run a small airport."],
  [() => fmt(int(1100, 8600)), "wedding toasts each year include the phrase “long story short.”"],
  [() => r(1.2, 8.9).toFixed(1), "is the number of geese the average adult believes they could defeat."],
  [() => r(2.1, 6.8).toFixed(1), "is the average number of chairs in a chair."],
  [() => r(0.2, 0.9).toFixed(1), "is how many friends a ventriloquist has, after adjustments."],
  [() => "1 in " + int(4, 40), "doorbells is rung purely for the sound."],
  [() => "1 in " + int(5, 30), "ladders is afraid of heights."],
  [() => "1 in " + int(3, 12), "maps has given up on Delaware."],
  [() => "1 in " + int(6, 50), "yawns is a tactic."],
  [() => "1 in " + int(8, 60), "snowmen asks for a scarf and means it."],
  [() => "1 in 1", "Dougs is Doug."],
  [() => int(14, 96) + " ft", "is how far a whispered secret travels at a barbecue."],
  [() => int(3, 22) + " ft", "is the safe distance from a man with a new drone."],
  [() => int(200, 900) + " ft", "of string is needed for no reason in particular."],
  [() => int(6, 47) + " min", "is the average time between buying a kayak and regretting it."],
  [() => int(9, 55) + " min", "is how long it takes to leave a house after saying “let's go.”"],
  [() => int(2, 14) + " min", "is the longest anyone has enjoyed a bagpipe indoors."],
  [() => r(2, 9).toFixed(1) + " sec", "is how long a person can hold a watermelon with dignity."],
  [() => r(0.3, 2.9).toFixed(1) + " sec", "is how long it takes a dog to learn the word “cheese.”"],
  [() => int(3, 8) + " sec", "is how long a fern remembers your face."],
  [() => "$" + fmt(int(140, 2900)), "in loose change lives inside the typical recliner."],
  [() => "$" + int(4, 60), "is the fair market value of a good stick."],
  [() => "$" + fmt(int(1200, 9900)), "is spent per household on lids."],
  [() => "$0." + int(11, 89), "is the true cost of “no offense.”"],
  [() => int(2, 11) + "x", "more soup is spilled on white shirts than on all other shirts."],
  [() => int(3, 15) + "x", "more people own a tuxedo T-shirt than will say so."],
  [() => int(2, 7) + "x", "louder is how a chip bag sounds after midnight."],
  [() => int(31, 79) + " yrs", "is the average age of a garage sale waffle iron."],
  [() => int(4, 26) + " yrs", "is how long a “temporary” shelf lasts."],
  [() => int(80, 200) + " yrs", "is the life expectancy of a fruitcake."],
  [() => int(61, 99) + "°F", "is the temperature at which dads mention the thermostat."],
  [() => int(102, 190) + "°F", "is the core temperature of a pizza roll that looked ready."],
  [() => int(4, 19) + " cups", "of coffee separate a committee from a decision."],
  [() => int(2, 8) + " naps", "is the recommended daily allowance, per cats."],
  [() => int(11, 48) + " dB", "is the volume of a polite cough that means something."]
];

/* ========== Live counters: how many happen per second, then the text ========== */
const LIVE = [
  [[2, 9], "shopping carts chosen with one bad wheel"], [[11, 40], "people saying “no worries” while worrying"], [[0.4, 2], "standoffs won by geese"], [[5, 22], "pens borrowed forever"], [[1, 6], "toes introduced to coffee tables"], [[20, 70], "chips eaten over the sink"],
  [[3, 12], "emails opened, sighed at and closed"], [[0.2, 1], "kayaks purchased optimistically"], [[4, 15], "dogs told they are good"], [[1, 5], "lids put on the wrong container"], [[2, 8], "jokes explained, making it worse"], [[6, 25], "doors pushed that said pull"],
  [[0.1, 0.6], "hats lost to bridges"], [[8, 30], "naps described as “just resting my eyes”"], [[1, 4], "Steves mistaken for other Steves"], [[0.3, 2], "pies cooling on windowsills"], [[15, 60], "phones checked for no reason"], [[2, 7], "melons thumped by people who don't know what to listen for"],
  [[0.05, 0.3], "trombones left on trains"], [[3, 14], "leftovers labeled, then eaten by someone else"], [[5, 18], "strangers waved at by mistake"], [[1, 3], "ladders borrowed and never discussed again"], [[9, 35], "“quick questions” that were not quick"], [[0.5, 3], "owls blamed for something"],
  [[2, 10], "socks lost in pairs, which is harder"], [[0.02, 0.2], "gazebos entered with no plan"], [[4, 16], "songs sung with the wrong words, confidently"], [[7, 28], "fridges opened to see if anything changed"], [[0.1, 0.9], "casseroles brought as an apology"], [[1, 6], "parallel parks narrated out loud"]
];

/* ====================================================================
   ALMOST BELIEVABLE: still invented, but told with a straight face.
   Keep these harmless: nothing about health, safety, money or real brands.
   ==================================================================== */

// MIX: "63% of EVERYDAY ORDINARY"
const EVERYDAY = [
  "adults", "commuters", "homeowners", "office workers", "grocery shoppers", "parents", "college students", "pet owners", "coffee drinkers", "frequent flyers", "renters", "home cooks", "gardeners", "moviegoers", "early risers", "night owls", "remote workers", "restaurant servers", "new drivers", "oldest siblings",
  "youngest siblings", "grandparents", "hotel guests", "book club members", "weekend cyclists", "teachers", "people who live alone", "baristas", "campers", "concertgoers"
];
const ORDINARY = [
  "sleep on the same side of the bed every night", "have reheated the same coffee twice", "skip the instructions until something goes wrong", "have kept a jar because it was a nice jar", "sit in the same seat even when others are open", "know their childhood phone number but not their partner's", "turn the music down to look for an address",
  "have walked into a room and forgotten why this week", "use the same three recipes most weeks", "have rewatched a show instead of starting a new one", "check the weather even when staying in", "own a kitchen gadget they have used once", "say they read the terms and did not", "arrive at the airport earlier than they need to", "keep a bag full of other bags",
  "reread a message after sending it", "have a chair that is only for clothes", "press the elevator button when it is already lit", "have pretended to recognize someone", "eat lunch at their desk at least twice a week", "have more than 1,000 unread emails", "put off a phone call for over a week", "take the longer route to avoid a left turn",
  "have the same song stuck in their head by noon", "buy produce they end up throwing out", "have given a gift they were given", "set more than one alarm", "have never changed their ringtone", "save the best bite for last", "have said “we should catch up” and not caught up", "look in the fridge more than five times a day", "take a photo of a menu and never look at it again",
  "can name their neighbor's dog but not their neighbor", "have left a party without saying goodbye", "finish other people's fries", "own at least one unopened board game", "have worn a shirt with the tag still on", "prefer the corner booth", "pack twice as much as they need", "hold their phone while looking for their phone"
];
const ORDINARY_NOTES = [
  n => `Up from ${Math.max(4, n - int(3, 11))}% five years ago.`, () => "The pattern held in every region surveyed.", () => `Among people who live alone, the figure is ${int(4, 18)} points higher.`, () => "Most said they had never told anyone.", n => `Only ${Math.max(2, Math.round((100 - n) / 3))}% said they planned to change.`, () => "The habit usually starts in a person's late twenties.",
  () => `It happens most often between ${int(6, 9)} and ${int(10, 11)} p.m.`, () => `About ${int(21, 48)}% of them assumed everyone does this.`, () => "Couples tended to blame each other.", () => "Researchers had expected the opposite."
];

const REAL_TRENDS = [
  "Average time spent choosing a movie", "Handwritten grocery lists", "Number of pillows per bed", "Books bought but not finished", "Voicemails left per person", "Average length of a goodbye", "Homes with a dedicated junk drawer", "Reusable bags owned per household", "People who answer unknown numbers", "Average number of open browser tabs",
  "Sit-down breakfasts on weekdays", "Remote controls per living room", "Birthday cards sent by mail", "Coffee mugs per cabinet", "Couples with a shared calendar", "Socks bought in bulk", "Print-outs of driving directions", "Thermostat adjustments per day", "Houseplants per apartment", "Meals photographed before eating"
];
const REAL_CAUSES = [
  "Most of the shift happened in the first three years.", "Researchers point to smaller kitchens and longer commutes.", "The trend is strongest in mid-sized cities.", "Households with children moved first.", "Analysts expect it to level off by the end of the decade.", "The rate of change has slowed since last spring.", "The steepest jump came during a single winter.", "Similar patterns appear in two other countries."
];
const REAL_WEEK = [
  "grocery runs", "returning online orders", "forgetting a password", "ordering pizza", "starting a new diet", "cleaning out the fridge", "calling a parent", "losing an umbrella", "sleeping through an alarm", "rescheduling a dentist appointment", "laundry left in the washer", "buying a plant", "leftovers for dinner", "canceling plans", "running late"
];
const REAL_WEEK_NOTES = [
  () => `The quietest hour is ${int(1, 5)} a.m.`, () => "The pattern has barely moved in ten years.", () => "Figures are per 1,000 adults.", () => "Holidays shift the peak by about a day.", () => "The effect disappears in summer.", () => `Rain raises the total by about ${int(6, 24)}%.`
];
const REAL_LIFETIME = [
  "waiting in lines", "on hold", "looking for parking", "in the kitchen", "choosing what to wear", "stopped at red lights", "waiting for water to boil", "doing laundry", "searching for lost items", "in the shower", "standing in front of an open fridge", "listening to other people's phone calls", "waiting for a web page to load", "planning what to say next", "in the car on the same five roads"
];
const REAL_LIFE_NOTES = [
  n => `That works out to about ${Math.round(n / 80 * 1440)} minutes a day.`, () => "The total is slightly lower for people who live in small towns.", () => "Most people guess less than half of that.", () => "Nearly a third of it happens before age 25.", () => "The estimate has held steady since the 1990s."
];
DONUTS.push(
  ["How people eat a sandwich", ["corner first", "middle first", "crust last", "two halves at once", "with a fork"]],
  ["Where people do their best thinking", ["the shower", "driving", "in bed", "on a walk", "at a desk"]],
  ["First thing people do at a hotel", ["check the view", "test the bed", "find the outlets", "open every drawer", "adjust the thermostat"]],
  ["Why people are late", ["couldn't find keys", "one more thing", "traffic", "wrong about the time", "never left on time before"]],
  ["What's on the fridge door", ["magnets", "a takeout menu", "an old photo", "a child's drawing", "a calendar from last year"]],
  ["Who controls the thermostat", ["one person, openly", "one person, secretly", "nobody, officially", "whoever is cold", "a landlord"]],
  ["How people organize books", ["by size", "by color", "by author", "in piles", "not at all"]],
  ["What gets left at airport security", ["belts", "water bottles", "jackets", "laptops", "one shoe"]],
  ["Most common reply to “how are you?”", ["“good”", "“busy”", "“tired”", "“can't complain”", "a list of complaints"]],
  ["Where the spare key is", ["under the mat", "with a neighbor", "in a fake rock", "in the car", "inside the house"]]
);

const REAL_QUICK = [
  [pct, "of umbrellas are lost within a year of purchase."], [pct, "of recipes are changed the first time they are made."], [pct, "of to-do lists include something already done."], [pct, "of houseplants are named by the second owner."], [pct, "of people can't remember the last time they used a stapler."], [pct, "of shopping carts are returned without being asked."],
  [pct, "of puzzles are missing a piece by their third assembly."], [pct, "of office kitchens have a mug nobody claims."], [pct, "of phone calls now begin with “can you hear me?”"], [pct, "of vacation photos are never looked at again."], [pct, "of garage doors are opened more often than front doors."], [pct, "of board games end before the last turn."],
  [pct, "of library books come back with a bookmark still inside."], [pct, "of hotel guests never open the closet."], [pct, "of people stir clockwise."], [pct, "of doorbells are answered by whoever is farthest away."], [pct, "of birthday candles are used more than once."], [pct, "of gloves are lost one at a time."],
  [() => int(7, 19) + " min", "is the average time spent picking something to watch."], [() => int(3, 9) + " min", "is the average length of a goodbye at the front door."], [() => int(11, 34) + " min", "is how long the average person waits before asking for help in a store."], [() => int(2, 6) + " min", "of a typical meeting are spent waiting for one more person."],
  [() => int(4, 12), "is the average number of pens in a kitchen drawer, of which two work."], [() => int(9, 27), "is the average number of mugs in a two-person home."], [() => int(3, 7), "is the number of remotes in a typical living room."], [() => int(5, 16), "is how many times a day the average person opens the fridge."], [() => int(14, 41), "is the average number of browser tabs open by Friday."],
  [() => r(1.3, 3.8).toFixed(1), "is the average number of unread books on a nightstand."], [() => r(2.2, 5.4).toFixed(1), "is how many times a typical recipe is checked while cooking."], [() => r(1.1, 2.9).toFixed(1), "is the average number of trips from the car to carry in groceries."],
  [() => "1 in " + int(3, 9), "people has never used the good scissors for anything good."], [() => "1 in " + int(4, 14), "houses has a light switch nobody can explain."], [() => "1 in " + int(5, 20), "library books was last checked out over a decade ago."], [() => "1 in " + int(6, 18), "couples met in a line."], [() => "1 in " + int(3, 11), "suitcases comes home with something unworn."],
  [() => int(11, 39) + "%", "more pizza is ordered when it rains."], [() => int(6, 28) + "%", "more coffee is sold on Mondays than on Fridays."], [() => int(8, 33) + "%", "of every wardrobe gets worn in a typical month."], [() => "$" + int(12, 74), "in loose change is left in the average car."], [() => "$" + int(31, 190), "worth of unused gift cards sits in the typical home."],
  [() => int(2, 5) + " yrs", "is the average age of the oldest item in a freezer."], [() => int(6, 17) + " yrs", "is how long people keep a box of unidentified cables."], [() => int(9, 24) + " days", "is the average gap between “let's get lunch” and lunch."], [() => int(3, 8) + " days", "is how long it takes to put away a suitcase."], [() => fmt(int(1100, 4800)), "steps a day are taken inside the average person's own home."]
];

/* ====================================================================
   COMPLETELY UNHINGED
   ==================================================================== */

GROUPS.push(
  "wizards with a day job", "men who have been launched from a cannon", "people raised by one very patient swan", "haunted dolls", "time travelers", "retired pirates", "people currently inside a horse costume", "twins who share one hat", "competitive eaters of soup", "mayors of towns that don't exist", "ghosts with roommates", "people who won a goat", "moon landlords", "clowns on their lunch break", "knights"
);
HABITS.push(
  "have been sued by a lake", "legally own a Tuesday", "have married a lighthouse for tax reasons", "can smell the future, but only on Thursdays", "have been replaced by three otters in a coat", "keep a smaller person in the pantry for advice", "have fought the moon and consider it a draw", "are 40% soup by volume", "have swallowed a trombone on a dare",
  "owe money to a swan", "were once mayor of a pond", "have a second skeleton in storage", "believe gravity is a rumor", "have been banned from the ocean", "turn into a slightly different person near cheese", "have outlived nine identical hamsters", "pay rent to a crow", "have a horse on speed dial", "have been knighted by a vending machine",
  "can only whistle in Portuguese", "have eaten a map to keep a secret", "were assembled from a kit", "have sold the same bridge twice", "keep bees in the car “just in case”", "have seen what is behind the moon and it's another, shyer moon"
);
PEOPLE_NOTES.push(
  () => "The survey was conducted by owl.", () => "All of them were standing in the same canoe.", () => "The questionnaire was eaten shortly after.", () => "Several respondents turned out to be one tall respondent.", () => "We have since returned the horse.", () => `${int(2, 9)} respondents evaporated.`
);
ORGS.push(
  "Three Otters in a Lab Coat", "The Moon (Retired)", "Institute for Horses Who Know Things", "A Voice from the Well", "Grand Council of Geese", "Bureau of Weather That Already Happened", "University of Downstairs", "The Lake", "Ministry of Wet Paper", "International Lasagna Tribunal"
);
DONUTS.push(
  ["What the moon is made of", ["cheese", "older moon", "echoes", "a second, worse cheese", "cardboard", "debt"]],
  ["What's inside a trombone", ["spit", "wind, stored", "a smaller trombone", "a note from 1911", "bees", "applause"]],
  ["Who built the pyramids", ["Doug", "very tall geese", "a group project", "one guy, mostly", "the pyramids", "cousins"]],
  ["What the ocean wants", ["your hat", "a hug", "its spoons back", "silence", "jazz", "Nebraska"]],
  ["Current owners of the sun", ["a man in Tulsa", "bees", "nobody will say", "the other sun", "a holding company", "plants"]],
  ["What horses discuss at night", ["us", "stairs", "the incident", "oats, in code", "hat prices", "who is really driving"]],
  ["How wizards get to work", ["bus", "smoke", "a disappointed owl", "already there", "carpool", "they live in the office"]],
  ["What thunder is", ["sky furniture", "a giant bowling a split", "two clouds arguing", "Doug, upstairs", "a big door", "leftover Tuesday"]],
  ["What's in the fog", ["more fog", "a brass band", "your old gym teacher", "boats, being coy", "a door", "soup"]],
  ["Causes of the Great Pudding Flood", ["a lid", "hubris", "a second lid", "one determined swan", "poor signage", "pudding"]]
);
ACTIVITIES.push("summoning a minor wizard", "unicycle repossession", "synchronized panicking", "cape inspections", "ham-based diplomacy", "lasagna folding", "goose negotiations", "illegal moonwalking", "sword swapping", "screaming in cursive");
PLACES.push("inside a whale", "on the moon", "in a haunted gazebo", "at the bottom of a well", "aboard a runaway parade float", "in someone else's dream", "during a solar eclipse", "in a ball pit");
TRENDS.push("Ghosts per attic", "Swans entering politics", "Houses built entirely of doors", "Duels over gravy", "Horses with opinions", "Cannons sold as furniture", "Days that end in soup", "Number of suns visible from Ohio", "Legally binding limericks", "Wizards claiming unemployment", "Lakes pressing charges", "Haunted canoes returned for store credit");
CAUSES.push("The swan has been questioned and released.", "Time stopped briefly in the middle, which may have affected the data.", "The last number is still screaming.", "A wizard has taken partial responsibility.", "The chart was drawn by a horse under oath.", "It is also true underwater.");
WEEK.push("being chased by a wheel of cheese", "spontaneous knighthood", "duels", "accidentally adopting a goat", "ghost weddings", "losing a hand of cards to a crow", "unexpected cannons", "the moon being weird about it");
WEEK_NOTES.push(() => "An eighth day was found but asked to be left out.", () => "On this day, geese walk among us, as on all days.", () => "The bars have been fed and are calm.");
CREATURES.push("krakens", "swans", "knights", "haunted dolls", "cannons", "lasagnas", "moons", "centaurs", "submarines", "werewolves");
FACTS.push("have eaten a piano", "have been elected by accident", "are secretly two smaller ones", "have fought a bus and won", "are legally weather", "can smell jazz", "have been launched into space twice", "were here before the river", "have escaped from a bakery", "are owed an apology by France");
LIFETIME.push(
  "being mistaken for a coat rack", "inside a mascot costume", "falling, in total", "under the authority of a goose", "disguised as a taller man", "arguing with a horse about money", "in a witness box", "shouting “wrong wizard”", "being carried by a crowd", "trapped in a conversation about sand", "underneath a piano", "on the run from a small parade"
);
LIFE_NOTES.push(() => "Swans do it in an afternoon.", () => "This does not include time spent as a ghost.", n => `The record is ${n * 9} years, held by a hedge.`);

const WACKY_QUICK = [
  [pct, "of the ocean is just the bottom, standing up."], [pct, "of horses know your real name."], [pct, "of thunder is a man upstairs named Doug."], [pct, "of lakes are one lake, moving quickly."], [pct, "of wizards are just tall."], [pct, "of haunted houses are owned by a ghost with other properties."], [pct, "of the alphabet is filler."],
  [pct, "of swans have hired someone."], [pct, "of mountains are napping."], [pct, "of lasagna is structural."], [pct, "of Wednesday takes place underground."], [pct, "of knights are hollow."], [pct, "of mirrors are guessing."], [pct, "of submarines are boats that gave up."], [pct, "of fog has an appointment somewhere else."],
  [() => int(130, 900) + "%", "of all ham is unaccounted for."], [() => "0%", "of geese have apologized."], [() => "1 in " + int(5, 40), "lighthouses is trying to leave."], [() => "1 in " + int(6, 30), "cowboys is three foxes and a belt."], [() => "1 in " + int(9, 70), "bridges has been somewhere else this whole time."], [() => "1 in " + int(4, 20), "pies screams, but very quietly."],
  [() => fmt(int(3, 19)), "moons have been returned without a receipt."], [() => fmt(int(200, 900)), "people are currently being carried off by one determined swan."], [() => fmt(int(40, 99)), "bees, working together, can drive a sedan."], [() => fmt(int(1100, 7400)), "pianos fall each year in search of someone specific."], [() => fmt(int(11, 48)), "mayors can fit in a mayor."], [() => "4", "people have seen the number after 9 up close."],
  [() => int(31, 99) + " mph", "is the cruising speed of a furious gazebo."], [() => int(700, 990) + " mph", "is how fast a grandmother can deny she is cold."], [() => int(40, 300) + " tons", "of jazz are dumped into the sea annually."], [() => int(2, 12) + " tons", "is the weight of the average secret about a horse."], [() => int(300, 800) + " lbs", "of eyebrows are exported from Nebraska each spring."],
  [() => int(9, 40) + " ft", "is the height of the tallest short man."], [() => int(4, 13) + " miles", "of intestine are inside a typical accordion."], [() => int(600, 900) + " yrs", "is the age of the oldest living sandwich."], [() => int(3, 11) + " yrs", "is the sentence for impersonating a lake."], [() => int(2, 9) + " sec", "is how long the sun blinks, and nobody mentions it."],
  [() => "$" + fmt(int(3, 80)), "will get you a used thunderstorm."], [() => "$" + fmt(int(1200, 9800)), "is owed by the moon in back rent."], [() => "-" + int(2, 9), "is the number of times anyone has needed a second harp."], [() => int(3, 9) + "x", "more doors exist than places to go."], [() => int(5, 20) + "x", "stronger is a goose that has been to college."],
  [() => int(101, 210) + "°F", "is the temperature of a lie about fishing."], [() => int(12, 60) + " dB", "is the sound of a turnip thinking."], [() => int(3, 17) + " cups", "of yesterday remain in the average teapot."], [() => int(2, 6) + " wolves", "is the legal limit per carpool."], [() => int(7, 30) + " forks", "is considered “a lot of forks” in maritime law."]
];
LIVE.push(
  [[0.02, 0.1], "pianos falling toward someone specific"], [[0.3, 2], "wizards asked to take it outside"], [[0.1, 0.8], "horses who have said too much"], [[1, 5], "ghosts bumping into a newer ghost"], [[0.01, 0.06], "lakes changing their story"], [[0.5, 3], "ham sightings, unconfirmed"],
  [[6, 24], "password resets ending in the old password"], [[10, 45], "cups of coffee reheated a second time"], [[4, 20], "socks entering a dryer for the last time"], [[12, 50], "people walking into a room and forgetting why"], [[3, 11], "grocery lists left on the counter"], [[2, 9], "birthday cards bought on the day"]
);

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
  recent[name] = [...got, ...seen.filter(i => !got.includes(i))].slice(0, Math.floor(list.length * .75));
  return got.map(i => list[i]);
}
const one = (name, list) => draw(name, list)[0];

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const cap = s => s[0].toUpperCase() + s.slice(1);
const THIS_YEAR = new Date().getFullYear();
const doing = () => `${one("activities", ACTIVITIES)} ${one("places", PLACES)}`;

/* ---------- One maker per chart type ---------- */
const MAKERS = {
  people() {
    const n = int(12, 94), real = Math.random() < .45; // about half are told with a straight face
    return { n, title: real ? `${n}% of ${one("everyday", EVERYDAY)} ${one("ordinary", ORDINARY)}` : `${n}% of ${one("groups", GROUPS)} ${one("habits", HABITS)}`, note: real ? one("ordinaryNotes", ORDINARY_NOTES)(n) : one("peopleNotes", PEOPLE_NOTES)(n), alt: `${n} of 100 figures filled in` };
  },
  oneIn() {
    const n = int(3, 10);
    return { n, title: `Only 1 in ${n} ${one("groups", GROUPS)} will admit they ${one("habits", HABITS)}`, note: one("oneInNotes", ONEIN_NOTES)(), alt: `1 of ${n} figures highlighted` };
  },
  donut() {
    const [title, all] = one("donuts", DONUTS);
    const names = shuffle([...all]).slice(0, 4), w = names.map(() => r(1, 6)), sum = w.reduce((a, b) => a + b);
    const v = w.map(x => Math.round(x / sum * 100)).sort((a, b) => b - a);
    v[0] += 100 - v.reduce((a, b) => a + b);
    const rows = names.map((name, i) => ({ name, v: v[i] }));
    return { rows, title, note: one("donutNotes", DONUT_NOTES)(names[0].replace(/[“”]/g, "")), alt: rows.map(x => `${x.name} ${x.v}%`).join(", ") };
  },
  bars() {
    const [kind, all] = one("pools", POOLS), [claim, unit] = one("claims", CLAIMS);
    let v = int(78, 99);
    const rows = shuffle([...all]).slice(0, 5).map(name => { const x = { name, v }; v = Math.max(4, v - int(6, 21)); return x; });
    return { rows, title: `${rows[0].name} ${claim} of any ${kind}`, note: one("barNotes", BAR_NOTES)(unit, rows[4].name, rows[0].name), alt: rows.map(x => `${x.name} ${x.v}`).join(", ") };
  },
  line() {
    const up = Math.random() < .65, years = int(9, 16), start = THIS_YEAR - years;
    const a = up ? int(8, 24) : int(70, 96), b = up ? int(66, 97) : int(6, 24);
    const pts = Array.from({ length: years + 1 }, (_, i) => {
      const t = i / years, edge = i === 0 || i === years;
      return { year: start + i, v: Math.max(3, Math.min(99, Math.round(a + (b - a) * t * t * (3 - 2 * t) + (edge ? 0 : r(-9, 9))))) };
    });
    const change = Math.round(Math.abs(b - a) / a * 100);
    const real = Math.random() < .35;
    const what = real ? one("realTrends", REAL_TRENDS) : Math.random() < .55 ? cap(doing()) : one("trends", TRENDS);
    return { pts, title: `${what}: ${up ? "up" : "down"} ${change}% since ${start}`, note: real ? one("realCauses", REAL_CAUSES) : one("causes", CAUSES), alt: `Line going ${up ? "up" : "down"} from ${a} in ${start} to ${b} in ${THIS_YEAR}` };
  },
  versus() {
    const [a, b] = draw("creatures", CREATURES, 2), x = int(2, 9), small = int(11, 99) * 100;
    return { a: cap(a), b: cap(b), va: small * x, vb: small, x, title: `${x} times as many ${a} as ${b} ${one("facts", FACTS)}`, note: one("versusNotes", VERSUS_NOTES)(a, b), alt: `${a} ${fmt(small * x)}, ${b} ${fmt(small)}` };
  },
  week() {
    const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], peak = int(0, 6);
    const rows = names.map((name, i) => ({ name, v: i === peak ? int(88, 99) : int(14, 72) }));
    const real = Math.random() < .35;
    const what = real ? one("realWeek", REAL_WEEK) : Math.random() < .5 ? doing() : one("week", WEEK);
    return { rows, peak, title: `${names[peak]} is the peak day for ${what}`, note: one(real ? "realWeekNotes" : "weekNotes", real ? REAL_WEEK_NOTES : WEEK_NOTES)(), alt: rows.map(x => `${x.name} ${x.v}`).join(", ") };
  },
  life() {
    const n = int(2, 14), real = Math.random() < .3;
    return { n, title: `The average person spends ${n} years ${real ? one("realLife", REAL_LIFETIME) : one("life", LIFETIME)}`, note: one(real ? "realLifeNotes" : "lifeNotes", real ? REAL_LIFE_NOTES : LIFE_NOTES)(n), alt: `${n} of 80 years filled in` };
  }
};

function makeEdition() {
  const slides = shuffle(Object.keys(MAKERS)).map(kind => ({
    kind, ...MAKERS[kind](),
    source: `Source: ${one("orgs", ORGS)}, ${THIS_YEAR}. Based on ${fmt(int(212, 9870))} interviews, ${int(3, 60)} of them voluntary.`
  }));
  const written = [...draw("quick", QUICK, 2), ...draw("realQuick", REAL_QUICK, 2), ...draw("wackyQuick", WACKY_QUICK, 2)].map(([n, text]) => ({ n: n(), text }));
  const states = draw("states", STATES, 2);
  const mixed = draw("things", THINGS, 2).map((thing, i) => ({ n: pct(), text: `of ${thing} ${states[i]}.` }));
  const edition = {
    slides,
    facts: shuffle([...written, ...mixed]),
    live: draw("live", LIVE, 3).map(([[a, b], text]) => ({ rate: r(a, b), text })),
    number: int(1000, 99999),
    fake: r(97, 99.9).toFixed(1)
  };
  try { localStorage.setItem("nickstats-recent", JSON.stringify(recent)); } catch {}
  return edition;
}
