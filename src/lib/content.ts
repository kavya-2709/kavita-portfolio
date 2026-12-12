export const profile = {
  name: "Kavita Yadav",
  title: "Product & UX Designer",
  subtitle: "AI Products · Interaction Design",
  tagline: "I turn ambiguous problems into shipped experiences people actually love.",
  location: "India",
  email: "kavyacanvas@gmail.com",
  phone: "+91 9670605924",
  stats: [
    { value: "40%", label: "Less time to finish a booking" },
    { value: "1,00,000+", label: "People reached across shipped work" },
    { value: "10+", label: "Products shipped end-to-end" },
  ],
  links: {
    behance: "https://www.behance.net/kavitayadav21",
    linkedin: "https://www.linkedin.com/in/kavita-yadav-6b1759255/",
    twitter: "https://x.com/CanvasInMotion7",
    instagram: "https://www.instagram.com/untitled_lemmedesign/",
    /**
     * The live Google Doc, so the resume is edited in one place and the
     * site never serves a stale copy. Opens in a new tab.
     *
     * `/preview` rather than the `/edit?usp=sharing` address it was shared
     * as: preview is the read-only view, with no editor chrome, no
     * toolbar and no suggestion of a document anyone is meant to change.
     * The `/edit` URL still works for Kavita, who is signed in.
     *
     * The old `public/kavita-yadav-resume.pdf` is left in place rather
     * than deleted: it is the fallback if the doc's sharing is ever
     * tightened, and nothing links to it now.
     */
    resume:
      "https://docs.google.com/document/d/1T2JzLbNeO-op8ziAvkP2y02_610pDitB2vArv-ZlJ84/preview",
  },
};

export const companies = [
  "Clean4Wheels",
  "Aumraa",
  "NioPractice",
  "BrandContext",
  "KnowYourColleges",
];

/**
 * The career, grouped into the three things it actually was: one full-time
 * role, a run of client and internship work, and the incubator programme.
 *
 * Six separate rows read as a long trail with two identical "2024/25"
 * labels next to each other, which is what made the old version confusing.
 * Grouping keeps the client names visible (Clean4Wheels and NioPractice are
 * both case studies, so burying them under "various clients" would break the
 * link to the work) while collapsing the dates to one span per row.
 *
 * Spans are derived from the real dates below, not from the old Framer copy,
 * which had the client work at 2022–2024. It actually runs 2024 to 2026.
 *
 * `roles` is the underlying detail. It isn't rendered; it's kept because the
 * case studies will want it.
 */
export const experience = [
  {
    id: "aumraa",
    years: "2026",
    org: "Aumraa",
    role: "Product Designer",
    kind: "Full-time",
    tags: ["End to end flows", "Design systems", "Accessibility"],
    roles: [
      {
        role: "Product Designer",
        period: "Feb 2026 to May 2026",
        points: [
          "Designed 15+ end-to-end flows across discovery, onboarding, Panchang, Puja booking, reminders, and My Pujas for a B2C faith-tech app.",
          "Ensured WCAG 2.1 alignment and design consistency across platforms, working with PMs and engineers in bi-weekly reviews.",
        ],
      },
    ],
  },
  {
    id: "clients",
    years: "2024 to 2026",
    org: "Clean4Wheels, NioPractice, BrandContext, KnowYourColleges",
    role: "Design internships and client work",
    kind: "Contract",
    tags: ["Booking platforms", "EdTech", "UX research"],
    roles: [
      {
        role: "Product Intern, BrandContext",
        period: "Oct 2025 to Feb 2026",
        points: [
          "Partnered with product & engineering across 3 feature cycles, translating requirements into wireframes and interactive prototypes.",
        ],
      },
      {
        role: "User Experience Designer, Clean4Wheels",
        period: "Jan 2025 to Jun 2025",
        points: [
          "Redesigned the end-to-end booking flow across 6 screens, simplifying a 9-step process to 5 steps and cutting task turnaround time by 40%.",
          "Built and documented a scalable Figma design system across a multi-role platform (customer, washer, admin).",
        ],
      },
      {
        role: "UI Design Intern, NioPractice",
        period: "Dec 2024 to Jan 2025",
        points: [
          "Redesigned Practice Hub and Dashboard IA to reduce cognitive load and simplify exam prep.",
          "Introduced guided learning and difficulty-based progress tracking, with a 28% increase in test completion and 35% growth in DAU.",
        ],
      },
      {
        role: "UX Design Intern, KnowYourColleges",
        period: "Jun 2024 to Jan 2025",
        points: [
          "Conducted user research and prototypes to improve task clarity and navigation in the college discovery process.",
        ],
      },
    ],
  },
  {
    id: "incubator",
    years: "2023 to 2025",
    org: "Software Incubator",
    role: "Product design, incubation programme",
    kind: "Programme",
    tags: ["MVP design", "Product ideation", "Startup collaboration"],
    roles: [
      {
        role: "Product Design, Incubation Program",
        period: "2023 to 2025",
        points: [
          "Built and shipped MVPs alongside startup founders in a structured product incubation programme.",
          "Contributed to product ideation, rapid prototyping and cross-functional collaboration, designing real products from scratch.",
        ],
      },
    ],
  },
];

