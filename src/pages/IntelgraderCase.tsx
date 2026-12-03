import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { intelgrader as g } from "../lib/content";
import { Container, EASE } from "../components/ui";
import { LiquidButton } from "../components/LiquidButton";
import { ArrowRightIcon } from "../components/icons";
import { TYPE } from "../lib/type";
import { themeVars } from "../lib/surfaces";
import { ProgressRail } from "../components/ProgressRail";
import {
  Eyebrow,
  Head,
  Learnings,
  NextCaseStudy,
  Rise,
  SECTION,
} from "../components/caseStudy";
import Contact from "../sections/Contact";

/**
 * Intelgrader case study, built from the Figma frame `265:3750`.
 *
 * The pieces below are local to this page because no other study uses
 * them, and each one exists in the design:
 *
 *  - `BrowserFrame` is the comparison device. Every After shot is a
 *    capture of the running prototype, so the address bar carries a real
 *    URL rather than a decorative placeholder.
 *  - `StickyNote` is the annotation on the original hero, tilted and
 *    coloured as drawn, with its numbered pin on the corner.
 *  - `Folder` is the evolution treatment: a tab and a lip behind a
 *    screenshot, so each direction reads as something pulled from a file.
 *
 * **Shadows.** The site rule is no elevation anywhere, with one sanctioned
 * exception for things meant to read as physical paper. The browser
 * frames, the folders and the sticky notes are all that exception: they
 * are objects on a desk, and they are the only shadows on the page.
 */

const BRAND = "var(--brand)";

/* --------------------------------------------------------- browser frame */

type Slot = {
  tone: string;
  label: string;
  url?: string;
  image: string;
  alt: string;
};

function Pill({ tone, children }: { tone: string; children: string }) {
  const filled = tone !== "before";
  return (
    <span
      className={`font-geist text-caption inline-flex items-center rounded-full px-3.5 py-[7px] tracking-[0.11em] uppercase ${
        filled ? "text-paper-white" : "bg-[#e2e8f0] text-graphite"
      }`}
      style={filled ? { background: BRAND } : undefined}
    >
      {children}
    </span>
  );
}

