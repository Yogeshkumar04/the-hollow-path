export type NavItem = {
  label: string;
  href: string;
};

export type Character = {
  slug: string;
  name: string;
  role: string;
  wound: string;
  weapon: string;
  echo: string;
  quote: string;
  alignment: string;
  faction: string;
  status: string;
  danger: number;
  trust: number;
  firstSeen: string;
  portraitPosition: string;
  summary: string;
  dossier: {
    origin: string;
    objective: string;
    contradiction: string;
    hiddenMotive: string;
  };
  stats: {
    survival: number;
    echoControl: number;
    combat: number;
    secrecy: number;
  };
  powerProgression: PowerProgressionStep[];
  arcEvolution: ArcEvolutionStep[];
  timeline: CharacterTimelineEvent[];
};

export type PowerProgressionStep = {
  stage: string;
  name: string;
  cost: string;
  description: string;
  stability: number;
};

export type ArcEvolutionStep = {
  arc: string;
  title: string;
  state: string;
  change: string;
};

export type CharacterTimelineEvent = {
  id: string;
  label: string;
  title: string;
  description: string;
  type: "memory" | "combat" | "betrayal" | "revelation";
};

export type Relationship = {
  source: string;
  target: string;
  label: string;
  tension: number;
  type: "ally" | "rival" | "mentor" | "unknown";
};

export type CharacterGraphNode = {
  slug: string;
  x: number;
  y: number;
};

export type Region = {
  id: string;
  name: string;
  danger: string;
  coordinates: string;
  description: string;
  x: number;
  y: number;
};

export type WorldRegion = Region & {
  kingdomId: string;
  floorId: string;
  climate: string;
  entryCondition: string;
  survivalRule: string;
  landmarks: string[];
  threats: string[];
  secrets: string[];
};

export type HollowFloor = {
  id: string;
  depth: string;
  name: string;
  subtitle: string;
  description: string;
  pressure: number;
  traversal: string;
  knownRegions: string[];
};

export type Kingdom = {
  id: string;
  name: string;
  ruler: string;
  doctrine: string;
  influence: number;
  danger: number;
  capital: string;
  description: string;
  sigil: string;
  agenda: string;
};

export type HiddenSecret = {
  id: string;
  regionId: string;
  title: string;
  clue: string;
  reveal: string;
  classification: "whisper" | "forbidden" | "catastrophic";
};

export type LoreTimelineEvent = {
  id: string;
  era: string;
  title: string;
  description: string;
  consequence: string;
  regionId: string;
};

export type ChapterBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "quote";
      text: string;
      attribution?: string;
    }
  | {
      type: "divider";
    };

export type Chapter = {
  slug: string;
  number: number;
  title: string;
  arc: string;
  summary: string;
  status: "available" | "locked";
  publishedAt: string;
  readingTime: string;
  wordCount: number;
  narrationSrc?: string;
  contentWarnings: string[];
  blocks: ChapterBlock[];
};

export type EchoStage = {
  stage: string;
  title: string;
  cost: string;
  description: string;
};

export type Arc = {
  number: string;
  title: string;
  status: string;
  detail: string;
};

export const navItems: NavItem[] = [
  { label: "Story", href: "/#story" },
  { label: "Characters", href: "/characters" },
  { label: "World", href: "/world" },
  { label: "Chapters", href: "/chapters" },
  { label: "Echo", href: "/#echo" },
  { label: "Arcs", href: "/#timeline" },
];

export const storyBeats = [
  {
    eyebrow: "Arrival",
    title: "A boy wakes where roads choose the living.",
    body: "The first thing he loses is his name. The second is certainty. Beyond the black trees, a path rises into the moon and waits like a verdict.",
  },
  {
    eyebrow: "Rule",
    title: "Every route demands payment.",
    body: "A memory for a bridge. A truth for a door. A piece of the self for one more sunrise. Survival is possible. Remaining whole is not.",
  },
  {
    eyebrow: "Mystery",
    title: "The world remembers what he cannot.",
    body: "Broken statues speak in familiar voices. Strangers know his sins. The Hollow Path is not a place to escape. It is a question with teeth.",
  },
];

