/**
 * Intelgrader case-study copy.
 *
 * This is a direct implementation of the case study Kavita laid out in
 * Figma (`Intelgrader my file`, node 265:3750). The structure, order,
 * wording and imagery all come from that frame; nothing here is invented
 * to fill a section.
 *
 * Every image is a real capture. The `dec*` frames are paired screenshots
 * of the live intelgrader.com against the rebuilt prototype at
 * intelgrader-demo.vercel.app, which is why each one carries the URL it
 * was taken from: the address bar is part of the evidence.
 *
 * Two deliberate departures from the Figma, both to keep the portfolio's
 * own standing rules intact:
 *
 *  - **Type is set in the site's roles, not Outfit.** `CLAUDE.md` allows
 *    three faces site-wide, and Outfit is not one of them. Sizes therefore
 *    follow the site's scale rather than the Figma's 54/40/28/22.
 *  - **The key-takeaways block is built, not placed.** It arrives in the
 *    Figma as a flat image; here it is three real rows, so the text is
 *    selectable, translatable and readable by a screen reader.
 */
export const intelgrader = {
  slug: "intelgrader",
  /**
   * The skills the study actually shows, in the same voice the other
   * three use ("UX design" leads on every one of them). Four rather than
   * two because this project carried two beyond the usual pair: the type,
   * colour and component set in section 5, and the working prototype the
   * After frames were captured from.
   */
  tags: ["UX design", "Web interface design", "Design system", "AI prototyping"],
  client: "Intelgrader",
  logo: "/work/intelgrader/logo-wordmark.webp",

  eyebrow: "Website redesign · 2026",
  title: "Redesigning how teachers and students experience AI grading.",
  deck: "Intelgrader marks handwritten, OMR and printed answer sheets with AI. The site had to convince a teacher, a student and a head of school at once, without overselling anything the product could not yet prove.",

  facts: [
    { label: "My role", value: "Product designer" },
    { label: "Scope", value: "Research, UX, UI, AI-Prototyping" },
    { label: "Industry", value: "EdTech" },
    { label: "Type", value: "Desktop & Mobile-responsive" },
  ],

  /**
   * The rebuilt site, running. Every `After` frame in section 4 is a
   * capture of this, so the button is the thing the case study is about
   * rather than a courtesy link.
   */
  live: {
    href: "https://intelgrader-demo.vercel.app/index-v6.html",
    label: "Explore the live prototype",
  },

  cover: {
    image: "/work/intelgrader/cover.webp",
    alt: "The Intelgrader home page before and after the redesign, labelled confusing and cluttered against clear and user-focused",
  },

  /* ------------------------------------------------------- 1 · context */
  context: {
    n: "1",
    eyebrow: "Context",
    title: "An AI that marks answer sheets,",
    titleAccent: "for three kinds of reader.",
    lead: "Intelgrader serves students, teachers, coaching centres and schools, and the site had grown to meet each in turn: a home page, pages for schools and coaching centres, a demo booking flow, a get-started flow. Each page was reasonable on its own. Read end to end, they did not add up to one product.",
    product: {
      label: "The product",
      items: [
        "Marks handwritten, OMR and printed answer sheets step by step.",
        "Explains every mistake and suggests what to practise next.",
        "Teachers review and release every mark before students see it.",
      ],
    },
    brief: {
      label: "The brief",
      items: [
        "Redesign intelgrader.com, starting with the landing page.",
        "Serve students, teachers, centres and schools on one page.",
        "Give Student and Teacher equal weight. Story from the client: one paper, two perspectives.",
      ],
    },
    audiences: [
      {
        name: "Teachers and tutors",
        body: "Spend evenings totalling copies. Want step-by-step marking and control over every mark.",
        quote: "“Show me the marking is right, and that I decide.”",
        image: "/work/intelgrader/aud-teacher.webp",
        alt: "Illustration of a teacher at a desk with a laptop and marked papers",
        tint: "#d5e5fa",
      },
      {
        name: "Students",
        body: "Practise alone or submit to a teacher. Want to know which step slipped, not just a score.",
        quote: "“Tell me what to fix, in plain words.”",
        image: "/work/intelgrader/aud-student.webp",
        alt: "Illustration of a student sitting with a phone and a backpack",
        tint: "#ffe39a",
      },
      {
        name: "Coaching centres and schools",
        body: "Heads and admins who buy for many teachers. Want class-level insight and reports for parents.",
        quote: "“Show me the whole class at a glance.”",
        image: "/work/intelgrader/aud-school.webp",
        alt: "Illustration of a school head standing in front of a row of pupils",
        tint: "#d3dbeb",
      },
    ],
  },

  /* ------------------------------------------- 2 · why it needed a redesign */
  why: {
    n: "2",
    eyebrow: "Why it needed a redesign",
    title: "The product had value. The website wasn't communicating it clearly enough.",
    lead: "Findings from going through the live site and nine competitors, not a generic list of UX complaints. Each one changed something specific about what got built.",

    /**
     * The annotated first screen. Notes are placed as percentages of the
     * image box so they hold position at any width, and each carries the
     * tilt and colour it has in the Figma. The numbered pin sits on the
     * note's own corner rather than floating free.
     */
    annotated: {
      image: "/work/intelgrader/annotated.webp",
      alt: "The original Intelgrader hero with three sticky notes marking problems",
      notes: [
        {
          n: "1",
          x: 41.7,
          y: 30.6,
          tilt: 9.36,
          tint: "#ff9083",
          text: "The floating nav lies across the first line of the headline, cutting it in half",
        },
        {
          n: "2",
          x: 81.6,
          y: 34.9,
          tilt: -11.71,
          tint: "#cfa8ff",
          text: "Audience set through a dropdown, so neither a teacher nor a student is addressed outright",
        },
        {
          n: "3",
          x: 44.1,
          y: 86.2,
          tilt: -11.71,
          tint: "#5ce3b1",
          text: "The product arrives as a picture of a screen, near the bottom of the first view",
        },
      ],
    },

    first: {
      n: "01",
      title: "The site had no single narrative",
      body: "Product, audience and features were explained somewhere, across several pages, with nothing carrying a reader from one to the next.",
      response: "Turn it into one connected journey instead of a set of correct but separate pages.",
    },
  },

  problems: [
    {
      n: "02",
      title: "The proof was hidden in a video",
      body: "The site did show a real handwritten answer being marked, labelled live platform demo. It sat in a small browser mock near the bottom of the first view, so the error tags were a few pixels tall.",
      response: "Bring the marked sheets up to full size and put them where the doubt starts.",
      image: "/work/intelgrader/prob-proof.webp",
      alt: "The original live platform demo, a marked paper inside a small browser mock",
    },
    {
      n: "03",
      title: "Five-step questionnaire friction",
      body: "Getting started opened on Who are you, step 1 of 5, before the site had earned the question. The four role cards also ran labels into descriptions with no space.",
      response: "Address both audiences in the open, and ask the role only where the answer changes something.",
      image: "/work/intelgrader/prob-start.webp",
      alt: "The original Who are you step, the first of five",
    },
    {
      n: "04",
      title: "Unfamiliar vocabulary for user",
      body: "The capabilities section offered concept-level diagnostics, spatial feedback, Ghost Corrections and Formula-Level Diagnostics. None are words a teacher uses about marking. It was invented by product itself causing confusion for others.",
      response: "Say it in a teacher’s words, and build the look out of paper, marks and progression.",
      image: "/work/intelgrader/prob-feat.webp",
      alt: "The original capabilities section, written in invented product vocabulary",
    },
  ],

  statement:
    "One paper, two perspectives. The same marked sheet is what to teach for a teacher and what to fix for a student, so the site shows one sheet and turns it over rather than running two separate stories.",

  /* --------------------------------------------------- 3 · how it evolved */
  evolution: {
    n: "3",
    eyebrow: "How it evolved",
    title: "From visual metaphor to product story",
    lead: "The hero went through several directions before the final concept emerged. Each exploration tested a different way to communicate what Intelgrader does, from illustrating the people involved to making the grading process tangible.",
    steps: [
      {
        label: "Illustration-led",
        title: "Who is this product for?",
        body: "Characters doing the thing: a teacher handing back a marked page. Warm, and it put people in the frame. It also put an illustration where the product should have been.",
        note: "The human story made the experience approachable, but the product remained abstract.",
        image: "/work/intelgrader/evo-illustration.webp",
        alt: "The illustration-led hero direction",
      },
      {
        label: "Paper-led",
        title: "What does this product actually do?",
        body: "Real paper, real handwriting, a pen and a phone on a desk. Where the paper motif was found, and the direction that survived. But the headline explained the mechanism instead of offering a reason to care.",
        note: "The paper made the product recognisable, but the message focused too much on the mechanism.",
        image: "/work/intelgrader/evo-paper.webp",
        alt: "The paper-led hero direction with photographic desk props",
      },
      {
        label: "Final",
        title: "How can visual communicate the wider value?",
        body: "The staircase holds all three audiences at once, moving upward, and leaves the paper motif to the sections that are actually about paper. It also stays legible behind the rotating word.",
        note: "The visual and headline finally communicated one idea: giving people more time for teaching, learning and leading. It brought the different audiences into one composition, created a sense of progress.",
        image: "/work/intelgrader/evo-final.webp",
        alt: "The final hero direction with the learning staircase",
      },
    ],
  },

  /* --------------------------------------------------- 4 · key decisions */
  decisions: {
    n: "4",
    eyebrow: "Key decisions",
    title: "What changed, and why it changed",
    lead: "Each pair below is the same part of the site, before and after, captured from the address shown above it.",
    items: [
      {
        n: "01",
        title: "Making the grading types visible before asking people to try it",
        rows: [
          [
            { tone: "before", label: "Before", url: "intelgrader.com", image: "/work/intelgrader/dec1-before.webp", alt: "The original demo section" },
            { tone: "after", label: "After", url: "intelgrader-demo.vercel.app/#views", image: "/work/intelgrader/dec1-after.webp", alt: "The redesigned one paper, two views section" },
          ],
        ],
        changed:
          "From one small screenshot to the core idea of the brief, “one paper, two perspectives”, shown at full width. The redesign brings OMR, handwritten answers and printed MCQ examples into the story, giving visitors a more concrete understanding of the grading experience.",
      },
      {
        n: "02",
        title: "Bringing the entire experience together",
        rows: [
          [
            { tone: "before", label: "Before", url: "intelgrader.com", image: "/work/intelgrader/dec2-before.webp", alt: "The original page, section by section" },
            { tone: "after", label: "After", url: "intelgrader-demo.vercel.app/#views", image: "/work/intelgrader/dec2-after.webp", alt: "The redesigned page as one connected journey" },
          ],
        ],
        changedLead: "One paper. Four perspectives.",
        changed:
          "The individual decisions shaped a broader experience. The final website connects the teacher and student journeys, product demonstrations, process explanation and supporting information into one consistent story.",
      },
      {
        n: "03",
        title: "The supporting experience",
        rows: [
          [
            { tone: "before", label: "Before", url: "intelgrader.com", image: "/work/intelgrader/dec3-before.webp", alt: "The original supporting sections" },
            { tone: "after", label: "After", url: "intelgrader-demo.vercel.app/#views", image: "/work/intelgrader/dec3-after.webp", alt: "The redesigned supporting sections" },
          ],
          [
            { tone: "new", label: "New feature", url: "intelgrader-demo.vercel.app/#views", image: "/work/intelgrader/dec3-new1.webp", alt: "A section that did not exist on the original site" },
            { tone: "new", label: "New feature", url: "intelgrader-demo.vercel.app/#views", image: "/work/intelgrader/dec3-new2.webp", alt: "A second section that did not exist on the original site" },
          ],
        ],
        changed:
          "Each section now has its own form, so the page has rhythm instead of one repeated card pattern. Faces and voices replace two quotes, and the conflicting time-saved numbers are gone.",
      },
      {
        n: "04",
        title: "Turning time saved into something teachers can actually picture",
        art: {
          image: "/work/intelgrader/dec4-art.webp",
          alt: "Artwork for the time-saved calculator",
        },
        rows: [
          [
            { tone: "step", label: "Step 1", url: "intelgrader-demo.vercel.app/#timesaved", image: "/work/intelgrader/dec4-step1.webp", alt: "The time-saved calculator, first step" },
            { tone: "step", label: "Step 2", url: "intelgrader-demo.vercel.app/#timesaved", image: "/work/intelgrader/dec4-step2.webp", alt: "The time-saved calculator, second step" },
          ],
          [
            { tone: "step", label: "Step 3", url: "intelgrader-demo.vercel.app/#timesaved", image: "/work/intelgrader/dec4-step3.webp", alt: "The time-saved calculator, third step" },
            { tone: "step", label: "Step 4", url: "intelgrader-demo.vercel.app/#timesaved", image: "/work/intelgrader/dec4-step4.webp", alt: "The time-saved calculator, result" },
          ],
        ],
        changed:
          "I designed the time-saved calculator to make that difference tangible. By entering their role, workload and checking habits, visitors can estimate how much time they currently spend checking papers, how much Intelgrader could save, and what they could do with that time instead.",
      },
    ],
  },

  showcase: {
    image: "/work/intelgrader/showcase.webp",
    alt: "The redesigned Intelgrader site on a laptop and a phone, with the time-saved calculator, paper types and audience features called out",
  },

  /* ----------------------------------------- 5 · responsive and system */
  system: {
    n: "5",
    eyebrow: "Responsive and system",
    title: "Made consistent by design system",
    lead: "Most students arrive on a phone, so the mobile page is a reading rather than a squeeze.",
    specimens: [
      {
        title: "Button",
        use: "Primary for the one main action per view. Secondary for Book a demo. On dark inside navy cards.",
        kind: "buttons" as const,
      },
      {
        title: "Section heading and tags",
        use: "Every section opens with a blue tag and a display title; one or two words in brand blue.",
        kind: "heading" as const,
      },
      {
        title: "Sticky notes",
        use: "Around the marked papers, one short title and one line each. Tilt -4 to 4 degrees.",
        kind: "stickies" as const,
      },
      {
        title: "Step chips and pricing flag",
        use: "Chips label each How it works step by role colour. The glossy flag marks the one recommended plan.",
        kind: "chips" as const,
      },
    ],
    stickies: [
      { title: "See the exact mistake", body: "Every wrong step is marked, with the reason." },
      { title: "You decide the marks", body: "Accept, edit or flag before students see them." },
      { title: "Know what to reteach", body: "Spot mistakes the whole class keeps making." },
    ],
    chips: [
      { label: "Step 1 · Teacher setup", tint: "#e3eefc", ink: "#2457a6" },
      { label: "Step 2 · Student submission", tint: "#fff3c4", ink: "#7a4700" },
      { label: "Step 4 · School & centre insight", tint: "#cdeed6", ink: "#2e7d5b" },
      { label: "Then · Parents", tint: "#f1f6fc", ink: "#536176" },
    ],
    art: {
      title: "Illustration and photos",
      items: [
        { label: "Teacher", image: "/work/intelgrader/aud-teacher.webp", alt: "Teacher illustration" },
        { label: "Student", image: "/work/intelgrader/aud-student.webp", alt: "Student illustration" },
        { label: "School head", image: "/work/intelgrader/aud-school.webp", alt: "School head illustration" },
        { label: "Time-saved art", image: "/work/intelgrader/art-timesaved.webp", alt: "Time-saved calculator artwork" },
      ],
    },
  },

  /* ------------------------------------------------- 6 · key learnings */
  learnings: {
    n: "6",
    eyebrow: "Key learnings",
    title: "What this project taught me",
    lead: "The hardest part was not the layout. It was deciding what the page was allowed to say when the thing it describes is a AI marking a student’s work.",
    items: [
      {
        n: "01",
        title: "Clarity comes before visual complexity",
        body: "A product can have valuable features, but if people cannot quickly understand what it does or who it is for, those features lose their impact. I learned to make the product’s value clear before adding visual layers.",
      },
      {
        n: "02",
        title: "Different users need different entry points",
        body: "Teachers, students and schools interact with the same product for different reasons. Designing for multiple audiences meant creating relevant pathways without fragmenting the overall experience.",
      },
      {
        n: "03",
        title: "Show the product, don’t just describe it",
        body: "Abstract promises are not enough to build confidence. Showing actual paper formats, the grading journey and interactive tools helped make IntelGrader’s value easier to understand.",
      },
    ],
  },
};