/* ── About page ──────────────────────────────────────────────────────
   Three environments: the surface (hero), the shallows (career), the
   depths (life tiles). Copy only — the page itself is pages/AboutPage.tsx. */
export const aboutPage = {
  eyebrow: "About me",
  /** Two lines. The turn happens on the full stop. */
  statement: "I trained as an engineer, now I design what people actually touch",
  intro: [
    "Engineering taught me how systems break. Design taught me that people give up long before the system does, usually somewhere around step seven of a nine-step form.",
    "Two years, ten products, four industries: car care, exam prep, faith-tech and property. Different users, same job. Find the knot, pull the right thread, make the next step obvious.",
    "Along the way, a Smart India Hackathon win and work that reached over a hundred thousand people.",
  ],
  /** The four credentials a hiring manager scans for first. */
  badges: [
    "AI-Assisted Design",
    "B.Tech Computer Science",
    "2+ Years Experience",
    "Web & Mobile",
  ],
  cta: "See the work",

  /** Dive stations — the labels on the depth rail. */
  stations: ["Surface", "What I do", "Track record", "Off the clock"],

  experienceTitle: "Where I've worked",
  experienceLead:
    "Four industries, one throughline: flows that measurably move.",

  beyondTitle: "Beyond the screen",
  beyondLead:
    "I sketch, I go looking for new places, and I look after two very small animals. The sketchbook keeps me grounded, the rest keeps me curious.",
  /** Matches the reel's actual behaviour — it pauses under the cursor. */
  cue: "Hover to pause",
};

/**
 * The reflective beat between the intro and the process — deliberately the
 * quietest thing on the page.
 *
 * `photo` is the one photograph in the scrapbook composition. Swap it for a
 * portrait when one is available in `public/life/`; the coastal photo is
 * standing in because it matches the collected-from-a-shoreline idea.
 */
export const personalInterlude = {
  label: "About me",
  heading: ["Curious by nature", "Intentional by design"],
  body: "I pay attention to the small things: why people hesitate, what makes an interaction click, and how an idea turns into something worth using.",
  /** The second paragraph earns the first one — this is the credibility beat. */
  bodyTwo:
    "Engineering taught me how systems break. Design taught me that people give up long before the system does, usually somewhere around step seven of a nine-step form.",
  /** The line on the small paper note pinned into the composition. */
  note: "why does this feel hard?",
};

/**
 * The scattered photo pile in the About opener. Back to front.
 *
 * `x`/`y` are percentages of each photo's OWN size, not the container — so
 * the arrangement holds its proportions at every breakpoint instead of
 * needing a second set of numbers for mobile.
 *
 * The step is 40% across and 50% down. That leaves each photo overlapped by
 * the next across 60% of its width and 50% of its height — 30% covered, so
 * **70% of every photo stays visible**, and the step is large enough that
 * photo 1 and photo 3 never touch (80% across, 100% down = no overlap).
 * Measured in-browser rather than eyeballed; a smaller step buried the back
 * two photos at 40%.
 */
export const photoScatter = [
  {
    src: "/life/me-snow.jpeg",
    alt: "Kavita in a red beanie, throwing peace signs below a snowline in Himachal",
    tilt: -7,
    x: "0%",
    y: "0%",
  },
  {
    src: "/life/me-flowers.jpeg",
    alt: "Kavita holding a handful of white blossom on a mountain path",
    tilt: 5,
    x: "40%",
    y: "50%",
  },
  {
    src: "/life/me-sea.jpeg",
    alt: "Kavita standing in breaking surf at sunset",
    tilt: -3,
    x: "80%",
    y: "100%",
  },
];

/**
 * How the work actually goes. Four cards pegged to a thread — the order is
 * how she moves through a problem, not a list of services.
 *
 * `tilt` and `drop` place each card by hand: `drop` is the vertical offset in
 * pixels that breaks the four-column grid into something hung, not aligned.
 */
