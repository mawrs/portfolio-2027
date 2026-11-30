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
    slug: "post-rationalism",
    title: "Post-rationalism",
    date: "2026-11-12",
    description:
      "The process of discovery is not the same as the process of justification.",
    body: [
      [
        text(
          "How you find an idea and how you defend it are different jobs. Discovery is loose. You notice something, try it, and keep the part that holds. Justification comes after, when you need a reason someone else can follow.",
        ),
      ],
      [
        text(
          "Running them in the same order is how good ideas get thrown out. If a thought has to arrive already argued, you only keep the ones that were easy to explain. A lot of the useful ones are obvious only after they have been used.",
        ),
      ],
      [
        text(
          "I try to let the finding happen first. The clean account can be written once there is something to account for.",
        ),
      ],
    ],
  },
  {
    slug: "logical-vs-psychological",
    title: "Logical vs psychological",
    date: "2026-10-07",
    description:
      "A lot of the best marketing comes from the psychological, rather than the logical.",
    body: [
      [
        text(
          "A logical case is easy to respect and hard to remember. It lists the reasons a careful person would agree. Most decisions are not made by that person, in that mood.",
        ),
      ],
      [
        text(
          "The marketing that stays with me works on a feeling first. Recognition, status, relief, the small fear of being the one who didn't switch. The facts are still there. They arrive as permission, after the feeling has already moved.",
        ),
      ],
      [
        text(
          "This only holds if the product is real. Psychology without the thing behind it is a trick. Psychology with the thing behind it is just a better description of how people choose.",
        ),
      ],
    ],
  },
  {
    slug: "building-for-the-outliers",
    title: "Building for the outliers",
    date: "2026-09-02",
    description:
      "Build for the weird, specific needs. That feedback is what makes a product world-class.",
    body: [
      [
        text(
          "The average user asks for the average product. That feedback is useful for sanding off confusion. It is a poor guide for what the thing should become.",
        ),
      ],
      [
        text(
          "The people with a strange, specific need will tell you something the middle will not. They have already bent another tool to do the job. They notice the missing behavior because they hit it every day. Build for them and the product gets a point of view. Everyone else can still use a milder version of the same thing.",
        ),
      ],
      [
        text(
          "I would rather hear from a few people who cannot work without a feature than from a crowd that would not mind it. The first group is how something becomes hard to replace.",
        ),
      ],
    ],
  },
  {
    slug: "thinking-makes-you-too-logical",
    title: "Thinking makes you too logical",
    date: "2026-07-28",
    description:
      "If the solution is obvious, more thinking will hide it.",
    body: [
      [
        text(
          "Some problems have a plain answer, and thinking is how you miss it. You start generating options and weighing them. The obvious one stops looking like a candidate, because it feels too small for the time you have already spent.",
        ),
      ],
      [
        text(
          "When the page is full of mechanisms, I try to ask what I would do if I were not allowed to be clever. Often that answer was available at the start.",
        ),
      ],
      [
        text(
          "Thinking is for the moment the obvious thing fails. It is a bad first move when the obvious thing would have worked.",
        ),
      ],
    ],
  },
  {
    slug: "10x1-is-not-1x10",
    title: "10x1 is not the same as 1x10",
    date: "2026-06-16",
    description:
      "Ten people saving forty minutes is a convenience. One person saving four hundred is a different kind of change.",
    body: [
      [
        text(
          "In math and science they are the same number. In a life they are not. Ten people each saving forty minutes on a faster train have had a nicer trip. One person saving four hundred minutes has been given most of a day.",
        ),
      ],
      [
        text(
          "Products get scored as if the totals trade. A small gain for many people adds up on a chart. A large gain for one person looks narrow. The chart cannot say that the first is a convenience and the second is closer to science fiction: enough time back that the day itself changes.",
        ),
      ],
      [
        text(
          "Both can be worth building. They are not the same outcome.",
        ),
      ],
    ],
  },
  {
    slug: "information-asymmetry",
    title: "Information asymmetry",
    date: "2026-05-05",
    description:
      "Sellers know far more about what they are selling than buyers know about what they are buying.",
    body: [
      [
        text(
          "The person selling a thing has lived with it. They know what fails, what the demo is papering over, which sentence is doing more work than the product. The buyer has a page, a price, and a few claims.",
        ),
      ],
      [
        text(
          "Some of that gap is just what it means to have made the thing. You cannot know it as well as the person who built it. A lot of marketing widens the gap anyway. The claim gets cleaner than the object, and the detail that would change the decision is the one left off the page.",
        ),
      ],
      [
        text(
          "I am never sure how much of this is by design and how much is poor marketing. The test I trust is simple. After you have paid, are you learning what you were told, or what was left out?",
        ),
      ],
    ],
  },
  {
    slug: "placebo-effects",
    title: "Placebo effects",
    date: "2026-03-24",
    description:
      "The belief does part of the work, in medicine, in bravery, and in sleep.",
    body: [
      [
        text(
          "Placebo effects are everywhere once you start looking. Advil can hurt less because you trust the name. A drink can make you braver before the alcohol has had time to work. Melatonin can help you sleep because you have decided that tonight you will.",
        ),
      ],
      [
        text(
          "These may not be the cleanest examples. A real ingredient and a believed one can sit in the same dose. The pattern is still hard to unsee. People respond to the story of what is about to happen, and that response becomes part of the result.",
        ),
      ],
      [
        text(
          "If you make something a person uses on themselves, the frame is not decoration. It changes what they feel the thing did.",
        ),
      ],
    ],
  },
  {
    slug: "variance-is-killing-creativity",
    title: "Variance is killing creativity",
    date: "2026-02-10",
    description:
      "A small chance of a nightmare outweighs a likely, modest gain. That is why the safe name wins.",
    body: [
      [
        text(
          "A one percent chance of a nightmare dwarfs a ninety-nine percent chance of a ten percent gain. Expected value says take the gain. Almost nobody does. The bad story is heavier than its probability.",
        ),
      ],
      [
        text(
          "This is why people trust large companies. They have a lot to lose if one customer has a terrible experience, and everyone knows it. Imagine an LG refrigerator that did not freeze. That story would travel. A refrigerator startup might survive the same mistake once. The company with the logo on a million kitchens cannot.",
        ),
      ],
      [
        text(
          "The cost is creativity. New work has a wider spread of outcomes, including the bad tail. If the only acceptable risk is the one a large company would take, most of the interesting attempts never start. The caution makes sense for the buyer. It is a hard climate for anyone trying to make the next thing.",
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
    links: [],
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
    links: [],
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
