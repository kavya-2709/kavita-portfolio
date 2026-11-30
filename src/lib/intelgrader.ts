/**
 * Intelgrader case-study copy.
 *
 * Same arrangement as [[clean4wheels]] and [[nio]]: re-exported from
 * `content.ts`, kept separate for length.
 *
 * Sources, because this one is written from the project's own papers
 * rather than from a finished Figma case study:
 *
 *  - `docs/prd.md`, `docs/ux-principles.md` and `docs/user-flows.md` in
 *    the Intelgrader project folder, for the audiences, the section order,
 *    the rules every decision was checked against, and the open items.
 *  - `Intelgrader_Landing_Page_Research_Brief.pdf` (1 Oct 2026), for the
 *    current-site audit, the competitive scan and the positioning.
 *  - `v6.mp4`, a walkthrough of the built page, which every screenshot in
 *    `public/work/intelgrader/` is a frame of.
 *
 * **There are no outcome numbers here, and that is deliberate.** The page
 * is built and in client review, so nothing has been measured yet. The
 * PRD's own list of unconfirmed claims, the 4.9 rating and the "2,000+"
 * figure among them, are the client's marketing copy awaiting sign-off,
 * not results of this work, so they are not presented as either. The two
 * figures below are things that can be checked by opening the page.
 *
 * `duration` is derived: the research brief is dated 1 Oct 2026 and the V6
 * review file 27 Oct 2026. Correct it if the real span was different.
 */