export const characters: Character[] = [
  {
    slug: "kael-veyr",
    name: "Kael Veyr",
    role: "Summoned Survivor",
    wound: "Forgotten name",
    weapon: "Red thread blade",
    echo: "Path Sense",
    quote: "If I was chosen, it was by something hungry.",
    alignment: "Unproven",
    faction: "Unbound",
    status: "Alive / Unstable",
    danger: 72,
    trust: 41,
    firstSeen: "Arc 01 / The Summoning Rain",
    portraitPosition: "48% 42%",
    summary:
      "The central survivor of the Hollow Path, Kael reads routes as pressure, pain, and instinct. He is valuable because the world recognizes him before he recognizes himself.",
    dossier: {
      origin: "Summoned during black rainfall at the Deadwood Verge.",
      objective: "Recover his name and understand why the Path responds to him.",
      contradiction: "He saves strangers while assuming he deserves abandonment.",
      hiddenMotive: "Kael fears the missing memory is not a loss, but mercy.",
    },
    stats: {
      survival: 78,
      echoControl: 54,
      combat: 61,
      secrecy: 39,
    },
    powerProgression: [
      {
        stage: "I",
        name: "Pressure Route",
        cost: "Nausea and false deja vu",
        description: "Kael senses viable roads as physical pressure behind the eyes.",
        stability: 76,
      },
      {
        stage: "II",
        name: "Red Thread",
        cost: "One childhood memory per binding",
        description: "He can mark a route that others may follow for a short distance.",
        stability: 58,
      },
      {
        stage: "III",
        name: "Path Severance",
        cost: "Loss of emotional continuity",
        description: "Kael cuts an enemy's intended movement by cutting the route itself.",
        stability: 37,
      },
    ],
    arcEvolution: [
      {
        arc: "Arc 01",
        title: "The Summoning Rain",
        state: "Reactive",
        change: "Survives by obeying routes he cannot explain.",
      },
      {
        arc: "Arc 02",
        title: "Masks Beneath Moonwater",
        state: "Protective",
        change: "Starts choosing who can follow him, and who must be left behind.",
      },
      {
        arc: "Arc 03",
        title: "The Warden's Debt",
        state: "Fracturing",
        change: "Learns that saving someone can erase the reason he wanted to.",
      },
    ],
    timeline: [
      {
        id: "kael-01",
        label: "00:01",
        title: "Wakes beneath red rain",
        description: "The forest rejects his name before he can speak it.",
        type: "memory",
      },
      {
        id: "kael-02",
        label: "01:14",
        title: "First route opens",
        description: "A broken bridge repairs only while he remembers home.",
        type: "revelation",
      },
      {
        id: "kael-03",
        label: "02:07",
        title: "Thread blade forms",
        description: "The Path gives him a weapon shaped like debt.",
        type: "combat",
      },
    ],
  },
  {
    slug: "seren-vale",
    name: "Seren Vale",
    role: "Mask-Bearer",
    wound: "Inherited guilt",
    weapon: "Moonglass dagger",
    echo: "Memory Split",
    quote: "Trust is just fear that learned manners.",
    alignment: "Ally / Risk",
    faction: "Moonwater Remnant",
    status: "Alive / Watched",
    danger: 81,
    trust: 56,
    firstSeen: "Arc 02 / Masks Beneath Moonwater",
    portraitPosition: "69% 44%",
    summary:
      "Seren is a tactical survivor raised around forbidden masks. Her Echo separates memory from pain, making her calm under pressure and terrifying after victory.",
    dossier: {
      origin: "Born in the drowned archives beneath Moonwater.",
      objective: "Destroy the mask lineage without becoming its final keeper.",
      contradiction: "She demands honesty while editing her own recollections.",
      hiddenMotive: "Seren may be guiding Kael toward a fate she once escaped.",
    },
    stats: {
      survival: 66,
      echoControl: 82,
      combat: 74,
      secrecy: 88,
    },
    powerProgression: [
      {
        stage: "I",
        name: "Pain Partition",
        cost: "Delayed emotional shock",
        description: "Seren stores pain outside conscious memory until combat ends.",
        stability: 84,
      },
      {
        stage: "II",
        name: "Mirror Recall",
        cost: "Conflicting personal histories",
        description: "She duplicates a memory into a mask and interrogates both versions.",
        stability: 62,
      },
      {
        stage: "III",
        name: "False Survivor",
        cost: "Identity drift",
        description: "Seren lets an alternate self make the decision she cannot survive making.",
        stability: 29,
      },
    ],
    arcEvolution: [
      {
        arc: "Arc 01",
        title: "The Summoning Rain",
        state: "Rumored",
        change: "Appears only as a mask symbol scratched into survivor camps.",
      },
      {
        arc: "Arc 02",
        title: "Masks Beneath Moonwater",
        state: "Commanding",
        change: "Takes control of the party's route through drowned territory.",
      },
      {
        arc: "Arc 03",
        title: "The Warden's Debt",
        state: "Compromised",
        change: "Her mask begins answering questions before she hears them.",
      },
    ],
    timeline: [
      {
        id: "seren-01",
        label: "01:03",
        title: "White mask recovered",
        description: "The mask is found dry at the bottom of a flooded shrine.",
        type: "revelation",
      },
      {
        id: "seren-02",
        label: "02:19",
        title: "Moonwater ambush",
        description: "Seren saves Kael by lying about what he sacrificed.",
        type: "betrayal",
      },
      {
        id: "seren-03",
        label: "03:08",
        title: "Memory splits clean",
        description: "Two versions of Seren disagree on whether the party should live.",
        type: "memory",
      },
    ],
  },
  {
    slug: "orin-ash",
    name: "Orin Ash",
    role: "Exiled Warden",
    wound: "Failed oath",
    weapon: "Relic greatsword",
    echo: "Grief Weight",
    quote: "The path never lies. It only omits.",
    alignment: "Guide",
    faction: "Broken Wardens",
    status: "Alive / Condemned",
    danger: 69,
    trust: 63,
    firstSeen: "Arc 01 / The Summoning Rain",
    portraitPosition: "16% 43%",
    summary:
      "Orin is a relic-bearing warden who survived a catastrophe he was sworn to prevent. He teaches survival like punishment and mercy like a tactical error.",
    dossier: {
      origin: "Former guardian of an erased threshold city.",
      objective: "Pay a debt to the dead without letting the living inherit it.",
      contradiction: "He claims no one can be saved, then keeps proving himself wrong.",
      hiddenMotive: "Orin recognizes Kael's Echo from the night his order fell.",
    },
    stats: {
      survival: 91,
      echoControl: 49,
      combat: 86,
      secrecy: 52,
    },
    powerProgression: [
      {
        stage: "I",
        name: "Burden Field",
        cost: "Physical exhaustion",
        description: "Orin makes hostile movement feel heavier within a close radius.",
        stability: 72,
      },
      {
        stage: "II",
        name: "Oath Weight",
        cost: "Accumulated grief",
        description: "His blade becomes heavier for every promise broken nearby.",
        stability: 53,
      },
      {
        stage: "III",
        name: "Grave Anchor",
        cost: "Shortened lifespan",
        description: "Orin pins a battlefield to one fatal outcome and pays in years.",
        stability: 34,
      },
    ],
    arcEvolution: [
      {
        arc: "Arc 01",
        title: "The Summoning Rain",
        state: "Reluctant",
        change: "Refuses to guide Kael until the Path repeats an old omen.",
      },
      {
        arc: "Arc 02",
        title: "Masks Beneath Moonwater",
        state: "Protective",
        change: "Breaks his exile rule to intervene in Seren's trial.",
      },
      {
        arc: "Arc 03",
        title: "The Warden's Debt",
        state: "Exposed",
        change: "The party learns what his oath originally protected.",
      },
    ],
    timeline: [
      {
        id: "orin-01",
        label: "00:41",
        title: "Warden mark burns",
        description: "Orin sees Kael's route and recognizes the old disaster returning.",
        type: "revelation",
      },
      {
        id: "orin-02",
        label: "01:50",
        title: "Greatsword wakes",
        description: "The relic answers only when Orin admits he is afraid.",
        type: "combat",
      },
      {
        id: "orin-03",
        label: "03:11",
        title: "Oath named",
        description: "The debt he carries stops being metaphorical.",
        type: "memory",
      },
    ],
  },
  {
    slug: "noct-lorne",
    name: "Noct Lorne",
    role: "Echo Rival",
    wound: "Missing future",
    weapon: "Black sigils",
    echo: "Afterimage",
    quote: "You survive by becoming less useful to kill.",
    alignment: "Unknown",
    faction: "Unrecorded",
    status: "Alive / Unverified",
    danger: 94,
    trust: 12,
    firstSeen: "Arc 02 / Masks Beneath Moonwater",
    portraitPosition: "87% 46%",
    summary:
      "Noct moves like an answer from a future that failed. He speaks to Kael as if they have already betrayed each other and survived the conversation.",
    dossier: {
      origin: "No confirmed birth, faction, or summoning record.",
      objective: "Prevent one future by forcing Kael into a worse present.",
      contradiction: "He saves the party only when it makes them less able to trust him.",
      hiddenMotive: "Noct's Echo may not predict futures; it may remember previous attempts.",
    },
    stats: {
      survival: 84,
      echoControl: 93,
      combat: 77,
      secrecy: 96,
    },
    powerProgression: [
      {
        stage: "I",
        name: "Residual Step",
        cost: "Temporal migraines",
        description: "Noct leaves a delayed image that repeats one movement.",
        stability: 79,
      },
      {
        stage: "II",
        name: "Failed Future",
        cost: "Lost sensory time",
        description: "He borrows a motion from a version of himself that already died.",
        stability: 46,
      },
      {
        stage: "III",
        name: "Black Revision",
        cost: "Causal debt",
        description: "Noct edits one second of consequence, then the world collects interest.",
        stability: 21,
      },
    ],
    arcEvolution: [
      {
        arc: "Arc 01",
        title: "The Summoning Rain",
        state: "Absent",
        change: "Mentioned only in a corrupted record with Kael's missing name.",
      },
      {
        arc: "Arc 02",
        title: "Masks Beneath Moonwater",
        state: "Hostile",
        change: "Appears to kill one survivor and prevent three worse deaths.",
      },
      {
        arc: "Arc 03",
        title: "The Warden's Debt",
        state: "Indispensable",
        change: "Offers the route no one else can see and no one should accept.",
      },
    ],
    timeline: [
      {
        id: "noct-01",
        label: "01:59",
        title: "First afterimage observed",
        description: "Noct is seen leaving before he arrives.",
        type: "revelation",
      },
      {
        id: "noct-02",
        label: "02:31",
        title: "Black sigil duel",
        description: "A fight ends with both combatants remembering different winners.",
        type: "combat",
      },
      {
        id: "noct-03",
        label: "03:17",
        title: "Future refuses",
        description: "Noct panics when Kael chooses a route he has never seen fail.",
        type: "betrayal",
      },
    ],
  },
];