export const howIWork = {
  label: "How I work",
  heading: ["Ask first", "Then make it real"],
  body: "I move from questions to prototypes, turning messy problems into products that feel clear and useful.",
  /**
   * Four parts of one practice, not four services. They overlap on the page
   * because they overlap in the work, and focusing one brings that part
   * forward without the others going away. That is the whole metaphor.
   *
   * `tilt` is the resting rotation, `drop` the resting vertical offset (lg
   * and up only), `paper` the surface tone. Keep the copy this short: the
   * section has about ten seconds to land.
   */
  cards: [
    {
      id: "why",
      title: "I start with why",
      body: "I dig into people, context, and the messy bits before drawing the first screen.",
      tilt: -4,
      drop: 0,
      paper: "bg-white",
      sticker: "/life/sticker-why.webp",
      stickerAlt: "Sticker of a startled cat captioned HUH!?",
      stickerTilt: -12,
    },
    {
      id: "simple",
      title: "I make complexity feel simple",
      body: "I turn tangled journeys into clear flows that feel natural to use.",
      tilt: 2,
      drop: 34,
      paper: "bg-mist-gray",
      sticker: "/life/sticker-problem.png",
      stickerAlt: "Sticker of a pleased cat giving a thumbs up",
      stickerTilt: 8,
    },
    {
      id: "details",
      title: "I care about the details",
      body: "Systems, hierarchy, motion, and tiny interactions make the experience feel like one product.",
      tilt: -2,
      drop: 12,
      paper: "bg-solar-wash/40",
      sticker: "/life/sticker-detail.webp",
      stickerAlt: "Sticker of a cat in reading glasses studying a document",
      stickerTilt: -6,
    },
    {
      id: "repeat",
      title: "I make, test, repeat",
      body: "I prototype ideas early, learn from feedback, and keep refining until the experience clicks.",
      tilt: 4,
      drop: 42,
      paper: "bg-peach-wash/35",
      sticker: "/life/sticker-repeat.png",
      stickerAlt: "Sticker of a cat pressing a keyboard key labelled perfect",
      stickerTilt: 14,
    },
  ],
};


export const capabilities = [
  {
    name: "Product Thinking",
    detail: "Connecting user needs to business goals across the full product lifecycle.",
  },
  {
    name: "UX Research",
    detail: "Interviews, surveys and competitive analysis to ground decisions in real user data.",
  },
  {
    name: "User Flows",
    detail: "Mapping end-to-end journeys to remove friction before pixels are touched.",
  },
  {
    name: "Wireframing",
    detail: "Rapid low-fi layouts that communicate structure and interaction logic clearly.",
  },
  {
    name: "Interaction Design",
    detail: "Micro-interactions and transitions that make interfaces feel alive and responsive.",
  },
  {
    name: "Design Systems",
    detail: "Scalable component libraries that keep design and engineering aligned and fast.",
  },
  {
    name: "Prototyping",
    detail: "Figma prototypes that validate ideas and flows before engineering begins.",
  },
  {
    name: "AI-Assisted Design",
    detail: "Using AI to accelerate ideation, synthesis and UX writing without losing the human voice.",
  },
  {
    name: "Developer Handoff",
    detail: "Clean specs and annotated files that make engineer–designer collaboration frictionless.",
  },
  {
    name: "Cross-Functional Collaboration",
    detail: "Working across product, engineering and business to deliver outcomes, not just outputs.",
  },
];

/**
 * "Beyond the screen" — real photographs from the Framer site, kept in
 * `public/life/`. `span` drives the collage: "wide" tiles take two columns.
 */
export const beyondScreen = [
  {
    src: "/life/sih-winners.jpg",
    caption: "Smart India Hackathon 2024 Grand Finale winners",
    span: "wide" as const,
  },
  {
    src: "/life/cat.jpg",
    caption: "Tiny creature no. 1",
    span: "tall" as const,
  },
  {
    src: "/life/sketchbook-mokapot.jpg",
    caption: "Sketchbook page, taking a moka pot apart",
    span: "wide" as const,
  },
  {
    src: "/life/hamster.jpg",
    caption: "Tiny creature no. 2",
    span: "tall" as const,
  },
  {
    src: "/life/birds-on-water.jpg",
    caption: "Somewhere new, at the right hour",
    span: "tall" as const,
  },
  {
    src: "/life/whiteboard-sketch.jpg",
    caption: "Thinking out loud, in marker",
    span: "wide" as const,
  },
  {
    src: "/life/software-incubator-team.jpg",
    caption: "The Software Incubator cohort",
    span: "wide" as const,
  },
  {
    src: "/life/sih-board.jpg",
    caption: "SIH 2024, Grand Finale",
    span: "tall" as const,
  },
];

/**
 * The introduction to the stacked work section.
 *
 * Deliberately short. The cards are the section; a long preamble would eat
 * the first screen before a single project appeared. Two lines and one
 * supporting sentence, in the same voice as the Fun statement without
 * borrowing its wording: the two sections sit one above the other on the
 * homepage, so an echo would read as a copy-paste rather than a rhyme.
 *
 * No eyebrow above the heading. A `#Selected work` cue was tried and reads
 * as a social-media tag rather than a section label, and the Fun section
 * directly below opens on its heading with nothing above it, so the two
 * now start the same way.
 *
 * One word is set in the koi orange, in serif italic, exactly as the Fun
 * heading sets its tag. Two sections one above the other, each with a
 * single word lifted the same way, read as one site rather than as two
 * designs that happen to share a page.
 */