function BrowserFrame({ slot }: { slot: Slot }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-5">
      {/* Just the pill. The address used to be repeated here as well as in
          the window bar below, which said the same thing twice and made
          the label row the busiest part of a block whose point is the
          screenshot. */}
      <div className="flex items-center">
        <Pill tone={slot.tone}>{slot.label}</Pill>
      </div>

      <div className="rounded-cards-sm overflow-hidden border border-[#e2e8f0] bg-white shadow-[0_12px_32px_-8px_rgba(15,23,41,0.08)]">
        {/* Window bar. The address is the evidence, so it is real text
            rather than a grey placeholder bar. */}
        <div className="flex items-center gap-2 bg-[#f7f9fc] px-4 py-3">
          <span aria-hidden className="size-2.5 rounded-full bg-[#e2e8f0]" />
          <span aria-hidden className="size-2.5 rounded-full bg-[#e2e8f0]" />
          <span aria-hidden className="size-2.5 rounded-full bg-[#e2e8f0]" />
          <span className="font-geist text-caption text-fog min-w-0 flex-1 truncate rounded-full bg-white px-3 py-[5px] tracking-[0.08em]">
            {slot.url}
          </span>
        </div>
        <img
          src={slot.image}
          alt={slot.alt}
          loading="lazy"
          className="block w-full"
        />
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- sticky note */

function StickyNote({
  note,
}: {
  note: (typeof g.why.annotated.notes)[number];
}) {
  return (
    <div
      className="absolute w-[13.4%] -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${note.x}%`, top: `${note.y}%` }}
    >
      {/*
        The note is a container, and its text is sized in `cqw`, so the
        type stays in proportion to the square at every width. A viewport
        unit does not: the note is a percentage of a column, so `vw` text
        outgrows it as the column narrows and overflows the paper.
      */}
      <div
        className="relative aspect-square shadow-[0_2px_2px_rgba(0,0,0,0.25)] [container-type:inline-size]"
        style={{ background: note.tint, rotate: `${note.tilt}deg` }}
      >
        <p className="font-geist text-ink/85 absolute inset-0 flex items-center justify-center p-[9%] text-center text-[9cqw] leading-[1.3]">
          {note.text}
        </p>
        <span
          aria-hidden
          className="font-geist text-paper-white absolute -top-2 -right-2 flex size-[22px] items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold"
          style={{ background: "#b64040" }}
        >
          {note.n}
        </span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- folder */

/**
 * A screenshot sitting in a folder: a tab above it on the left, a lip
 * below it, both behind the sheet.
 *
 * All the numbers are the Figma's, as fractions of the 700x420 folder so
 * they hold at any width. The tab is 208 wide at x=41 and starts at
 * y=-18, which is 18px of it showing above the sheet. The lip is 626 wide,
 * centred, and runs from y=373 to y=440, so 20px of it shows below. The
 * padding on the wrapper is what makes that overhang possible.
 *
 * The first version padded only the top, so the lip sat inside the
 * wrapper and was covered by the screenshot: the folder had a tab and no
 * base. Both offsets have to be reserved, or the shape is not a folder.
 *
 * The shadow is a `drop-shadow` filter rather than a `box-shadow`, so it
 * follows the silhouette of the tab, sheet and lip together instead of
 * drawing a rectangle behind each one.
 */
function Folder({ image, alt }: { image: string; alt: string }) {
  return (
    <div
      className="relative shrink-0 basis-[58.33%] pt-[18px] pb-[20px]"
      style={{
        filter:
          "drop-shadow(0 18px 28px rgba(15,23,41,0.13)) drop-shadow(0 1px 2px rgba(15,23,41,0.05))",
      }}
    >
      <span
        aria-hidden
        className="absolute top-0 left-[5.9%] h-[67px] w-[29.7%] rounded-t-[16px]"
        style={{ background: "var(--figure-bar)" }}
      />
      <span
        aria-hidden
        className="absolute bottom-0 left-1/2 h-[67px] w-[89.4%] -translate-x-1/2 rounded-b-[15px]"
        style={{ background: "var(--figure-bar)" }}
      />
      <div
        className="relative aspect-[700/420] overflow-hidden rounded-[24px]"
        style={{ background: "var(--highlight)" }}
      >
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="block size-full object-cover object-top"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- specimens */

function Specimen({
  spec,
}: {
  spec: (typeof g.system.specimens)[number];
}) {
  return (
    <div className="rounded-cards border border-[#e2e8f0] bg-white p-7">
      <h3 className={TYPE.h3}>{spec.title}</h3>

      <div className="rounded-cards-sm mt-5 flex min-h-[140px] flex-wrap items-center gap-3 bg-[#f7f9fc] p-6">
        {spec.kind === "buttons" ? (
          <>
            <span
              className="font-geist text-paper-white text-body-sm rounded-full px-5 py-2.5 font-medium"
              style={{ background: BRAND }}
            >
              Check your first paper free →
            </span>
            <span className="font-geist text-body-sm rounded-full border border-[#e2e8f0] bg-white px-5 py-2.5 font-medium text-ink">
              Book a demo
            </span>
            <span
              className="font-geist text-body-sm rounded-full px-5 py-2.5 font-medium text-paper-white"
              style={{ background: "#0f1629" }}
            >
              Get Teacher
            </span>
            <span className="font-geist text-body-sm flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-white py-1.5 pr-1.5 pl-4 text-fog">
              Enter your email
              <span
                className="text-paper-white rounded-full px-3 py-1.5 text-[13px] font-medium"
                style={{ background: BRAND }}
              >
                Start free
              </span>
            </span>
          </>
        ) : null}

        {spec.kind === "heading" ? (
          <div>
            <span
              className="font-geist text-caption rounded-full px-3 py-1.5 tracking-[0.11em] uppercase"
              style={{ background: "#e3eefc", color: "#2457a6" }}
            >
              How it works
            </span>
            <p className={`${TYPE.h2} mt-4`}>
              Teachers see{" "}
              <span style={{ color: BRAND }}>what to teach.</span>
            </p>
            <div className="mt-4 flex gap-2">
              {["How it works", "Student", "Parents"].map((t) => (
                <span
                  key={t}
                  className="font-geist text-caption rounded-full px-3 py-1.5"
                  style={{ background: "#e3eefc", color: "#2457a6" }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {spec.kind === "stickies" ? (
          <div className="flex flex-wrap gap-4">
            {g.system.stickies.map((s, i) => (
              <div
                key={s.title}
                className="w-[160px] p-3 shadow-[0_2px_2px_rgba(0,0,0,0.15)]"
                style={{
                  background: "#fff3c4",
                  rotate: `${[-4, 2, 4][i]}deg`,
                }}
              >
                <p className="font-geist text-[13px] font-semibold text-ink">
                  {s.title}
                </p>
                <p className="font-geist mt-1 text-[11px] leading-[1.4] text-ink/70">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        {spec.kind === "chips" ? (
          <div className="flex flex-col items-start gap-2.5">
            <div className="flex flex-wrap gap-2">
              {g.system.chips.map((c) => (
                <span
                  key={c.label}
                  className="font-geist rounded-full px-3 py-1.5 text-[12px] font-medium"
                  style={{ background: c.tint, color: c.ink }}
                >
                  {c.label}
                </span>
              ))}
            </div>
            <span
              className="font-geist text-paper-white rounded-full px-4 py-2 text-[13px] font-semibold"
              style={{
                background: "linear-gradient(180deg,#5b9bef 0%,#2f72d0 100%)",
              }}
            >
              ★ Most popular
            </span>
          </div>
        ) : null}
      </div>

      <p className="font-geist text-caption text-fog mt-5 tracking-[0.11em] uppercase">
        Use
      </p>
      <p className="font-geist text-body-sm text-graphite mt-1.5 leading-[1.5]">
        {spec.use}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ page */

export default function IntelgraderCase() {
  const rail = [g.context, g.why, g.evolution, g.decisions, g.system, g.learnings].map(
    (s) => ({ id: `section-${s.n}`, n: s.n, label: s.eyebrow }),
  );

  return (
    <>
      <ProgressRail items={rail} />
      <main className="pt-28 md:pt-32" style={themeVars("intelgrader")}>
        {/* ---------------------------------------------------- 00 · cover */}
        <Container>
          <Link
            to="/#work"
            className="font-geist text-body-sm text-graphite hover:text-ink transition-colors"
          >
            ← Selected works
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mt-10"
          >
            {/* Skill pills, as on every other study: same shape, same
                position above the client mark. */}
            <div className="flex flex-wrap items-center gap-2">
              {g.tags.map((t) => (
                <span
                  key={t}
                  className="font-geist text-body-sm rounded-full border border-[color:var(--badge-line)] bg-[color:var(--badge-bg)] px-4 py-1.5 text-[color:var(--badge-ink)]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
              <img
                src={g.logo}
                alt={`${g.client} logo`}
                width={519}
                height={150}
                className="h-[42px] w-auto object-contain object-left"
              />
              <span className="font-geist text-caption text-fog tracking-[0.11em] uppercase">
                {g.eyebrow}
              </span>
            </div>

            <h1 className={`${TYPE.h1} mt-10 max-w-5xl`}>{g.title}</h1>
            <p className="font-geist text-body-lg text-graphite mt-6 max-w-4xl">
              {g.deck}
            </p>

            <dl className="mt-12 flex flex-wrap gap-x-16 gap-y-6">
              {g.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-geist text-caption text-fog tracking-[0.11em] uppercase">
                    {f.label}
                  </dt>
                  <dd className="font-geist text-subheading text-ink mt-1.5">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* The prototype every After frame below was captured from, so
                a reader can check the claims against the running thing. */}
            <div className="mt-10">
              <LiquidButton href={g.live.href} tone="solid">
                {g.live.label}
                <ArrowRightIcon />
              </LiquidButton>
            </div>
          </motion.div>

          <Rise className="mt-14">
            <img
              src={g.cover.image}
              alt={g.cover.alt}
              className="rounded-cards block w-full"
            />
          </Rise>
        </Container>

        {/* -------------------------------------------------- 1 · context */}
        <section className={`${SECTION} mt-10 bg-[color:var(--section-warm)]`}>
          <Container>
            <Rise>
              <div className="max-w-4xl">
                <Eyebrow n={g.context.n}>{g.context.eyebrow}</Eyebrow>
                <h2 className={`${TYPE.h2} mt-5`}>
                  {g.context.title}{" "}
                  <span style={{ color: BRAND }}>{g.context.titleAccent}</span>
                </h2>
                <p className={`${TYPE.lead} mt-5`}>{g.context.lead}</p>
              </div>
            </Rise>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {[g.context.product, g.context.brief].map((c) => (
                <Rise key={c.label}>
                  <div className="rounded-cards h-full border border-[#e2e8f0] bg-white p-8">
                    <p
                      className="font-geist text-caption tracking-[0.11em] uppercase"
                      style={{ color: BRAND }}
                    >
                      {c.label}
                    </p>
                    <ul className="mt-4 space-y-3.5">
                      {c.items.map((t) => (
                        <li key={t} className="flex gap-3.5">
                          <span
                            aria-hidden
                            className="mt-[9px] size-2 shrink-0 rounded-full"
                            style={{ background: BRAND }}
                          />
                          <span className="font-geist text-body text-charcoal">
                            {t}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Rise>
              ))}
            </div>

            <div className="mt-6 space-y-5">
              {g.context.audiences.map((a, i) => (
                <Rise key={a.name} delay={i * 0.05}>
                  <div className="rounded-cards relative flex flex-col gap-7 overflow-hidden border border-[#e2e8f0] bg-white py-8 pr-10 pl-6 md:flex-row md:items-center md:pl-[220px]">
                    {/* The illustration sits in a tinted disc that bleeds
                        off the left edge, as drawn. */}
                    <div className="pointer-events-none md:absolute md:top-1/2 md:left-[-14px] md:h-[159px] md:w-[200px] md:-translate-y-1/2">
                      <span
                        aria-hidden
                        className="absolute inset-0 top-1/2 left-0 hidden size-[202px] -translate-y-1/2 rounded-full md:block"
                        style={{ background: a.tint }}
                      />
                      <img
                        src={a.image}
                        alt={a.alt}
                        loading="lazy"
                        className="relative block h-[120px] w-auto object-contain object-left md:h-[144px]"
                      />
                    </div>

                    <div className="md:w-[420px] md:shrink-0">
                      <h3 className={TYPE.h3}>{a.name}</h3>
                      <p className="font-geist text-body-sm text-graphite mt-2 leading-[1.5]">
                        {a.body}
                      </p>
                    </div>

                    <p
                      className="font-serif-display text-[22px] leading-[1.25] md:w-[380px]"
                      style={{ color: BRAND }}
                    >
                      {a.quote}
                    </p>
                  </div>
                </Rise>
              ))}
            </div>
          </Container>
        </section>

        {/* ---------------------------------- 2 · why it needed a redesign */}
        <section className={SECTION}>
          <Container>
            <Rise>
              <Head
                n={g.why.n}
                eyebrow={g.why.eyebrow}
                title={g.why.title}
                lead={g.why.lead}
              />
            </Rise>

            <Rise className="mt-14">
              <div className="grid items-center gap-14 lg:grid-cols-2">
                <div className="relative overflow-hidden rounded-[6px] border border-[#e2e8f0]">
                  <img
                    src={g.why.annotated.image}
                    alt={g.why.annotated.alt}
                    loading="lazy"
                    className="block w-full"
                  />
                  {g.why.annotated.notes.map((note) => (
                    <StickyNote key={note.n} note={note} />
                  ))}
                </div>

                <div>
                  <p className="font-serif-display text-fog text-heading-sm leading-none">
                    {g.why.first.n}
                  </p>
                  <h3 className={`${TYPE.h2} mt-4`}>{g.why.first.title}</h3>
                  <p className="font-geist text-body text-graphite mt-4">
                    {g.why.first.body}
                  </p>
                  <p className="font-geist text-body text-ink mt-4 border-l-2 border-[#ffcc00] pl-4">
                    {g.why.first.response}
                  </p>
                </div>
              </div>
            </Rise>

            <div className="mt-20 space-y-20">
              {g.problems.map((p, i) => (
                <Rise key={p.n}>
                  <div
                    // 02 and 04 read copy-left; 03 flips, as drawn.
                    className={`grid items-center gap-16 lg:grid-cols-2 ${
                      i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div>
                      <p className="font-serif-display text-fog text-heading-sm leading-none">
                        {p.n}
                      </p>
                      <h3 className={`${TYPE.h2} mt-4`}>{p.title}</h3>
                      <p className="font-geist text-body text-graphite mt-4">
                        {p.body}
                      </p>
                      <p className="font-geist text-body text-ink mt-4 border-l-2 border-[#ffcc00] pl-4">
                        {p.response}
                      </p>
                    </div>
                    <img
                      src={p.image}
                      alt={p.alt}
                      loading="lazy"
                      className="rounded-cards-sm block w-full border border-[#e2e8f0]"
                    />
                  </div>
                </Rise>
              ))}
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------ statement band */}
        <section className="bg-[color:var(--band)] py-20 md:py-28">
          <Container>
            <Rise>
              <p className="font-serif-display text-paper-white mx-auto max-w-4xl text-center text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.35]">
                {g.statement}
              </p>
            </Rise>
          </Container>
        </section>

        {/* ---------------------------------------------- 3 · how it evolved */}
        <section className={SECTION}>
          <Container>
            <Rise>
              <Head
                n={g.evolution.n}
                eyebrow={g.evolution.eyebrow}
                title={g.evolution.title}
                lead={g.evolution.lead}
              />
            </Rise>

            <div className="mt-16 space-y-20 md:space-y-24">
              {g.evolution.steps.map((s, i) => (
                <Rise key={s.label}>
                  <div
                    className={`flex flex-col items-center gap-14 lg:flex-row ${
                      i === 1 ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    <Folder image={s.image} alt={s.alt} />
                    <div className="min-w-0 flex-1">
                      <p
                        className="font-geist text-caption tracking-[0.11em] uppercase"
                        style={{ color: BRAND }}
                      >
                        {s.label}
                      </p>
                      <h3 className={`${TYPE.h3} mt-3.5`}>{s.title}</h3>
                      <p className="font-geist text-body-sm text-graphite mt-3.5 leading-[1.55]">
                        {s.body}
                      </p>
                      <p
                        className="font-geist text-body-sm text-paper-white mt-3.5 rounded-[8px] px-3 py-2.5 leading-[1.5]"
                        style={{ background: "var(--figure-bar)" }}
                      >
                        {s.note}
                      </p>
                    </div>
                  </div>
                </Rise>
              ))}
            </div>
          </Container>
        </section>

        {/* ---------------------------------------------- 4 · key decisions */}
        <section className={`${SECTION} bg-[color:var(--section-warm)]`}>
          <Container>
            <Rise>
              <Head
                n={g.decisions.n}
                eyebrow={g.decisions.eyebrow}
                title={g.decisions.title}
                lead={g.decisions.lead}
              />
            </Rise>

            <div className="mt-16 space-y-24">
              {g.decisions.items.map((d) => (
                <Rise key={d.n}>
                  <div>
                    {/*
                      Second level, not first. These sit directly under the
                      section's own heading, so setting them at the same
                      size made two headings of equal weight stacked on top
                      of each other with nothing to say which contained
                      which.

                      The numeral takes the title's own size and face so
                      the two share a baseline; it was a serif display
                      numeral against a sans heading before, which is why
                      it floated above the line.
                    */}
                    <div className="flex max-w-4xl items-baseline gap-3">
                      <span
                        className={`${TYPE.h3} shrink-0`}
                        style={{ color: "var(--figure-bar)" }}
                      >
                        {d.n}
                      </span>
                      <h3 className={TYPE.h3}>{d.title}</h3>
                    </div>

                    {"art" in d && d.art ? (
                      <img
                        src={d.art.image}
                        alt={d.art.alt}
                        loading="lazy"
                        className="rounded-cards-sm mt-7 block w-full max-w-[980px]"
                      />
                    ) : null}

                    <div className="mt-7 space-y-12">
                      {d.rows.map((row, ri) => (
                        <div
                          key={ri}
                          className="flex flex-col gap-12 lg:flex-row"
                        >
                          {row.map((slot) => (
                            <BrowserFrame key={slot.image} slot={slot} />
                          ))}
                        </div>
                      ))}
                    </div>

                    <div
                      className="mt-7 rounded-[20px] px-8 py-6"
                      style={{ background: "#fff3c4" }}
                    >
                      <p
                        className="font-geist text-caption tracking-[0.11em] uppercase"
                        style={{ color: "#7a4700" }}
                      >
                        What changed
                      </p>
                      <p className="font-geist text-body text-ink mt-2">
                        {"changedLead" in d && d.changedLead ? (
                          <>
                            <strong className="font-semibold">
                              {d.changedLead}
                            </strong>
                            <br />
                          </>
                        ) : null}
                        {d.changed}
                      </p>
                    </div>
                  </div>
                </Rise>
              ))}
            </div>
          </Container>
        </section>

        {/* --------------------------------------------------- showcase */}
        <Rise>
          <img
            src={g.showcase.image}
            alt={g.showcase.alt}
            loading="lazy"
            className="block w-full"
          />
        </Rise>

        {/* -------------------------------------- 5 · responsive and system */}
        <section className={SECTION}>
          <Container>
            <Rise>
              <Head
                n={g.system.n}
                eyebrow={g.system.eyebrow}
                title={g.system.title}
                lead={g.system.lead}
              />
            </Rise>

            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {g.system.specimens.map((s, i) => (
                <Rise key={s.title} delay={(i % 2) * 0.05}>
                  <Specimen spec={s} />
                </Rise>
              ))}
            </div>

            <Rise className="mt-6">
              <div className="rounded-cards border border-[#e2e8f0] bg-white p-7">
                <h3 className={TYPE.h3}>{g.system.art.title}</h3>
                <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
                  {g.system.art.items.map((a) => (
                    <li key={a.label}>
                      <img
                        src={a.image}
                        alt={a.alt}
                        loading="lazy"
                        className="block h-[150px] w-full object-contain object-bottom"
                      />
                      <p className="font-geist text-body-sm text-fog mt-2 font-medium">
                        {a.label}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Rise>
          </Container>
        </section>

        {/* ---------------------------------------------- 6 · key learnings */}
        <section className={`${SECTION} bg-[color:var(--section-warm)]`}>
          <Container>
            <Rise>
              <Head
                n={g.learnings.n}
                eyebrow={g.learnings.eyebrow}
                title={g.learnings.title}
                lead={g.learnings.lead}
              />
            </Rise>

            {/* Built rather than placed: in the Figma this block is a flat
                image, so the text could not be selected, translated or
                read aloud. Same layout, real rows — and now the shared
                piece the other three studies close on too. */}
            <Learnings items={g.learnings.items} />

            <Rise className="mt-14 flex flex-wrap items-center gap-4">
              <LiquidButton href={g.live.href} tone="solid">
                {g.live.label}
                <ArrowRightIcon />
              </LiquidButton>
              <NextCaseStudy slug="intelgrader" />
            </Rise>
          </Container>
        </section>
      </main>

      <Contact />
    </>
  );
}