export const relationshipNodes: CharacterGraphNode[] = [
  { slug: "kael-veyr", x: 50, y: 46 },
  { slug: "seren-vale", x: 72, y: 28 },
  { slug: "orin-ash", x: 26, y: 35 },
  { slug: "noct-lorne", x: 61, y: 75 },
];

export const relationships: Relationship[] = [
  {
    source: "kael-veyr",
    target: "seren-vale",
    label: "Useful trust",
    tension: 68,
    type: "ally",
  },
  {
    source: "kael-veyr",
    target: "orin-ash",
    label: "Debt / guidance",
    tension: 52,
    type: "mentor",
  },
  {
    source: "kael-veyr",
    target: "noct-lorne",
    label: "Future rivalry",
    tension: 91,
    type: "rival",
  },
  {
    source: "seren-vale",
    target: "orin-ash",
    label: "Old oath",
    tension: 73,
    type: "unknown",
  },
  {
    source: "seren-vale",
    target: "noct-lorne",
    label: "Mutual leverage",
    tension: 86,
    type: "rival",
  },
  {
    source: "orin-ash",
    target: "noct-lorne",
    label: "Recognized threat",
    tension: 77,
    type: "unknown",
  },
];

export function getCharacterBySlug(slug: string) {
  return characters.find((character) => character.slug === slug);
}