export const workStatement = {
  /**
   * One line, and short enough to stay one.
   *
   * It used to be "Products people use, built / one decision at a time"
   * with a hand-placed break, because left to wrap it stranded "time" on
   * its own. Dropping "built" makes the whole thing fit on a single line
   * at the width this sits in, so there is no break to place and nothing
   * to re-measure when the type scale moves.
   */
  headingBefore: "Products people use, one",
  /** The orange word. Fun's heading accents one word too, never two. */
  headingAccent: "decision",
  headingAfter: "at a time",
};

export const workIndex = {
  eyebrow: "Case studies",
  title: "Work",
  subhead:
    "Four products across car care, edtech and property. Different users, same job: making the next step obvious.",
  cta: "Read case study",
};

/**
 * The four cards in the stacked work section, in the order they are met.
 *
 * Clean4Wheels opens because it is the fullest piece of work; NioPractice
 * closes because it ends on a measured outcome.
 *
 * Two things govern the copy.
 *
 * **The headline poses the project, it does not report it.** An earlier
 * draft opened every card with "I cut", "I rebuilt", "I took out". Four
 * cards of that is one person narrating at you, and a reader who does not
 * yet care what she did has no reason to start. Each headline is now
 * either a question the project answers or the change it made, stated as a
 * change. The blurb then says what the product actually is, which the
 * first-person version never got round to.
 *
 * **No source, no claim.** Every figure traces to a written case study or
 * the CV. Nothing is borrowed from a product's own marketing: the
 * Intelgrader site advertises "2,000+ teachers", which is the client's
 * claim about their product rather than a result of this work, so it is
 * not here.
 *
 * Fields, and which of them the stack leans on:
 *
 *  - `headline` is the card's one strong line, and the only line doing any
 *    persuading. `title` is kept under it for the work index and the
 *    case-study header, which still use the longer form.
 *  - `blurb` is **two sentences**: the problem as a person met it, then
 *    what she did about it.
 *  - `metrics` are the one or two figures worth reading at a glance. Where
 *    a project has no outcome number, they state scope instead and the
 *    label says so rather than dressing scope up as impact.
 *  - `cover` is the project's existing cover image. One per card, shown
 *    large. The small supporting thumbnails that used to sit under it made
 *    the cards busy and showed nothing at that size; `shots` still feeds
 *    the work index, which is built for them.
 *
 * Every number here already appears in a case study or the CV. Nothing in
 * this file is estimated.
 */
