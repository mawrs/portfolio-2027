export type Inline =
  | { kind: "text"; value: string }
  | { kind: "link"; label: string; href: string };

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
  notes: string[];
  links: WorkLink[];
  frames: number;
  inProgress?: boolean;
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
export const homeIntro: Inline[][] = [
  [
    text(
      "I care about software and design that hold up — useful first, and pleasant because they work.",
    ),
  ],
  [
    text(
      "I design and build products, websites, and identity systems. Lately: Facebook, ELFI, and SouthEast Bank.",
    ),
  ],
  [
    text("Read more "),
    link("about", "/about"),
    text(" me, see my works below, find my "),
    link("writing", "/writing"),
    text(" here, or reach me at "),
    link("email", `mailto:${site.email}`),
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
    text("Projects: "),
    link("Facebook", "/works/studies"),
    text(", "),
    link("ELFI", "/works/field"),
    text(", and "),
    link("SouthEast Bank", "/works/still"),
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
    slug: "a-need-is-a-verb",
    title: "A need is a verb",
    date: "2026-11-30",
    description:
      "People don't need a vase. They need to display flowers.",
    body: [
      [
        text(
          "People don't need a vase. They need to display flowers. They don't need a teacup. They need to drink tea. The object is a noun you can hold. The need is the action it stands in for.",
        ),
      ],
      [
        text(
          "A brief that starts from the noun stays there. You can change the glaze, the handle, the weight, and still be improving the wrong thing. Flowers can hang from a nail or sit in a jar. Tea can be drunk from something that was never a cup. The verb is what survives when the product is swapped out.",
        ),
      ],
      [
        text(
          "I try to write the need as something a person does. If the sentence still holds after the product is taken out of it, that sentence is the brief. The object is only one way to finish it.",
        ),
      ],
    ],
  },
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
    title: "Facebook",
    role: "Cross-Profile Notifications",
    year: "2026",
    summary:
      "Toggle between notifications from different Pages without swapping the entire Facebook account.",
    notes: [
      "Notifications were tied to the signed-in account, so reading another Page meant leaving it. The decision was to move the stream and leave the account where it is.",
      "That line was set with the people who run more than one Page and with the team on the notification surface. The account had to stay. The list was the part that could change.",
      "It could move once a notification switch was accepted as something smaller than an account switch. The design stayed inside that agreement.",
    ],
    links: [],
    frames: 4,
  },
  {
    slug: "field",
    title: "ELFI",
    role: "Student Loan Financing",
    year: "2026",
    summary:
      "Make it easier for college students to decipher between fixed vs variable rates of their private loans.",
    notes: [
      "Fixed and variable were offered as if they were the same choice. The decision was to make the comparison the product: how each rate behaves, before anything is signed.",
      "A student sees the page once. The people responsible for the terms see it on every loan. The comparison had to be plain enough for the first and exact enough for the second.",
      "The rates stayed as they were. The yes was for showing the difference before the signature, without the disclosure turning into a second application.",
    ],
    links: [],
    frames: 4,
  },
  {
    slug: "still",
    title: "SouthEast Bank",
    role: "Bank account opening",
    year: "2026",
    summary:
      "Making it easy for customers to open checking, savings, or CD accounts.",
    notes: [
      "Checking, savings, and a CD were splitting into separate applications. The decision was one path, with the account type still visible after the choice is made.",
      "The customer, the branch, and the review all meet on the same form. The work was keeping that handoff short, so each of them can see which step they are on.",
      "Agreement was on the sequence: what is required now, what can wait, and that a CD uses the same front door as checking. After that, the screen could stay simple.",
    ],
    links: [],
    frames: 4,
  },
  {
    slug: "room",
    title: "Robinhood",
    role: "Deactivation",
    year: "2025",
    summary:
      "Streamlining the deactivation process to allow customers to withdraw their funds quicker.",
    notes: [
      "Deactivation was holding the withdrawal. The decision was to let the money leave first, and treat closing the account as what follows.",
      "The path is shared by the people who release the funds and the people who close the account. The order has to be one a customer can finish and both of those sides can still complete.",
      "Still with review. The open question is how much of the closure can wait until the money is out, and what has to be confirmed before it goes.",
    ],
    links: [],
    frames: 4,
    inProgress: true,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}