export const regions: Region[] = [
  {
    id: "deadwood",
    name: "Deadwood Verge",
    danger: "Awakening Zone",
    coordinates: "Northwest fracture",
    description: "Where summoned bodies appear beneath trees that drip red thread after rainfall.",
    x: 18,
    y: 49,
  },
  {
    id: "drowned",
    name: "Drowned Choir",
    danger: "High Attrition",
    coordinates: "Lower basin",
    description: "A sunken city where prayers still echo through flooded bell towers.",
    x: 31,
    y: 75,
  },
  {
    id: "citadel",
    name: "Obsidian Seat",
    danger: "Restricted",
    coordinates: "Eastern crown",
    description: "The citadel that appears closer when you stop looking at it.",
    x: 73,
    y: 44,
  },
  {
    id: "white-tree",
    name: "The White Root",
    danger: "Unknown",
    coordinates: "Southern breach",
    description: "A living archive that stores memories in bark, bone, and song.",
    x: 75,
    y: 78,
  },
];

export const worldRegions: WorldRegion[] = [
  {
    id: "deadwood",
    name: "Deadwood Verge",
    danger: "Awakening Zone",
    coordinates: "Northwest fracture",
    description:
      "Where summoned bodies appear beneath trees that drip red thread after rainfall.",
    x: 18,
    y: 49,
    kingdomId: "thorn-crown",
    floorId: "canopy",
    climate: "Black rain, low moonlight, red sapfall",
    entryCondition: "The Verge opens only to those who cannot remember arrival.",
    survivalRule: "Never follow a path that appears behind you.",
    landmarks: ["Threadfall Grove", "The Nameless Cairn", "Broken Arrival Gate"],
    threats: ["Name-eaters", "False campfires", "Rootbound hunters"],
    secrets: ["deadwood-name-tax", "deadwood-arrival-loop"],
  },
  {
    id: "drowned",
    name: "Drowned Choir",
    danger: "High Attrition",
    coordinates: "Lower basin",
    description:
      "A sunken city where prayers still echo through flooded bell towers.",
    x: 31,
    y: 75,
    kingdomId: "moonwater",
    floorId: "undertide",
    climate: "Cold floodwater, bell fog, tidal silence",
    entryCondition: "The gates rise when a living voice speaks a dead vow.",
    survivalRule: "Do not answer songs that know your grief.",
    landmarks: ["Choir Spire", "Sunken Market", "Mirror Canal"],
    threats: ["Bell-drowned", "Memory leeches", "Mask pilgrims"],
    secrets: ["drowned-dry-mask", "drowned-lower-bell"],
  },
  {
    id: "citadel",
    name: "Obsidian Seat",
    danger: "Restricted",
    coordinates: "Eastern crown",
    description: "The citadel that appears closer when you stop looking at it.",
    x: 73,
    y: 44,
    kingdomId: "obsidian-seat",
    floorId: "crown",
    climate: "Ash wind, glass frost, false horizon",
    entryCondition: "Only debt, exile, or royal blood can cross the black span.",
    survivalRule: "Count your companions before every doorway.",
    landmarks: ["Debt Hall", "The Black Span", "Glass Throne"],
    threats: ["Warden remnants", "Debt collectors", "Future witnesses"],
    secrets: ["citadel-third-throne", "citadel-wardens-lie"],
  },
  {
    id: "white-tree",
    name: "The White Root",
    danger: "Unknown",
    coordinates: "Southern breach",
    description: "A living archive that stores memories in bark, bone, and song.",
    x: 75,
    y: 78,
    kingdomId: "white-root",
    floorId: "root",
    climate: "Warm bone dust, static blossom, breathless air",
    entryCondition: "The Root accepts one true memory for every question asked.",
    survivalRule: "Leave before the tree remembers you first.",
    landmarks: ["Bone Orchard", "Archive Heart", "The Mouthless Chapel"],
    threats: ["Memory grafts", "Archivist husks", "Bloom sickness"],
    secrets: ["root-first-summoning", "root-kael-record"],
  },
];

