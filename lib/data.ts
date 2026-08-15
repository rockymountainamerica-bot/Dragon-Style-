import type { Athlete, Board, Discipline, Lesson } from "./types";

export const DISCIPLINES: { id: Discipline; label: string; terrain: string }[] =
  [
    { id: "snow", label: "Snow", terrain: "Hardpack, park, backcountry approach" },
    { id: "skate", label: "Skate", terrain: "Street, transition, distance" },
    { id: "surf", label: "Surf", terrain: "Closeouts, duck dives, lineup" },
  ];

export const LESSONS: Lesson[] = [
  {
    slug: "edge-pressure",
    discipline: "snow",
    title: "Edge pressure on hardpack",
    minutes: 6,
    reward: 15,
    eyebrow: "Snow · foundation",
    lede: "Hardpack does not forgive a lazy edge. The board already knows. Your feet catch up.",
    beats: [
      "Stand taller than you want. Soft knees, quiet hands.",
      "Roll pressure from the arch into the little-toe edge before you ask for turn.",
      "Hold the edge through the fall line. Release only when the nose points where you are going.",
      "If the tail chatters, you asked the edge after the turn started.",
    ],
    drill: "Six linked turns on a groomer. Count one-two on the edge, three on the release.",
  },
  {
    slug: "switch-without-panic",
    discipline: "snow",
    title: "Switch stance without panic",
    minutes: 7,
    reward: 15,
    eyebrow: "Snow · stance",
    lede: "Switch is not backwards. It is a second forward that you have not practiced yet.",
    beats: [
      "Start on a cat track. Eyes on the new nose, not the old one.",
      "Keep the same edge logic. Pressure first, shape second.",
      "Hands stay quiet. They are not steering wheels.",
      "Stop before you get brave. Three clean turns beat one survival run.",
    ],
    drill: "Ride the same green twice: once regular, once switch. Same speed. Same count.",
  },
  {
    slug: "park-takeoff",
    discipline: "snow",
    title: "Park takeoff checklist",
    minutes: 5,
    reward: 20,
    eyebrow: "Snow · park",
    lede: "The jump is decided before the lip. Everything after is just air you already paid for.",
    beats: [
      "Pick a speed on the roll-in. Do not renegotiate at the kicker.",
      "Eyes on the landing, not the lip.",
      "Pop is a press, not a jump. The board leaves when the lip tells it to.",
      "Land on the whole board. Then ride away like it was the plan.",
    ],
    drill: "Three ingside hits. Same speed. Same pop. Walk away if the line gets sloppy.",
  },
  {
    slug: "ollie-timing",
    discipline: "skate",
    title: "Ollie timing",
    minutes: 6,
    reward: 15,
    eyebrow: "Skate · foundation",
    lede: "The pop is a snap. The slide is a whisper. Most people do both at once and wonder why the board stays home.",
    beats: [
      "Back foot on the tail pocket. Front foot just behind the bolts.",
      "Bend, then snap the tail. Do not hop first.",
      "Slide the front foot as the board rises. Level it. Do not scoop.",
      "Land on the bolts. Knees take the street.",
    ],
    drill: "Twenty ollies in a parking stall. Count snap, then slide. If they happen together, reset.",
  },
  {
    slug: "pump-transition",
    discipline: "skate",
    title: "Pumping a transition",
    minutes: 6,
    reward: 15,
    eyebrow: "Skate · transition",
    lede: "A bowl is a conversation with gravity. You do not kick. You arrive heavier, then lighter.",
    beats: [
      "Crouch as you drop into the pocket.",
      "Extend through the transition as the wall stands you up.",
      "Stay over the bolts. The rail is not a handle.",
      "Speed comes from timing, not from more push.",
    ],
    drill: "Ten pumps in a mini. No kickturns. Listen for the quiet at the top.",
  },
  {
    slug: "push-for-distance",
    discipline: "skate",
    title: "Pushing for distance",
    minutes: 4,
    reward: 10,
    eyebrow: "Skate · mileage",
    lede: "Distance is a stance problem. The city is long. Your push should be too.",
    beats: [
      "Front foot over the front bolts, slightly angled.",
      "Long pushes. Heel down, then through.",
      "Look where the next block is, not at the deck.",
      "Switch the push foot before it gets proud.",
    ],
    drill: "One mile. Count pushes per block. Fewer is the win.",
  },
  {
    slug: "read-a-closeout",
    discipline: "surf",
    title: "Reading a closeout",
    minutes: 5,
    reward: 15,
    eyebrow: "Surf · lineup",
    lede: "A closeout is not a dare. It is the ocean telling you the section has no exit.",
    beats: [
      "Watch two sets before you paddle for one.",
      "If the peak and the shoulder stand at the same time, let it go.",
      "Look for the open face, not the biggest whitewater.",
      "Paddling in is cheaper than swimming in.",
    ],
    drill: "Sit for one full set. Call closeout or makeable out loud before anyone else moves.",
  },
  {
    slug: "duck-dive-timing",
    discipline: "surf",
    title: "Duck dive timing",
    minutes: 6,
    reward: 15,
    eyebrow: "Surf · paddle out",
    lede: "The wave is a door. You go under before it shuts, not after it hits you.",
    beats: [
      "Paddle until the face is a wall you can still choose.",
      "Hands on the rails. Knee or foot on the tail. Sink the nose.",
      "Angle under, then let the wave pass over the deck.",
      "Come up already paddling. Do not admire the dive.",
    ],
    drill: "Eight duck dives on whitewater first. Then one on a green face you would have made.",
  },
];