export const intelgrader = {
  slug: "intelgrader",
  tags: ["Product design", "UX research", "Design system"],
  client: "Intelgrader",
  logo: "/work/intelgrader/logo.webp",
  title:
    "Rebuilt Intelgrader's landing page around a single marked answer sheet",
  deck: "An AI marking tool whose whole value is invisible until you see a paper with marks on it. One page had to convince a teacher, a student and a head of school at once, without overselling anything the product could not yet prove.",
  facts: [
    { label: "My role", value: "Product designer" },
    { label: "Duration", value: "4 weeks" },
    { label: "Industry", value: "EdTech" },
  ],

  /**
   * Both figures are verifiable by opening the page, which is the bar for
   * putting a number on a project with no measured outcome yet.
   */
  metrics: [
    {
      value: "AA",
      label: "Contrast across the page",
      note: "The old call to action was white on #428FE9, which measures 3.31:1 and fails",
    },
    {
      value: "0",
      label: "Third-party requests",
      note: "Fonts, icons and media are self-hosted, so nothing blocks the first screen",
    },
  ],

  glance: [
    {
      label: "Context",
      value:
        "Intelgrader marks handwritten, OMR and printed answer sheets with AI, explains each mistake and tracks progress. It sells to schools and coaching centres and to individual teachers and students at the same time.",
    },
    {
      label: "Problem",
      value:
        "The old page left three questions unanswered: what it does with a real, messy sheet, whether it is for you, and how to try it. Its primary button also failed AA contrast.",
    },
    {
      label: "What I did",
      value:
        "Researched the product, the current site and nine competitors, then designed and built a nine-section page around one storyline: one paper, two perspectives.",
    },
    {
      label: "Result",
      value:
        "Built and in client review, with eight unconfirmed claims flagged in code rather than quietly filled in.",
    },
  ],

  challenge: {
    n: "1",
    eyebrow: "Challenge",
    title: "Three questions the page left you to work out",
    lead: "Indian teachers spend their evenings checking stacks of answer sheets, a typical case being 40 papers a night, with the totalling and rubrics done by hand. Students get back a number but not the reason they lost marks. The old page talked about understanding student work without ever showing a sheet, so each visitor had to do the translating.",
    problems: [
      {
        n: "01",
        body: "What does it actually do with a real, messy answer sheet? The mechanism was described, never shown.",
      },
      {
        n: "02",
        body: "Is it for me? Teacher, student and institution value all existed in the copy, with no way to tell which one you were reading.",
      },
      {
        n: "03",
        body: "How do I try it? One route, and a primary button at 3.31:1 contrast that fails WCAG AA.",
      },
    ],
  },

  research: {
    n: "2",
    eyebrow: "Research",
    title: "One page, three people",
    lead: "The product is B2B and B2C at once, and a person does not need an institution's permission to join. That makes the usual answer, a page aimed at the buyer with a student link in the footer, the wrong one. I wrote each audience down as a person with a different question, and gave the teacher and the student equal weight on the page.",
    audiences: [
      {
        name: "The teacher",
        summary: "35 to 45, tier 1 and 2 cities, school or coaching centre, not tech-first",
        traits: [
          "Needs to see real handwriting checked step by step, not a product tour.",
          "Will not hand over marking unless it is clear who releases the marks.",
          "Reads the page after a long day, so every sentence has to be plain.",
        ],
      },
      {
        name: "The student",
        summary: "Classes 8 to 12, phone first, often studying with no teacher at all",
        traits: [
          "Wants the reason a step lost marks, not the mark.",
          "Has to see that the product works without a class or a code.",
          "Arrives on a phone, so the page is read in one narrow column.",
        ],
      },
      {
        name: "The head of school",
        summary: "Runs a school or a coaching centre and buys for everyone else",
        traits: [
          "Looks for the picture across batches, not a single paper.",
          "Wants to know what to reteach and what to tell a parent.",
          "Needs a softer route than sign-up, so this one books a demo.",
        ],
      },
    ],
    /**
     * From the competitive scan in the research brief. These are read as
     * communication patterns rather than as a ranking: the question was
     * which moves help a reader understand and trust the thing, not who is
     * best.
     */
    patterns: {
      title: "What nine competitors taught me",
      caption:
        "Saraswati AI, GradeSense, E-Valuate AI, DeepGrading and ClassPulse for evaluation; HOMI and SuperKalam for how a student-facing product earns its own reason to join; TCS iON and MeritTrac for institutional trust.",
      items: [
        {
          label: "Show the sheet",
          body: "The products that land fastest show a marked paper early. A feature list cannot do the same job, because the doubt is about the marking itself.",
        },
        {
          label: "Number the mechanism",
          body: "A short, numbered How it works beats an explanation. People want the shape of the process before they want its qualities.",
        },
        {
          label: "Give the student their own door",
          body: "Where the student is only a secondary teacher route, the student never arrives. Both audiences needed a first-class entry.",
        },
      ],
    },
  },

  statement:
    "One paper, two perspectives. The same marked sheet is what to teach for a teacher and what to fix for a student, so the page shows one sheet and turns it over rather than running two separate stories.",

  screens: {
    n: "3",
    eyebrow: "The page",
    title: "Nine sections, one answer sheet",
    lead: "Every section had to earn its place against one rule: show the paper, not the promise. A marked sheet reading 2 squared is 4, not 22 says more than any accuracy figure, and accuracy figures were off the table anyway.",
    items: [
      {
        label: "Hero",
        title: "The headline changes with who is reading",
        body: "Less time checking, more time teaching, learning or leading. The last word rotates and the line above it rotates with it, so a teacher, a student and a head of school each see themselves inside the first screen. The background is a faint grid that reveals student handwriting under the cursor, in English and Hindi, which hints at the one thing people doubt: that it reads real handwriting.",
        image: "/work/intelgrader/hero.webp",
        alt: "The hero with a rotating headline, social proof and one primary button",
      },
      {
        label: "One paper, two views",
        title: "The teacher's half of the sheet",
        body: "Three real sheets, an OMR sheet, a handwritten maths answer and a printed MCQ, scanned and marked in front of you. Four notes say what a teacher gets: the exact mistake, control of the marks, what to reteach, and progress over time. Every mark on these papers is factually correct, which took longer than drawing them.",
        image: "/work/intelgrader/two-views-teacher.webp",
        alt: "Teacher view with marked answer sheets and four sticky notes",
      },
      {
        label: "One paper, two views",
        title: "The same sheet, from the student's side",
        body: "The toggle turns the paper over rather than loading a different section. Same marks, different reading: where the answer slipped, the corrected working, why it matters, and what to practise next. On a phone the pinned scroll becomes a static fan of papers with a working toggle, because a sideways swipe row is not a reading.",
        image: "/work/intelgrader/two-views-student.webp",
        alt: "Student view of the same sheets with four student-facing notes",
      },
      {
        label: "How it works",
        title: "Four steps, each one somebody's real job",
        body: "The teacher sets a test from their own syllabus, the student snaps a page, the teacher marks a stack and approves, and the school sees across classes. Each step carries its role's colour, so you can find your own step without reading all four. Desktop pins and scrolls sideways with a numbered tracker; phones stack it.",
        image: "/work/intelgrader/how-it-works.webp",
        alt: "How it works, with a step card and a role illustration",
      },
      {
        label: "Features",
        title: "Only the things nothing else on the page says",
        body: "Two rows on the page's one deliberately dark band: it reads every kind of sheet in under 30 seconds, and it explains the mistake rather than just marking it, including the pattern across a class. Nine of thirty slipped on squaring, with a button to send them five questions. Each visual is a live miniature of the real interface, not a screenshot.",
        image: "/work/intelgrader/features.webp",
        alt: "The dark features band with a 28 second counter and a class-wide pattern",
      },
      {
        label: "Pricing and proof",
        title: "Free first, and every plan says who releases the marks",
        body: "Fifty credits on every account with no card. Three plans, with the institution's route being a demo rather than a checkout. Every plan repeats the same three lines, the first of which is that teachers release every mark, because that is the sentence the whole product rests on. Below it, five real reels from the product's own Instagram, transcribed.",
        image: "/work/intelgrader/pricing.webp",
        alt: "Pricing with 50 free credits and a monthly to annual switch",
      },
    ],
  },

  learnings: {
    n: "4",
    eyebrow: "Key learnings",
    title: "What this project taught me",
    quote:
      "The hardest part was not the layout. It was deciding what the page was allowed to say",
    quoteAccent:
      "when the thing it describes is a machine marking a child's work.",
    items: [
      {
        n: "01",
        title: "Show the artefact, not the adjective",
        body: "People believe a marked sheet and argue with a claim. Getting the maths on the sample papers right mattered more than any amount of polish, because one wrong mark on a page about marking undoes the whole argument.",
      },
      {
        n: "02",
        title: "Two audiences, one object",
        body: "The page could have run a teacher story and a student story side by side and been half as convincing. Turning a single sheet over was the cheaper idea and the stronger one.",
      },
      {
        n: "03",
        title: "Flag what you cannot verify",
        body: "A rating, a user count, partner logos and several plan features were all unconfirmed. Leaving them in as placeholders with a visible list beat inventing numbers that would have to be defended later.",
      },
    ],
  },
};
