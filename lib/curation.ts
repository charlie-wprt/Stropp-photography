/**
 * The Work page is a sequence, not a feed. This file is the edit: which
 * photos appear, in what order, at what size, and with what caption.
 *
 * Photos live in public/photos/<series-slug>/. Add new ones with
 *   node scripts/add-photos.mjs <series-slug> <files...>
 * then reference them here as "<series-slug>/<file>.jpg".
 *
 * Row kinds (desktop placement on a 12-column grid; everything stacks on
 * phones):
 *   full    edge to edge, no margins — use sparingly, one per series at most
 *   single  one photo; `at` = left | center | right | wide, `size` = s | m | l
 *   pair    two photos side by side; `variant` = even | stagger | lead
 *           (lead = first photo large, second small and bottom-aligned)
 *   grid    a typology — a run of similar frames shown small and uniform
 */

export type PlateRef = {
  file: string;
  caption?: string;
  alt: string;
};

export type Row =
  | { kind: "full"; plate: PlateRef }
  | {
      kind: "single";
      plate: PlateRef;
      at: "left" | "center" | "right" | "wide";
      size?: "s" | "m" | "l";
    }
  | {
      kind: "pair";
      plates: [PlateRef, PlateRef];
      variant?: "even" | "stagger" | "lead";
    }
  | { kind: "grid"; plates: PlateRef[]; caption?: string };

export type Series = {
  slug: string;
  title: string;
  /** Short line under the title, e.g. the kinds of work in the series. */
  meta: string;
  /** Optional one- or two-sentence note set in the serif. */
  note?: string;
  /**
   * Photo folders (under public/photos) that belong to this series on the
   * Index page, including photos not yet placed below. Defaults to [slug].
   */
  folders?: string[];
  /** Full-bleed photo the story opens on, with the headline set over it. */
  opener: PlateRef;
  rows: Row[];
};

/** The single image that opens the site. */
export const opening: PlateRef = {
  file: "race-night/mo8a6870.jpg",
  caption: "Evening, Hudson River",
  alt: "A sailboat backlit by the evening sun on the Hudson River, its anchor-logo mainsail glowing",
};