export const selectedWork = [
  {
    index: "01",
    slug: "intelgrader",
    logo: "/work/intelgrader/logo.webp",
    /**
     * Not "marketing site". This was a revamp of the product itself, and
     * calling it a landing page undersold it to the one reader who matters.
     */
    /** The study's own eyebrow, so the card and the page agree. */
    category: "EdTech · Website redesign",
    /** The one thing this project was really about, and why. */
    keyword: "clarity",
    detail:
      "Before: a site spread across pages with no connecting story. After: one page that holds a teacher, a student and a head of school at once.",
    meta: "Intelgrader",
    headline: "Redesigning how teachers and students experience AI grading",
    blurb:
      "Intelgrader marks handwritten, OMR and printed answer sheets with AI. The redesign turns a site you had to assemble into one page that carries a teacher, a student and a head of school from question to action, and ends in a prototype you can use.",
    /**
     * Scope, not impact, and the labels say so. Nothing here has been
     * measured yet, so both figures are things a reader can check on the
     * study page itself: the three audiences section 1 defines, and the
     * prototype every After frame in section 4 was captured from.
     * Inventing an outcome to make the card rhyme with the others is the
     * single thing that would undo the section.
     */
    /**
     * Counting the audiences and the prototype was trivia: true, but it
     * told a reader nothing they would want to click for. These two say
     * what is actually on the other side of the button — a redesign
     * argued in pairs against the live site, and a prototype they can
     * open. Both are still scope rather than outcome, because nothing
     * here has been measured.
     */
    metrics: [
      { value: "4", label: "Decisions argued side by side against the live site" },
      { value: "Live", label: "Prototype you can click through, built from the designs" },
    ],
    role: "Research, UX, UI and AI prototyping",
    year: "2026",
    title: "Redesigning how teachers and students experience AI grading",
    impact:
      "One page that carries a reader from what the product is to how it marks a paper, who it is for and how to start, with four before-and-after decisions behind it, a documented design system, and a working prototype the whole case study is captured from.",
    tags: ["EdTech", "Website redesign", "AI prototyping"],
    study: true,
    /**
     * The before/after composition from the case study's own cover. It
     * says what the project was in one frame, which a screenshot of the
     * finished page cannot: the card now shows the change, not the
     * result.
     */
    cover: "/work/intelgrader/cover.webp",
    coverAlt:
      "The Intelgrader home page before and after the redesign, labelled confusing and cluttered against clear and user-focused",
    hero: "/work/intelgrader/cover.webp",
    heroAlt:
      "The Intelgrader home page before and after the redesign",
    shots: [] as { src: string; alt: string }[],
  },
  {
    index: "02",
    slug: "clean4wheels",
    logo: "/work/clean4wheels/logo.svg",
    category: "Booking platform",
    /** The one thing this project was really about, and why. */
    keyword: "trust",
    detail:
      "Nine booking steps cut to five, and 70% of the manual coordination replaced by one view that the customer, the valet and the manager all read from.",
    meta: "Clean4Wheels",
    headline: "Designed a connected service ecosystem for customer, valet and manager",
    blurb:
      "Clean4Wheels sends a valet to your door to clean your car, across three apps that never agreed with each other. Booking is now five steps instead of nine, and the customer, the valet and the manager all watch the same job move.",
    /** Both figures are from the Clean4Wheels case study. */
    metrics: [
      { value: "28%", label: "Less booking complexity" },
      { value: "70%", label: "Less manual coordination" },
    ],
    role: "UX Designer, Clean4Wheels",
    year: "2025",
    title:
      "Transformed car care into a seamless multi-panel digital ecosystem to boost efficiency",
    impact:
      "Reduced booking complexity by 28% through a simplified, trust-driven booking experience, and cut manual operations by 70% while increasing service transparency with end-to-end verification.",
    tags: ["Automotive services", "Multi-panel platform", "Design system"],
    study: true,
    cover: "/work/clean4wheels.webp",
    coverAlt: "Clean4Wheels on a laptop, tablet and phone",
    hero: "/work/clean4wheels.webp",
    heroAlt: "Clean4Wheels across customer, valet and manager screens",
    shots: [
      { src: "/work/clean4wheels/cleaner-platform.webp", alt: "The valet and manager platform" },
      { src: "/work/clean4wheels/design-system.webp", alt: "The Clean4Wheels design system" },
    ],
  },
  {
    index: "03",
    slug: "housing",
    logo: "/work/housing-chats/housing-com-logo.png",
    category: "Property · Self-directed",
    /** The one thing this project was really about, and why. */
    keyword: "privacy",
    detail:
      "Renters were giving a phone number to a stranger just to ask about a flat. Two days to design a way to talk that nobody has to opt out of.",
    meta: "Housing.com",
    headline: "Revamping key UI flows to elevate user engagement with an in-app chat experience",
    blurb:
      "On Housing.com a renter traded their phone number for one question, then fielded calls at work for weeks. The reworked flow puts the property details before the contact and keeps the whole conversation inside the app.",
    /** A self-directed concept, so the figures are scope and say so. */
    metrics: [
      { value: "2 days", label: "Self-directed concept, start to finish" },
    ],
    role: "Self-directed concept",
    year: "",
    title:
      "Revamping key UI flows to elevate user engagement with an in-app chat experience",
    impact:
      "The redesigned flow improves discoverability, builds trust, and makes property communication feel more intuitive and human.",
    tags: ["UX design", "Mobile interface design", "Trust"],
    study: true,
    cover: "/work/housing.webp",
    coverAlt: "The redesigned Housing Chats screens on three phones",
    hero: "/work/housing.webp",
    heroAlt: "The redesigned Housing Chats screens",
    shots: [
      { src: "/work/housing-chats/old-ui.webp", alt: "The original contact flow" },
      { src: "/work/housing-chats/new-ui.webp", alt: "The redesigned flow" },
    ],
  },
  {
    index: "04",
    slug: "niopractice",
    logo: "/work/nio/logo.svg",
    category: "EdTech · Exam prep",
    /** The one thing this project was really about, and why. */
    keyword: "focus",
    detail:
      "Subject selection rebuilt so a custom test takes fewer decisions, cutting drop-offs by 35% before a student reaches the first question.",
    meta: "NioPractice",
    headline: "Designed a GATE prep experience that makes student-centric practice more engaging",
    blurb:
      "NioPractice is GATE and JEE prep built on custom practice tests, and building one used to be the hard part. Subject selection and test creation were rebuilt around fewer choices, so a student reaches question one while they still want to answer it.",
    /** Drop-offs from the NioPractice study; completion from the CV. */
    metrics: [
      { value: "35%", label: "Fewer drop-offs before the first question" },
      { value: "28%", label: "More tests completed" },
    ],
    role: "UI Design Intern, NioPractice",
    year: "2024/25",
    title:
      "Designed test prep experience to make student-centric practice more engaging",
    impact:
      "Improved subject selection for custom tests, cutting drop-offs by 35%, and shortened the test creation flow so fewer students abandoned it before the first question.",
    tags: ["EdTech", "Test preparation", "Information architecture"],
    study: true,
    cover: "/work/nio.webp",
    coverAlt: "NioPractice open on a laptop",
    hero: "/work/nio.webp",
    heroAlt: "NioPractice across its practice and test screens",
    shots: [
      { src: "/work/nio/practice-hub.webp", alt: "The Practice Hub" },
      { src: "/work/nio/test-creation.webp", alt: "Creating a custom test" },
    ],
  },
];