export const ATHLETES: Athlete[] = [
  {
    slug: "mira-vale",
    name: "Mira Vale",
    discipline: "snow",
    role: "Park City rider · coach",
    base: "Park City, UT",
    line: "Teaches edge before air. Twenty winters, still counting clean landings.",
    lessonSlug: "edge-pressure",
  },
  {
    slug: "jax-orin",
    name: "Jax Orin",
    discipline: "skate",
    role: "Street / transition",
    base: "Salt Lake City, UT",
    line: "Builds lines the city already had. Representation means showing the work, not the clip.",
    lessonSlug: "ollie-timing",
  },
  {
    slug: "nori-ell",
    name: "Nori Ell",
    discipline: "surf",
    role: "Lineup reader · film",
    base: "Pacifica, CA",
    line: "Films the ones she lets go. The ocean keeps the receipts.",
    lessonSlug: "read-a-closeout",
  },
  {
    slug: "cal-ridge",
    name: "Cal Ridge",
    discipline: "snow",
    role: "Backcountry approach",
    base: "Alta, UT",
    line: "If the skin track is the lesson, the descent is the exam.",
    lessonSlug: "switch-without-panic",
  },
];

export const BOARDS: Board[] = [
  {
    slug: "ridge-wax",
    name: "Ridge Wax",
    kind: "Snow lab",
    funds: "Funds snow foundation quests",
    line: "A local wax house. They pay for lessons, not logos on a rail they never stood on.",
    questId: "snow-foundation",
  },
  {
    slug: "cinder-decks",
    name: "Cinder Decks",
    kind: "Skate shop",
    funds: "Funds street mileage quests",
    line: "Shop boards, shop hours. The floor is the roster.",
    questId: "log-a-session",
  },
  {
    slug: "foamline",
    name: "Foamline",
    kind: "Surf co-op",
    funds: "Funds lineup literacy",
    line: "A co-op that buys the next generation a reason to sit and watch a set.",
    questId: "surf-lineup",
  },
  {
    slug: "ghost-boards",
    name: "Ghost Boards",
    kind: "House board",
    funds: "Funds first-session logs",
    line: "The house board. No retail. Just a reason to write the session down.",
    questId: "first-lesson",
  },
];

export const QUESTS = [
  {
    id: "first-lesson",
    title: "Finish a lesson",
    detail: "Any discipline. The first one counts.",
    reward: 15,
    board: "Ghost Boards",
    complete: (progress: { completedLessons: string[] }) =>
      progress.completedLessons.length >= 1,
  },
  {
    id: "snow-foundation",
    title: "Two snow lessons",
    detail: "Edge and stance before air.",
    reward: 40,
    board: "Ridge Wax",
    complete: (progress: { completedLessons: string[] }) =>
      ["edge-pressure", "switch-without-panic"].every((slug) =>
        progress.completedLessons.includes(slug),
      ),
  },
  {
    id: "surf-lineup",
    title: "Read the water",
    detail: "Finish the closeout lesson.",
    reward: 20,
    board: "Foamline",
    complete: (progress: { completedLessons: string[] }) =>
      progress.completedLessons.includes("read-a-closeout"),
  },
  {
    id: "log-a-session",
    title: "Log a session",
    detail: "Write the spot. The mile was real.",
    reward: 25,
    board: "Cinder Decks",
    complete: (progress: { sessions: { id: string }[] }) =>
      progress.sessions.length >= 1,
  },
] as const;

export function lessonBySlug(slug: string) {
  return LESSONS.find((lesson) => lesson.slug === slug);
}

export function athleteBySlug(slug: string) {
  return ATHLETES.find((athlete) => athlete.slug === slug);
}

export function boardBySlug(slug: string) {
  return BOARDS.find((board) => board.slug === slug);
}