export const hollowFloors: HollowFloor[] = [
  {
    id: "canopy",
    depth: "Floor 00",
    name: "Canopy of Arrival",
    subtitle: "Where the summoned wake.",
    description:
      "The highest known layer of the Hollow World. Paths form quickly here, then rot into forest if ignored.",
    pressure: 42,
    traversal: "Routes are visible during rain and moonbreak.",
    knownRegions: ["deadwood"],
  },
  {
    id: "crown",
    depth: "Floor 01",
    name: "Crown Roads",
    subtitle: "Kingdoms, oaths, and visible power.",
    description:
      "The political layer of citadels and broken border roads. Most survivors mistake it for civilization.",
    pressure: 64,
    traversal: "Requires a debt mark, faction escort, or forced exile.",
    knownRegions: ["citadel"],
  },
  {
    id: "undertide",
    depth: "Floor 02",
    name: "Undertide Cities",
    subtitle: "Where water remembers the dead.",
    description:
      "A flooded layer of bells, masks, and reflected histories. Voices carry farther than bodies.",
    pressure: 79,
    traversal: "Accessible when the Choir tide recedes for thirteen minutes.",
    knownRegions: ["drowned"],
  },
  {
    id: "root",
    depth: "Floor 03",
    name: "Root Archive",
    subtitle: "The memory system beneath the world.",
    description:
      "A living substrate that stores causes, names, summoning records, and the first bargain.",
    pressure: 96,
    traversal: "Entry requires sacrifice of an unrepeated memory.",
    knownRegions: ["white-tree"],
  },
];