export const projects = [
  {
    slug: "clean4wheels",
    name: "Clean4Wheels",
    tag: "Automotive · Booking Platform",
    summary: "Simplified a 9-step booking process to 5 steps across a connected customer, washer & admin ecosystem.",
    metrics: ["40% faster task turnaround", "6 screens redesigned", "Design system shipped"],
    color: "accent",
  },
  {
    slug: "aumraa",
    name: "Aumraa",
    tag: "Faith-Tech · Mobile App",
    summary: "15+ end to end flows for a B2C faith-tech app, covering discovery, onboarding, Puja booking and reminders.",
    metrics: ["15+ flows shipped", "WCAG 2.1 aligned", "Cross-platform consistency"],
    color: "moss",
  },
  {
    slug: "niopractice",
    name: "NioPractice",
    tag: "EdTech · GATE / JEE Prep",
    summary: "Redesigned Practice Hub information architecture with guided learning and AI-assisted explanations.",
    metrics: ["28% increase in completion", "35% growth in DAU"],
    color: "sky",
  },
  {
    slug: "housing",
    name: "Housing.com",
    tag: "Marketplace · Onboarding",
    summary: "Changed UI flows to enhance onboarding and in-app chat experience for a safer, more trustworthy UX.",
    metrics: ["Improved first-time UX", "In-app chat trust layer"],
    color: "accent",
  },
];

/**
 * Shipped work that is not a full case study.
 *
 * Buzzr and Doorstep Beauty carry real numbers. KnowYourColleges does not, so
 * it states the role and dates instead: inventing a metric to make the third
 * card rhyme with the other two is the one thing that would undo the section.
 */
export const liveWork = {
  eyebrow: "Also shipped",
  title: "Shorter engagements, same standard",
  hint: "Hover or tap for detail · opens live",
  items: [
    {
      name: "Buzzr",
      tag: "AI-powered classroom quizzes",
      detail:
        "Gamified quiz experience built to lift participation in live classrooms.",
      stat: "30% higher participation · 1,000+ students",
      image: "/work/other-work/buzzr.webp",
      alt: "Buzzr custom-profile screens on desktop and mobile",
      href: "https://www.buzrr.in/",
    },
    {
      name: "Doorstep Beauty",
      tag: "Mobile services platform",
      detail:
        "At-home beauty booking, from browsing a service to a confirmed slot.",
      stat: "1,000+ downloads · 5-star Play Store rating",
      image: "/work/other-work/doorstep-beauty.webp",
      alt: "Doorstep Beauty home, services and checkout screens",
      href: "https://play.google.com/store/apps/details?id=com.doorstep_beauty.customer&hl=en_IN",
    },
    {
      name: "KnowYourColleges",
      tag: "Edtech · college discovery",
      detail:
        "Research and prototypes to make navigating college options clearer.",
      stat: "UX design intern · Jun 2024 to Jan 2025",
      image: "/work/other-work/knowyourcolleges.webp",
      alt: "KnowYourColleges admissions site on laptop and phone",
      href: "https://www.knowyourcolleges.com/",
    },
  ],
};

/**
 * Playground. Placeholder loops for now: the real captures drop in later, so
 * every tile carries its own caption and the strip is built to take an image
 * without changing shape.
 */
