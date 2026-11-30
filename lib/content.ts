export type Inline =
  | { kind: "text"; value: string }
  | { kind: "link"; label: string; href: string }
  | { kind: "pill"; label: string; href: string };

export type Post = {
  slug: string;
  title: string;
  date: string;
  description: string;
  body: Inline[][];
};

export type WorkLink = {
  label: string;
  href: string;
  text: string;
};

export type Work = {
  slug: string;
  title: string;
  role: string;
  year: string;
  summary: string;
  body: Inline[][];
  scope: string;
  stack: string;
  links: WorkLink[];
  frames: number;
};

export const site = {
  name: "Martin Tejeda",
  role: "Product designer at",
  roleLink: { label: "Robinhood", href: "https://robinhood.com" },
  description:
    "Martin Tejeda designs and builds products, websites, and identity systems.",
  email: "hello@martintejeda.com",
  location: "",
  timeZone: "America/Denver",
  socials: [
    { label: "X", href: "https://x.com" },
    { label: "Are.na", href: "https://www.are.na" },
    { label: "Instagram", href: "https://instagram.com" },
  ],
};

const text = (value: string): Inline => ({ kind: "text", value });
const link = (label: string, href: string): Inline => ({
  kind: "link",
  label,
  href,
});
const pill = (label: string, href: string): Inline => ({
  kind: "pill",
  label,
  href,
});

export const homeIntro: Inline[][] = [
  [
    text(
      "I care about software and design that hold up — useful first, and pleasant because they work.",
    ),
  ],
  [
    text(
      "I design and build products, websites, and identity systems. Lately: Field, Still, and a few quiet experiments.",
    ),
  ],
  [
    text("Read more "),
    pill("about", "/about"),
    text(" me, see my works below, find my "),
    pill("writing", "/writing"),
    text(" here, or reach me at "),
    pill("email", `mailto:${site.email}`),
    text("."),
  ],
];

export const aboutLead: Inline[][] = [
  [text("I'm Martin. A designer and engineer.")],
  [
    text(
      "I design and build software, sites, and the occasional identity. Most of the time goes into the parts people feel, and the parts that still have to work a year later.",
    ),
  ],
  [
    text(
      "A detail should have a reason. Sometimes the reason is that the thing works better. Sometimes it is simply that it feels right.",
    ),
  ],
  [
    text(
      "Outside the work I read, walk, take photos, and keep a short list of tools I wish existed.",
    ),
  ],
];

export const aboutMore: Inline[][] = [
  [
    text("Personal projects: "),
    link("Field", "/works/field"),
    text(", "),
    link("Still", "/works/still"),
    text(", and a handful of "),
    link("studies", "/works/studies"),
    text("."),
  ],
  [
    text("Reach me at "),
    link("email", `mailto:${site.email}`),
    text(". I'm also on "),
    link("X", site.socials[0].href),
    text(", "),
    link("Are.na", site.socials[1].href),
    text(", and "),
    link("Instagram", site.socials[2].href),
    text("."),
  ],
];

export const posts: Post[] = [
  {
    slug: "things-worth-keeping",
    title: "Things worth keeping",
    date: "2026-07-26",
    description:
      "A short note on making things someone might still want next year.",
    body: [
      [
        text(
          "I keep a short list of things I don't want to replace. A pen that still writes. A chair I never think about. Software that opens the same way it did two years ago.",
        ),
      ],
      [
        text(
          "Most of what I make is the other kind of object: a site, a tool, a first version. Those should still be made as if someone might keep them. The alternative is a pile of things that only worked the week they shipped.",
        ),
      ],
      [
        text(
          "When a product gets easier to produce, it gets easier to abandon. I try to spend the saved time on the parts that make it worth opening again. The empty state. The type. The one path that should feel obvious.",
        ),
      ],
      [
        text(
          "That is the whole preference. Make fewer things, and make them so they can stay.",
        ),
      ],
    ],
  },
  {
    slug: "a-smaller-place-to-think",
    title: "A smaller place to think",
    date: "2026-04-28",
    description: "Why Field is a canvas of notes instead of a straight line.",
    body: [
      [
        text(
          "Field started as a complaint. A document is a straight line, and a lot of thinking is not. I wanted a page where a note could sit beside the note that disagreed with it.",
        ),
      ],
      [
        text(
          "It is a canvas of cards. You write, split, and drag. Nothing is generated for you. The point is to see the shape of a thought before you commit to a paragraph.",
        ),
      ],
      [
        text(
          "I designed and built it alone. The hard part was not the canvas. It was how a card should move when you let go of it, and how quiet the page should stay while you are still deciding.",
        ),
      ],
      [
        text(
          "It is still a personal tool. I open it when a document feels too early, then go back to writing once the shape is clear.",
        ),
      ],
    ],
  },
  {
    slug: "a-timer-on-purpose",
    title: "A timer, on purpose",
    date: "2026-03-22",
    description: "Notes on Still, an interval timer that tries to disappear.",
    body: [
      [
        text(
          "Still is an interval timer. One duration, a start button, and a screen that gets out of the way.",
        ),
      ],
      [
        text(
          "I made it because the timers I already had were loud about everything except the time. Streaks, suggestions, a reason to open the app again tomorrow. I wanted the opposite. Set it, put the phone down, and hear a quiet end.",
        ),
      ],
      [
        text(
          "Design and build were both mine. The clock was the easy part. Deciding what to leave out took longer than drawing the screen.",
        ),
      ],
      [
        text(
          "If it works, you forget it is there. That felt like the right measure for this one.",
        ),
      ],
    ],
  },
  {
    slug: "what-im-using",
    title: "What I'm using",
    date: "2026-01-10",
    description: "A short list of tools, and a reason to keep it short.",
    body: [
      [
        text(
          "A paper notebook for anything I don't want in a database. A code editor with almost no theme. A browser, and too many tabs, which I am not going to pretend is a system.",
        ),
      ],
      [
        text(
          "I change tools slowly. If something still works, I would rather learn it better than replace it. New software has a cost that doesn't show up in the feature list: you have to trust it again.",
        ),
      ],
      [
        text(
          "The list is short on purpose. When I add something, I try to take something else off.",
        ),
      ],
    ],
  },
  {
    slug: "why-this-site-is-plain",
    title: "Why this site is plain",
    date: "2025-12-30",
    description: "A column of text, a few pictures, and a way to get in touch.",
    body: [
      [
        text(
          "This site is a column of text, a few pictures, and a way to reach me. I made it this way because a personal site starts to collect chrome the moment you let it.",
        ),
      ],
      [
        text(
          "There is no menu. The name goes home. Writing is a list. Work is a picture and a paragraph. If that is enough, the extra pieces were never doing anything.",
        ),
      ],
      [
        text(
          "I will change it when the work changes. Until then I would rather edit a sentence than a layout.",
        ),
      ],
    ],
  },
];

