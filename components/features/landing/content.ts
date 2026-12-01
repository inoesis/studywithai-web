export const primaryBtn =
  "inline-flex items-center gap-2 bg-cobalt font-semibold text-white transition hover:bg-cobalt-dark active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2";

// "/#…" so the links also work from the other public pages.
export const NAV_LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#how", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#marketplace", label: "Marketplace" },
];

export const DEMO_CARDS = [
  {
    subject: "Biology 201",
    q: "Where is ATP produced during cellular respiration?",
    a: "In the mitochondria — most of it at the inner membrane during oxidative phosphorylation.",
  },
  {
    subject: "Organic chem",
    q: "What kind of reaction converts an alkene to an alkane?",
    a: "Hydrogenation — addition of H₂ across the double bond, usually over a metal catalyst.",
  },
  {
    subject: "World history",
    q: "Which 1919 treaty formally ended World War I?",
    a: "The Treaty of Versailles — signed on 28 June 1919 at the Palace of Versailles.",
  },
];

export const UNIVERSITIES = [
  "Stanford",
  "MIT",
  "Cambridge",
  "NUS",
  "UCLA",
  "Toronto",
];

export const TESTIMONIALS = [
  {
    quote:
      "I stopped cramming. It just told me what to review each day and by finals week I actually felt ready — for once.",
    name: "Maya A.",
    role: "Pre-med, UCLA",
    rating: 5,
  },
  {
    quote:
      "Uploading my lecture PDFs and getting flashcards back the same minute feels illegal. The quizzes actually match what's on the exam.",
    name: "Jordan T.",
    role: "CS, Toronto",
    rating: 5,
  },
  {
    quote:
      "As a tutor I can see exactly where my students are stuck between sessions. I show up already knowing what to work on.",
    name: "Rima O.",
    role: "Physics tutor",
    rating: 4.5,
  },
];

const CATEGORY = {
  Engineering: "bg-cobalt-tint text-cobalt",
  University: "bg-mint text-navy",
  Medical: "bg-blush text-navy",
  Scholarship: "bg-marker text-navy",
};

// exam, category, title, author, topics, rating, enrolled, header tint
export const PLANNERS = (
  [
    [
      "JEE Main",
      "Engineering",
      "JEE Main, full syllabus",
      "Dr. R. Iyer",
      180,
      "4.9",
      "42k",
      "#C7D3FF",
    ],
    [
      "JEE Advanced",
      "Engineering",
      "JEE Advanced, 2-year track",
      "K. Menon",
      210,
      "4.9",
      "28k",
      "#C9EFDA",
    ],
    [
      "BITSAT",
      "Engineering",
      "BITSAT crash course",
      "A. Rao",
      96,
      "4.7",
      "11k",
      "#FFD6E2",
    ],
    [
      "VITEEE",
      "Engineering",
      "VITEEE, 12-week plan",
      "S. Nair",
      88,
      "4.6",
      "7.4k",
      "#FFF0A8",
    ],
    [
      "MHT CET",
      "Engineering",
      "MHT CET, PCM sprint",
      "P. Deshmukh",
      102,
      "4.7",
      "9.1k",
      "#C7D3FF",
    ],
    [
      "CUCET",
      "University",
      "CUCET entrance prep",
      "M. Gupta",
      74,
      "4.5",
      "5.2k",
      "#C9EFDA",
    ],
    [
      "NEET UG",
      "Medical",
      "NEET UG, biology intensive",
      "Dr. V. Reddy",
      165,
      "4.9",
      "51k",
      "#FFD6E2",
    ],
    [
      "CUET UG",
      "University",
      "CUET UG, domain + general",
      "N. Sharma",
      120,
      "4.6",
      "33k",
      "#C7D3FF",
    ],
    [
      "INSPIRE SHE",
      "Scholarship",
      "INSPIRE-SHE scholarship prep",
      "Dr. L. Bose",
      60,
      "4.8",
      "3.8k",
      "#FFF0A8",
    ],
  ] as const
).map(([exam, category, title, author, topics, rating, enrolled, tint]) => ({
  exam,
  category,
  title,
  author,
  topics,
  rating,
  enrolled,
  tint,
  categoryClass: CATEGORY[category],
}));

export const FAQS = [
  {
    q: "Do I need to upload my own notes?",
    a: "Not at all. You can start from a published planner in the marketplace, or upload a PDF, syllabus, or lecture notes to ground everything in your own material. Most students do a mix of both.",
  },
  {
    q: "What happens when I fall behind?",
    a: "Life happens. Missed days are carried forward automatically, and you can reschedule everything from today with one tap — work you've already mastered stays put, and the rest redistributes across the days you have left.",
  },
  {
    q: "Is the AI just making things up?",
    a: "Ask Lisa answers from your material, not the open internet — every response cites the exact section it came from, so you can check the source. Flashcards and quizzes are generated from the content you provide.",
  },
  {
    q: "Can a tutor or teacher follow along?",
    a: "Yes. Invite a mentor by email and they can view your planner progress — mastery, streaks, and weak topics — so your sessions start with what actually needs work.",
  },
  {
    q: "Does the math actually render?",
    a: "It does — equations render cleanly across lessons, flashcards, quizzes, and results. No broken symbols, no mangled subscripts.",
  },
];

// Footer items with no href have no page yet: they render as plain text, not dead links.
export const FOOTER_COLUMNS: {
  title: string;
  items: { label: string; href?: string }[];
}[] = [
  {
    title: "Product",
    items: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how" },
      { label: "Pricing", href: "/pricing" },
      { label: "Marketplace", href: "/#marketplace" },
      { label: "For schools" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    items: [{ label: "Privacy" }, { label: "Terms" }, { label: "Security" }],
  },
];

export const SOCIALS: { label: string; href?: string }[] = [
  { label: "Twitter" },
  { label: "Instagram" },
  { label: "TikTok" },
];