export const playground = {
  badge: "Playground",
  title: "Motion studies,",
  titleAccent: "on repeat.",
  sticker: "/life/sticker-repeat.png",
  blurbBefore: "Interface motion I build to work out how a thing should ",
  blurbEmphasis: "feel",
  blurbAfter:
    ", usually long before anyone writes a spec for it.",
  /**
   * The clips in the strip. Add to this list and the strip takes them.
   *
   * No captions under them. Each clip carries its own pacing, so a line of
   * text under one would be describing motion the viewer is watching
   * happen; `label` is the accessible name, not a visible caption.
   *
   * These are heavy (the first is 1280x720, 10s, 10.8MB of WebM), so the
   * strip leaves `preload="none"` and only attaches `src` once the section
   * is within 600px of the viewport. Sources stay in
   * `assets-source/playground/`.
   *
   * A `poster` has to be frame 0 of its own clip, not a chosen frame, or
   * the clip visibly jumps the moment playback starts.
   *
   * No aspect ratio is recorded, because the rail does not need one: every
   * clip is cropped to a square from its centre, so an export of any shape
   * drops in unchanged. The cost is the edges, so a clip whose subject
   * sits off-centre wants re-framing before it goes here.
   *
   * **Five is the minimum.** The rail has five positions and fills them by
   * modulo, so with fewer clips one would have to be in two places at once.
   */
  clips: [
    {
      src: "/work/playground/tabby-run.mp4",
      poster: "/work/playground/tabby-run-poster.webp",
      label: "Tabby run cycle",
    },
    {
      src: "/work/playground/flipkart-minutes.mp4",
      poster: "/work/playground/flipkart-minutes-poster.webp",
      label: "Flipkart Minutes logo animation",
    },
    {
      src: "/work/playground/little-wins-stars.mp4",
      poster: "/work/playground/little-wins-stars-poster.webp",
      label: "Little Wins star collection",
    },
    {
      src: "/work/playground/football-loader.mp4",
      poster: "/work/playground/football-loader-poster.webp",
      label: "Football loader",
    },
    {
      src: "/work/playground/ghost-creepster.mp4",
      poster: "/work/playground/ghost-creepster-poster.webp",
      label: "Ghost creepster card",
    },
    {
      src: "/work/playground/spider-web.mp4",
      poster: "/work/playground/spider-web-poster.webp",
      label: "Spider web card",
    },
    {
      src: "/work/playground/pet-animation.mp4",
      poster: "/work/playground/pet-animation-poster.webp",
      label: "Pet picker animation",
    },
    {
      src: "/work/playground/pumpkin-cat.mp4",
      poster: "/work/playground/pumpkin-cat-poster.webp",
      label: "Spooky pumpkin cat card",
    },
    {
      src: "/work/playground/hen-field.mp4",
      poster: "/work/playground/hen-field-poster.webp",
      label: "Hen in a field",
    },
    {
      src: "/work/playground/leaf-jet.mp4",
      poster: "/work/playground/leaf-jet-poster.webp",
      label: "Leaf and jet",
    },
    {
      src: "/work/playground/deadpool-cinematic.mp4",
      poster: "/work/playground/deadpool-cinematic-poster.webp",
      label: "Deadpool cinematic",
    },
  ],
};

/**
 * The visitor wall at `/playground`.
 *
 * Separate from `playground` above, which is the motion reel that closes
 * `/work`. This is the drawable page: a pad anyone can sketch on and a wall
 * of what everyone has left. Drawings appear the moment they are posted and
 * are removed from `/playground/admin`.
 */
/**
 * AI explorations on `/fun`.
 *
 * Each one is framed as the question it started from rather than as a brag,
 * which is the point of the layout: the heading's last word and the open
 * question both follow whichever card you are looking at.
 *
 * The screenshots were captured from the live sites and are the weakest part
 * of this: they are 717px wide, which is fine at thumbnail size and soft on a
 * retina display at hero size. Replace them with full-resolution exports.
 * The wording below is a first draft in Kavita's voice and is meant to be
 * rewritten by her.
 */
export const explorations = {
  eyebrow: "Explorations",
  headingBefore: "Small things I build to understand people's",
  /** The word the heading rests on when no card is being pointed at. */
  restingTag: "curiosity",
  lead: "Weekends and evenings, mostly built with AI in the loop. Each one started as a question I could not stop poking at.",
  moreCta: "All of it",
  liveCta: "Live site",
  demoCta: "Demo video",
  items: [
    {
      id: "jalal",
      tag: "memory",
      /**
       * Split rather than one string so the verb can be set in bold without
       * putting markup in the content file. `before + strong + after` is
       * also what the accessible label is assembled from.
       */
      q: {
        before: "How might we turn a year of someone's life into a place you ",
        strong: "walk through",
        after: ", instead of a gallery you scroll past?",
      },
      title: "A birthday card you can walk around in.",
      meta: "Solo · 3D, sound and scroll · 2026",
      hero: "/work/fun/jalal-hero.webp",
      heroAlt:
        "The lit campfire scene, titled Our little lion, Jalal: one year of noise, mess, naps and you sitting on my stuff",
      thumbs: [
        { src: "/work/fun/jalal-camp.webp", alt: "The campsite before the fire is lit, with a tent, a cake and strung lights" },
        { src: "/work/fun/jalal-walk.webp", alt: "The signpost to Jalal's Camp, with the character and the cat" },
      ],
      live: "https://jalal-camp.vercel.app/",
      /** No demo video yet. The CTA appears as soon as this has a URL. */
      demo: "",
    },
    {
      id: "little-wins",
      tag: "momentum",
      q: {
        before: "How might we help someone ",
        strong: "notice",
        after: " what they did get done, on the days it feels like nothing happened?",
      },
      title: "A jar for the wins too small to celebrate.",
      meta: "Solo · Product, accounts and data · 2026",
      hero: "/work/fun/wins-hero.webp",
      heroAlt:
        "The home screen: the star jar at 28 of 60, beside the day's wins waiting to be collected",
      thumbs: [
        { src: "/work/fun/wins-jar-full.webp", alt: "The jar part-filled with stars, 31 of 60 towards the next reward" },
        { src: "/work/fun/wins-rewards.webp", alt: "The rewards screen: stars saved towards a cafe pastry, a new book and a trip" },
      ],
      live: "https://little-wins-jar.vercel.app/",
      /** Opens Kavita's Instagram in a new tab. Canonical reel URL: the
          share link carried rpxt and srtk tracking tokens. */
      demo: "https://www.instagram.com/reel/DdwGw6DT_AF/",
    },
  ],
};