export const works: Work[] = [
  {
    slug: "studies",
    title: "Studies",
    role: "Personal experiments",
    year: "2026",
    summary:
      "A collection of small interface studies, made to learn a behavior or test an idea.",
    body: [
      [
        text(
          "These are not products. Each one is a single question: how a card should stack, how a list should reveal, how much motion a quiet page can take before it feels busy.",
        ),
      ],
      [
        text(
          "I keep them because the useful part is usually smaller than a project. A gesture. A proportion. A color that only works next to another color. The studies are where those get tried before they end up in something real.",
        ),
      ],
    ],
    scope: "Personal experiments, built to learn one thing at a time.",
    stack: "Mostly the web. HTML, CSS, and a little JavaScript.",
    links: [],
    frames: 2,
  },
  {
    slug: "field",
    title: "Field",
    role: "Product design and development",
    year: "2026",
    summary:
      "A canvas of notes for thinking before the writing starts. Solo design and build. Cards you can split, drag, and leave beside each other.",
    body: [
      [
        text(
          "Field is for the stage when a document is too early. Notes sit on an open canvas instead of in a line, so two ideas can stay next to each other without one having to come first.",
        ),
      ],
      [
        text(
          "There is no account and nothing is generated. It is a place to see the shape of a thought, then leave once a paragraph would do.",
        ),
      ],
    ],
    scope: "Product design and development. Solo project.",
    stack: "React and TypeScript. A canvas, local state, and no backend.",
    links: [
      {
        label: "Writeup",
        href: "/writing/a-smaller-place-to-think",
        text: "A smaller place to think",
      },
    ],
    frames: 2,
  },
  {
    slug: "still",
    title: "Still",
    role: "iOS app design and development",
    year: "2026",
    summary:
      "An interval timer for iOS. One duration, a start button, and a screen that gets out of the way. Solo design and build.",
    body: [
      [
        text(
          "Still does one thing. You set a length of time, start it, and put the phone down. At the end it chimes once.",
        ),
      ],
      [
        text(
          "The design is whatever was left after removing streaks, suggestions, and a reason to open it tomorrow. The clock was easy. The leaving-out took longer.",
        ),
      ],
    ],
    scope: "iOS app design and development. Solo project.",
    stack: "SwiftUI. One screen, a timer, and a soft end chime.",
    links: [
      {
        label: "Writeup",
        href: "/writing/a-timer-on-purpose",
        text: "A timer, on purpose",
      },
    ],
    frames: 2,
  },
  {
    slug: "room",
    title: "Room",
    role: "Website design and development",
    year: "2025",
    summary:
      "A website for a small studio. A typographic layout built around projects, a short index, and a journal.",
    body: [
      [
        text(
          "Room is a site for showing work without turning it into a campaign. Large type, a quiet grid, and pictures that are allowed to be the loudest thing on the page.",
        ),
      ],
      [
        text(
          "The system is small on purpose: a project page, a list, and a journal. Enough to publish, not enough to maintain a second product.",
        ),
      ],
    ],
    scope: "Website design and development.",
    stack: "A typographic layout, a project index, and a journal.",
    links: [],
    frames: 2,
  },
  {
    slug: "signal",
    title: "Signal",
    role: "Logo and identity system",
    year: "2025",
    summary:
      "Visual identity for a small press. A mark, a pair of typefaces, and a short system that works in print and on the web.",
    body: [
      [
        text(
          "Signal is an identity for a press that publishes slowly. The mark is a simple overlap, drawn so it still reads at the size of a spine and the size of a favicon.",
        ),
      ],
      [
        text(
          "The system stays short. Two typefaces, a narrow palette, and a few rules for covers. Anything that needed a guideline for every case was probably too much.",
        ),
      ],
    ],
    scope: "Logo, typography, and a minimal identity system.",
    stack: "A mark, two typefaces, and a palette shared by print and web.",
    links: [],
    frames: 2,
  },
  {
    slug: "lark",
    title: "Lark",
    role: "Brand and app design",
    year: "2025",
    summary:
      "A small product for keeping up with people you actually know. Naming, identity, and a first pass at the app.",
    body: [
      [
        text(
          "Lark is a concept for staying close to a few people, without a feed. The product is a short list of conversations and a nudge when one has gone quiet.",
        ),
      ],
      [
        text(
          "I designed the name, the mark, and the main screens together, so the brand and the interface would feel like the same decision. It is a prototype, not a company.",
        ),
      ],
    ],
    scope: "Brand identity and product design for an early concept.",
    stack: "Naming, a visual identity, and a prototype of the core loop.",
    links: [],
    frames: 2,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}