export const series: Series[] = [
  {
    slug: "water",
    title: "On the Water",
    meta: "Sailing · Racing · Learning the ropes",
    note: "Boats, crews and the light on the river, from the dock to the last leg at sundown.",
    folders: ["race-night", "summer-sailing"],
    opener: {
      file: "race-night/mo8a6307.jpg",
      caption: "Upwind",
      alt: "Crew in life vests hike out on a white Hoboken Sailing Club boat as it heels upwind",
    },
    rows: [
      {
        kind: "pair",
        variant: "stagger",
        plates: [
          {
            file: "race-night/mo8a6254.jpg",
            caption: "Rigging at the dock",
            alt: "A sailor in a cap and white t-shirt pulls a line on deck before the race",
          },
          {
            file: "race-night/mo8a6258.jpg",
            caption: "Before the start",
            alt: "Two sailors in sun shirts and caps work on a sail at the marina with the Manhattan skyline behind",
          },
        ],
      },
      {
        kind: "single",
        at: "right",
        size: "s",
        plate: {
          file: "race-night/mo8a6396.jpg",
          caption: "Boat 08 against the towers",
          alt: "A small white sailboat with an anchor on its sail passes Manhattan high-rises",
        },
      },
      {
        kind: "single",
        at: "left",
        size: "l",
        plate: {
          file: "race-night/mo8a6549.jpg",
          caption: "Maryland",
          alt: "The sailboat Maryland with crew in orange life vests crossing grey water",
        },
      },
      {
        kind: "pair",
        variant: "even",
        plates: [
          {
            file: "race-night/mo8a6914.jpg",
            caption: "Black Cloud, spinnaker up",
            alt: "A crew member stands at the bow of the boat Black Cloud as a red spinnaker fills behind",
          },
          {
            file: "race-night/mo8a6954.jpg",
            caption: "Last leg",
            alt: "A tall white sail and a bright red spinnaker on the river at dusk",
          },
        ],
      },
      {
        kind: "single",
        at: "right",
        size: "m",
        plate: {
          file: "race-night/mo8a6519.jpg",
          caption: "Calling the turn",
          alt: "A sailor in sunglasses points from the stern of a Hoboken Sailing Club boat, a crane and city towers behind",
        },
      },
      {
        kind: "single",
        at: "left",
        size: "l",
        plate: {
          file: "summer-sailing/mo8a9236.jpg",
          caption: "First launch",
          alt: "A child wades beside a small dinghy with a bright yellow-green sail",
        },
      },
      {
        kind: "pair",
        variant: "even",
        plates: [
          {
            file: "summer-sailing/mo8a9257.jpg",
            caption: "Two aboard",
            alt: "Two kids in teal life vests sit in a white dinghy with an instructor",
          },
          {
            file: "summer-sailing/mo8a9454.jpg",
            caption: "Instructor",
            alt: "A smiling instructor in a life vest beside a white sail",
          },
        ],
      },
    ],
  },
  {
    slug: "sport",
    title: "Sport",
    meta: "Game day · Sidelines · Athletes",
    note: "The warmups, the big moments and the quiet ones on the bench.",
    folders: ["senior-night", "volleyball"],
    opener: {
      file: "senior-night/mo8a0627.jpg",
      caption: "Red Wings, before kickoff",
      alt: "The Hoboken Red Wings football team crowds together in red jerseys in front of the Red Wings wall",
    },
    rows: [
      {
        kind: "pair",
        variant: "lead",
        plates: [
          {
            file: "senior-night/mo8a0580.jpg",
            caption: "Number 14",
            alt: "A football player in a red number 14 jersey jumps on the field during warmups",
          },
          {
            file: "senior-night/mo8a0805.jpg",
            caption: "Goodnight",
            alt: "A football player in a white uniform rests his cheek on his hands, eyes closed, mimicking sleep",
          },
        ],
      },
      {
        kind: "single",
        at: "center",
        size: "m",
        plate: {
          file: "senior-night/mo8a0801.jpg",
          caption: "Seniors",
          alt: "Three football players in red jerseys pose together on the field",
        },
      },
      {
        kind: "pair",
        variant: "stagger",
        plates: [
          {
            file: "senior-night/mo8a0837.jpg",
            caption: "Marching band, flowers",
            alt: "A marching band member in a red uniform and plumed hat walks the field holding yellow flowers",
          },
          {
            file: "senior-night/mo8a0850.jpg",
            caption: "Walking with family",
            alt: "A band member in a plumed hat carries a small child across the field",
          },
        ],
      },
      {
        kind: "single",
        at: "right",
        size: "s",
        plate: {
          file: "senior-night/mo8a1343.jpg",
          caption: "End zone",
          alt: "A football player kneels alone beside a goal post padding",
        },
      },
      {
        kind: "pair",
        variant: "even",
        plates: [
          {
            file: "volleyball/mo8a5988.jpg",
            caption: "Between points",
            alt: "Close profile of a curly-haired volleyball player in a Hoboken jersey",
          },
          {
            file: "volleyball/mo8a6148.jpg",
            caption: "Bench",
            alt: "Seen from behind, a player in a Redwings number 3 jersey sits on the bench",
          },
        ],
      },
      {
        kind: "pair",
        variant: "stagger",
        plates: [
          {
            file: "volleyball/mo8a6023.jpg",
            caption: "At the net",
            alt: "Number 3 leaps to spike as a defender rises to block",
          },
          {
            file: "volleyball/mo8a6087.jpg",
            caption: "Timeout",
            alt: "Black-and-white photo of two volleyball players standing on the court",
          },
        ],
      },
    ],
  },
  {
    slug: "occasions",
    title: "Occasions",
    meta: "Ceremonies · Celebrations · Family",
    note: "Getting ready, the moment itself, and the hour after.",
    folders: ["class-of-2026"],
    opener: {
      file: "class-of-2026/mo8a8520.jpg",
      caption: "Caps",
      alt: "Graduates in red and white gowns throw their caps into the air",
    },
    rows: [
      {
        kind: "pair",
        variant: "lead",
        plates: [
          {
            file: "class-of-2026/mo8a6999.jpg",
            caption: "The hallway",
            alt: "A graduate in a red gown stands alone in a long school hallway",
          },
          {
            file: "class-of-2026/mo8a7033.jpg",
            caption: "Final adjustments",
            alt: "A teacher in a yellow cardigan straightens a graduate's tie",
          },
        ],
      },
      {
        kind: "single",
        at: "wide",
        plate: {
          file: "class-of-2026/mo8a7106.jpg",
          caption: "The aisle, before",
          alt: "An empty red-carpet aisle between rows of white folding chairs on the football field",
        },
      },
      {
        kind: "single",
        at: "center",
        size: "s",
        plate: {
          file: "class-of-2026/mo8a7147.jpg",
          caption: "Under the umbrella",
          alt: "A speaker at a podium under a blue umbrella in front of a red curtain",
        },
      },
      {
        kind: "grid",
        caption: "Twelve portraits, one at a time, same spot on the field",
        plates: [
          { file: "class-of-2026/mo8a7806.jpg", alt: "Graduate in red gown holding a diploma" },
          { file: "class-of-2026/mo8a7812.jpg", alt: "Graduate in white gown holding a diploma" },
          { file: "class-of-2026/mo8a7836.jpg", alt: "Graduate in white gown with a gold stole" },
          { file: "class-of-2026/mo8a7844.jpg", alt: "Graduate in white gown with a kente stole" },
          { file: "class-of-2026/mo8a7883.jpg", alt: "Two graduates in red gowns side by side" },
          { file: "class-of-2026/mo8a7915.jpg", alt: "Graduate in red gown with a gold stole" },
          { file: "class-of-2026/mo8a7968.jpg", alt: "Graduate in white gown holding a diploma" },
          { file: "class-of-2026/mo8a7998.jpg", alt: "Graduate in red gown holding a diploma" },
          { file: "class-of-2026/mo8a8313.jpg", alt: "Graduate in red gown with a gold stole" },
          { file: "class-of-2026/mo8a8334.jpg", alt: "Graduate in white gown holding a diploma" },
          { file: "class-of-2026/mo8a8381.jpg", alt: "Graduate in red gown holding an open diploma" },
          { file: "class-of-2026/mo8a8442.jpg", alt: "Graduate in white gown holding a diploma" },
        ],
      },
      {
        kind: "pair",
        variant: "stagger",
        plates: [
          {
            file: "class-of-2026/mo8a8606.jpg",
            caption: "After",
            alt: "Three graduates crowd into the frame laughing",
          },
          {
            file: "class-of-2026/mo8a8668.jpg",
            caption: "Embrace",
            alt: "Two graduates in red gowns hug on the field",
          },
        ],
      },
      {
        kind: "single",
        at: "right",
        size: "s",
        plate: {
          file: "class-of-2026/mo8a8783.jpg",
          caption: "Dusk",
          alt: "Two graduates in red gowns and sunglasses under an evening sky",
        },
      },
    ],
  },
  {
    slug: "film",
    title: "On Film",
    meta: "Streets · Places · The everyday",
    note: "The slower half of the practice — a roll in the pocket, wherever I am.",
    folders: ["film"],
    opener: {
      file: "film/img-6555.jpg",
      caption: "Rail",
      alt: "A snowboarder slides a long rail in a snowy terrain park ringed by pines",
    },
    rows: [
      {
        kind: "single",
        at: "center",
        size: "m",
        plate: {
          file: "film/img-6526.jpg",
          caption: "Hoboken Terminal",
          alt: "A runner in a yellow shirt crosses the street below the Hoboken Terminal clock tower",
        },
      },
      {
        kind: "pair",
        variant: "lead",
        plates: [
          {
            file: "film/img-6637.jpg",
            caption: "Kielbasa · Italian",
            alt: "A food stand with Kielbasa and Italian signs, backlit by the summer sun",
          },
          {
            file: "film/img-6493.jpg",
            caption: "D&V Barber Shop",
            alt: "A neon barber shop sign reading Hoboken, NJ, glowing in a window at night",
          },
        ],
      },
      {
        kind: "single",
        at: "left",
        size: "s",
        plate: {
          file: "film/img-6611.jpg",
          caption: "Light through the arch",
          alt: "A shaft of light falls across pavement through a dark archway",
        },
      },
      {
        kind: "pair",
        variant: "stagger",
        plates: [
          {
            file: "film/img-6587.jpg",
            caption: "Chinatown",
            alt: "A narrow Chinatown street with red signs and outdoor tables",
          },
          {
            file: "film/img-6620.jpg",
            caption: "Daylilies",
            alt: "Orange daylilies in close-up against green stems",
          },
        ],
      },
      {
        kind: "single",
        at: "right",
        size: "m",
        plate: {
          file: "film/img-6531.jpg",
          caption: "Crossing",
          alt: "A couple in winter coats walks toward the camera on a city sidewalk",
        },
      },
      {
        kind: "pair",
        variant: "even",
        plates: [
          {
            file: "film/img-6633.jpg",
            caption: "Evening, the shore",
            alt: "A large house across a lawn at dusk, framed by dark film borders",
          },
          {
            file: "film/img-6645.jpg",
            caption: "Fair, after dark",
            alt: "A carnival ride lit with colored lights behind metal barriers at night",
          },
        ],
      },
      {
        kind: "single",
        at: "center",
        size: "s",
        plate: {
          file: "film/img-6561.jpg",
          caption: "Chairlift",
          alt: "A chairlift climbs over snow and pines with mountains in the distance",
        },
      },
    ],
  },
];