export const kingdoms: Kingdom[] = [
  {
    id: "thorn-crown",
    name: "The Thorn Crown",
    ruler: "No visible monarch",
    doctrine: "Arrival is proof of debt.",
    influence: 58,
    danger: 71,
    capital: "Threadfall Grove",
    description:
      "A woodland sovereignty that treats summoned people as trespassers and raw material.",
    sigil: "Crown of hooked branches",
    agenda: "Keep new arrivals moving until the Path can price them.",
  },
  {
    id: "moonwater",
    name: "Moonwater Remnant",
    ruler: "The White Mask Council",
    doctrine: "Memory must be separated from pain.",
    influence: 63,
    danger: 82,
    capital: "Choir Spire",
    description:
      "A drowned kingdom of masks, ritual calm, and records that disagree with witnesses.",
    sigil: "Half mask above a sunken bell",
    agenda: "Recover the original mask and decide which Seren is real enough.",
  },
  {
    id: "obsidian-seat",
    name: "The Obsidian Seat",
    ruler: "The Debt Regent",
    doctrine: "No survival without accounting.",
    influence: 89,
    danger: 88,
    capital: "Glass Throne",
    description:
      "A citadel court where promises have legal weight and broken oaths can be inherited.",
    sigil: "Black throne split by a red line",
    agenda: "Bind every Echo user to a debt that can be collected later.",
  },
  {
    id: "white-root",
    name: "The White Root",
    ruler: "Archive Heart",
    doctrine: "Everything remembered belongs to the world.",
    influence: 47,
    danger: 97,
    capital: "Archive Heart",
    description:
      "Not a kingdom in the human sense, but every faction behaves like it is negotiating with one.",
    sigil: "Pale root around an open eye",
    agenda: "Preserve the first summoning, even if every witness must be rewritten.",
  },
];

export const hiddenSecrets: HiddenSecret[] = [
  {
    id: "deadwood-name-tax",
    regionId: "deadwood",
    title: "The Name Tax",
    clue: "Arrival records always contain one more blank than bodies found.",
    reveal:
      "The Verge takes a name from every summoned survivor before the first step, then spends those names to open new roads.",
    classification: "forbidden",
  },
  {
    id: "deadwood-arrival-loop",
    regionId: "deadwood",
    title: "Rain Loop",
    clue: "The same campfire ash appears in three separate arrival sites.",
    reveal:
      "Some summoned survivors have arrived more than once. Only the forest remembers their previous failures.",
    classification: "whisper",
  },
  {
    id: "drowned-dry-mask",
    regionId: "drowned",
    title: "The Dry Mask",
    clue: "One recovered mask was dry inside the flooded shrine.",
    reveal:
      "The first mask was never submerged. The Drowned Choir may have been built around a fake catastrophe.",
    classification: "forbidden",
  },
  {
    id: "citadel-third-throne",
    regionId: "citadel",
    title: "The Third Throne",
    clue: "Debt Hall has three shadows at sunset, but only two visible seats.",
    reveal:
      "The missing throne belongs to the person who first taught the Path how to collect identity.",
    classification: "catastrophic",
  },
  {
    id: "root-first-summoning",
    regionId: "white-tree",
    title: "First Summoning",
    clue: "The Root stores one memory in a voice that sounds like Kael.",
    reveal:
      "The first summoning may not have brought someone into the Hollow World. It may have brought the Hollow World into someone.",
    classification: "catastrophic",
  },
  {
    id: "root-kael-record",
    regionId: "white-tree",
    title: "Kael's Record",
    clue: "A bark record lists Kael as both visitor and terrain.",
    reveal:
      "Kael's missing memory is tied to a route that existed before the current map was drawn.",
    classification: "forbidden",
  },
];

export const loreTimeline: LoreTimelineEvent[] = [
  {
    id: "era-00",
    era: "Before Roads",
    title: "The world had no map",
    description:
      "Travel was possible only by memory. Places existed because someone could still describe how to reach them.",
    consequence: "The first archive cultures formed around witnesses, not territory.",
    regionId: "white-tree",
  },
  {
    id: "era-01",
    era: "The First Bargain",
    title: "A path accepted payment",
    description:
      "A survivor gave up a name to cross impossible distance. The road remained after the body vanished.",
    consequence: "Debt became geography.",
    regionId: "deadwood",
  },
  {
    id: "era-02",
    era: "Warden Age",
    title: "The Obsidian Seat counted promises",
    description:
      "Wardens learned to bind vows to stone, law, and blood. Their order made survival bureaucratic.",
    consequence: "Broken oaths became inheritable threats.",
    regionId: "citadel",
  },
  {
    id: "era-03",
    era: "Moonwater Collapse",
    title: "The Choir sank without drowning",
    description:
      "The city fell below the tide, but its bells continued to ring from dry rooms beneath the waterline.",
    consequence: "Masks became tools for separating memory from pain.",
    regionId: "drowned",
  },
  {
    id: "era-04",
    era: "Current Rain",
    title: "Summoned survivors return",
    description:
      "New arrivals appear in patterns the Root refuses to classify. Kael's record interrupts every attempt.",
    consequence: "The Hollow Path has started correcting its own map.",
    regionId: "deadwood",
  },
];

export function getWorldRegionById(id: string) {
  return worldRegions.find((region) => region.id === id);
}