export const skills = {
  "UX Design": [
    "User Research", "Design Thinking", "Journey Mapping", "UX Metrics & Validation",
    "Problem Framing", "User Flows", "Information Architecture", "Wireframing",
    "Interaction Design", "Prototyping", "High-fidelity UI", "Usability Testing",
    "Design Systems", "Developer Handoff",
  ],
  "Design Tools": ["Figma", "Framer", "ProtoPie", "Webflow", "Adobe Creative Suite"],
  "AI & Motion Design": [
    "Claude", "ChatGPT", "Gemini", "Figma Make", "Google Stitch", "Relume",
    "Lovable", "Jitter", "Figma Motion", "Rive",
  ],
};

export const education = [
  { degree: "Google UX Design", school: "Coursera", period: "2023" },
  { degree: "B.Tech in CSE", school: "Ajay Kumar Garg Engineering College", period: "2022 – 2026" },
];

/**
 * Recommendations, in their own words.
 *
 * `relationship` and `when` are the line LinkedIn prints above each one:
 * who the person was to Kavita and when they wrote it. They do more work
 * than a job title alone, because "managed Kavita directly" or "was
 * Kavita's client" is what tells a reader how much the praise is worth.
 *
 * Quotes are never trimmed or tidied. Two of these run long and two are
 * short; the cards hang from a line and are free to be different
 * lengths, which is the point of hanging them.
 *
 * `photo` is optional. The two recommendations taken from LinkedIn have
 * no portrait here, and lifting their profile pictures off LinkedIn is
 * not something to do without asking, so those cards show initials.
 */
export const testimonials = [
  {
    quote:
      "Kavita consistently deliver creative, user-focused website designs with robust responsiveness across devices, showing strong technical and design expertise. Her professional traits responsiveness, adaptability, and excellent communication makes her a reliable and valued collaborator on any team.",
    name: "Harsh Kumar",
    role: "CTO, Clean4Wheels",
    relationship: "Worked with Kavita on Clean4Wheels",
    photo: "/people/harsh-kumar.png",
  },
  {
    quote:
      "I have worked on many projects with Kavita as a designer, and it has always been a great experience. She always brings fresh ideas and helps the team see why every small detail, even a single pixel, matters. I’ve learned a lot from her, how to truly connect with users, how to think from their point of view, and how to turn feedback into better designs. She also taught me the importance of iterating fast, staying calm under tight deadlines, and keeping the focus on solving real problems rather than just creating pretty designs.",
    name: "Harsh",
    role: "Product Designer, SuperKalam",
    relationship: "Designed alongside Kavita",
    photo: "/people/harsh.png",
  },
  {
    quote:
      "Working with Kavita was an absolute pleasure. She brings not just strong product design skills but also a genuine curiosity that makes her stand out. Kavita has this rare ability to ask the right questions, understand both users and business needs, and then turn that into simple, effective design solutions. Beyond her work, she’s collaborative, dependable, and someone any team would be lucky to have.",
    name: "Manav Kothari",
    role: "Founder, Nioclass",
    relationship: "Kavita's client",
    photo: "/people/manav-kothari.png",
  },
  {
    quote:
      "I had the pleasure of working with Kavita Yadav and was impressed by her strong knowledge of UI/UX design, creativity, and problem-solving abilities. She has a good understanding of design principles and the ability to translate requirements into intuitive and user-friendly designs. Her attention to detail, dedication, and willingness to learn make her a valuable addition to any team. Kavita consistently demonstrated professionalism, excellent communication skills, and a collaborative approach to work. She is receptive to feedback and always strives to deliver quality results. I highly recommend Kavita as a talented and dedicated UI/UX Designer and wish her continued success in her professional journey.",
    name: "Harsh Agrawal",
    role: "Software Engineer at Gojek",
    relationship: "Managed Kavita directly",
    when: "Dec 2026",
  },
  {
    quote:
      "I worked with Kavita on the Thrift Guide US website, where she handled the UX/UI design in Figma. She understood the requirements well, delivered clean and user-friendly designs, and was responsive to feedback. I would recommend her for UX/UI design projects.",
    name: "Anshul Chauhan",
    role: "Builds AI-powered platforms and workflow automation",
    relationship: "Kavita's client",
    when: "Oct 2026",
  },
];

/** Clean4Wheels case study copy. Kept in its own module for length. */
export { clean4Wheels } from "./clean4wheels";

/** NioPractice case study copy. Kept in its own module for length. */
export { nio } from "./nio";

/** Housing.com Chats case study copy. Kept in its own module for length. */
export { housing } from "./housing";


/** Intelgrader case study copy. Kept in its own module for length. */
export { intelgrader } from "./intelgrader";