export const echoStages: EchoStage[] = [
  {
    stage: "I",
    title: "Awakening",
    cost: "Disorientation",
    description: "The body senses a route before the mind understands danger.",
  },
  {
    stage: "II",
    title: "Binding",
    cost: "Memory",
    description: "The user anchors a path by surrendering one true recollection.",
  },
  {
    stage: "III",
    title: "Fracture",
    cost: "Emotion",
    description: "Power sharpens as fear, grief, or love becomes less accessible.",
  },
  {
    stage: "IV",
    title: "Hollowing",
    cost: "Identity",
    description: "The Echo moves first. The person follows later, if anything remains.",
  },
];

export const arcs: Arc[] = [
  {
    number: "Arc 01",
    title: "The Summoning Rain",
    status: "Open",
    detail: "Kael enters the Verge and learns that the first path accepts no bargains.",
  },
  {
    number: "Arc 02",
    title: "Masks Beneath Moonwater",
    status: "Recovering",
    detail: "Seren leads the survivors into a city that speaks in stolen voices.",
  },
  {
    number: "Arc 03",
    title: "The Warden's Debt",
    status: "Locked",
    detail: "A relic oath divides the party between mercy and necessary violence.",
  },
  {
    number: "Arc 04",
    title: "The Path That Remembers",
    status: "Encrypted",
    detail: "The world reveals why Kael was summoned, and why no one wanted him saved.",
  },
];

export const chapters: Chapter[] = [
  {
    slug: "summoning-rain",
    number: 1,
    title: "The Summoning Rain",
    arc: "Arc 01",
    summary:
      "Kael wakes beneath black rain in the Deadwood Verge, unable to remember his name, while a road made of red thread begins pricing his survival.",
    status: "available",
    publishedAt: "2026-06-11",
    readingTime: "12 min read",
    wordCount: 2860,
    contentWarnings: ["psychological tension", "fantasy violence", "memory loss"],
    blocks: [
      {
        type: "paragraph",
        text: "The rain was black before Kael knew the sky had opened. It struck his face without cold, slid into his mouth without taste, and gathered in the hollow of his throat like a word he had forgotten how to speak.",
      },
      {
        type: "paragraph",
        text: "He woke on his back beneath trees that leaned too close. Their branches stitched the moon into pieces. Every leaf was thin as a blade, every root bright with a red wetness that was not blood until his mind supplied the idea and the forest seemed pleased by it.",
      },
      {
        type: "paragraph",
        text: "His first thought was home. His second was that home had no shape. A room without walls. A voice without a face. A hand reaching for him through morning light, then nothing where the name should have been.",
      },
      {
        type: "quote",
        text: "The world did not summon him to become a hero. It summoned him because something inside him was already missing.",
      },
      {
        type: "paragraph",
        text: "Kael sat up too quickly and the ground tilted. Around him, stones rose from the mud in a crooked ring. Each stone held a mark like a closed eye. Between two of them, a road waited where no road had been a breath before.",
      },
      {
        type: "paragraph",
        text: "It was narrow, pale, and suspended over fog. Red thread ran along its center, disappearing into a line of broken arches that climbed toward the moon. The thread twitched once, as if tugged from the other end.",
      },
      {
        type: "paragraph",
        text: "Kael tried to say his name. The forest answered with rain. Something moved between the trees: not a body, not yet, but the arrangement of branches learning how to become one.",
      },
      {
        type: "divider",
      },
      {
        type: "paragraph",
        text: "He found the knife in his hand only after he had already cut himself on it. The blade was made of red thread pulled so tight it shone. Its handle had no weight. Its edge hummed softly against his palm, patient as a debt collector.",
      },
      {
        type: "paragraph",
        text: "The road ahead brightened. The forest behind him exhaled. Kael understood, without knowing how, that the world had offered him a choice only because the price had already been taken.",
      },
      {
        type: "paragraph",
        text: "He stepped onto the Hollow Path, and somewhere behind his eyes, a door closed on the last sound of his mother's voice.",
      },
    ],
  },
  {
    slug: "threadfall-grove",
    number: 2,
    title: "Threadfall Grove",
    arc: "Arc 01",
    summary:
      "The first campfire promises safety, Orin Ash names the rules of arrival, and Kael learns that false warmth can hunt better than teeth.",
    status: "available",
    publishedAt: "2026-06-18",
    readingTime: "14 min read",
    wordCount: 3210,
    contentWarnings: ["survival horror", "unreliable memory", "fantasy violence"],
    blocks: [
      {
        type: "paragraph",
        text: "The campfire appeared after Kael stopped believing in rescue. It burned in a ring of dry stones, orange and human and impossible beneath the black rain.",
      },
      {
        type: "paragraph",
        text: "There were three packs beside it, one tin cup, and a strip of cloth hung from a branch to dry. The cloth was red. It moved when no wind touched it.",
      },
      {
        type: "paragraph",
        text: "Kael had taken two steps toward the fire when a voice behind him said, 'Count the shadows first.'",
      },
      {
        type: "paragraph",
        text: "The man who emerged from the trees was built like a closed gate. White hair fell across one scarred eye. A sword too large for any sane body rested against his shoulder, wrapped in strips of metal etched with oaths.",
      },
      {
        type: "quote",
        text: "If the fire has fewer shadows than objects, it is hungry.",
        attribution: "Orin Ash",
      },
      {
        type: "paragraph",
        text: "Kael counted. Three packs. One cup. One cloth. One fire. Four shadows.",
      },
      {
        type: "paragraph",
        text: "The fifth shadow unfolded from beneath the flames and smiled with all the warmth the fire had stolen.",
      },
      {
        type: "divider",
      },
      {
        type: "paragraph",
        text: "Orin moved before Kael could understand fear as an instruction. The greatsword fell through rain, flame, and shadow. The campfire screamed in a voice that sounded relieved to be caught.",
      },
      {
        type: "paragraph",
        text: "When silence returned, Orin looked at the red knife in Kael's hand and then at the road shining faintly through the trees.",
      },
      {
        type: "paragraph",
        text: "'Summoned,' the man said, with the tired disgust of someone reading an old bill. 'Untrained. Marked. Still mostly yourself.'",
      },
      {
        type: "paragraph",
        text: "Kael wanted to ask what that meant. Instead he asked the only question with teeth in it. 'How do I leave?'",
      },
      {
        type: "paragraph",
        text: "Orin Ash stared into the dead fire. 'No one leaves the Hollow Path. Some are merely carried farther before it notices they have stopped walking.'",
      },
    ],
  },
  {
    slug: "mask-beneath-moonwater",
    number: 3,
    title: "The Mask Beneath Moonwater",
    arc: "Arc 02",
    summary:
      "Seren Vale appears in the drowned city with a dry white mask, a dangerous bargain, and a version of the truth that keeps changing shape.",
    status: "available",
    publishedAt: "2026-06-25",
    readingTime: "15 min read",
    wordCount: 3490,
    contentWarnings: ["drowning imagery", "identity distortion", "betrayal"],
    blocks: [
      {
        type: "paragraph",
        text: "Moonwater did not look drowned from a distance. Its towers rose from the flood like black fingers, and every bell in the city rang without moving.",
      },
      {
        type: "paragraph",
        text: "Kael heard the sound in his teeth. Orin heard it in the old wound beneath his ribs. Neither of them noticed the girl standing on the water until she spoke.",
      },
      {
        type: "paragraph",
        text: "'If you answer the bells, they will ask in your own voice.'",
      },
      {
        type: "paragraph",
        text: "She wore a white mask at her hip and a dagger at her back. Silver hair clung damply to her face, though the mask was dry as bone.",
      },
      {
        type: "quote",
        text: "Trust is just fear that learned manners.",
        attribution: "Seren Vale",
      },
      {
        type: "paragraph",
        text: "Her name was Seren Vale. She gave it like a weapon, not an introduction. When Kael repeated it, the nearest bell cracked once and went silent.",
      },
      {
        type: "paragraph",
        text: "Seren smiled without pleasure. 'Good. It heard you instead of me.'",
      },
      {
        type: "divider",
      },
      {
        type: "paragraph",
        text: "The bridge into Moonwater surfaced plank by plank, each board rising from the flood with a memory nailed to it. A birthday. A locked door. A hand letting go. Kael stepped over them and tried not to know which ones were his.",
      },
      {
        type: "paragraph",
        text: "Halfway across, Seren caught his wrist. Her fingers were cold. Her eyes were not.",
      },
      {
        type: "paragraph",
        text: "'When the city asks what you lost,' she said, 'lie. If you tell the truth, it will give it back wrong.'",
      },
      {
        type: "paragraph",
        text: "Below them, the water opened like an eye. Kael saw his reflection wearing the white mask, smiling with someone else's certainty.",
      },
    ],
  },
];

export function getChapterBySlug(slug: string) {
  return chapters.find((chapter) => chapter.slug === slug);
}

export function getAdjacentChapters(slug: string) {
  const index = chapters.findIndex((chapter) => chapter.slug === slug);
  return {
    previous: index > 0 ? chapters[index - 1] : undefined,
    next: index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : undefined,
  };
}
