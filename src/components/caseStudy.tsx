import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE } from "./ui";
import { LiquidButton } from "./LiquidButton";
import { ArrowRightIcon } from "./icons";
import { selectedWork } from "../lib/content";
import { TYPE, TYPE_INVERT } from "../lib/type";

/**
 * Shared furniture for case-study pages.
 *
 * The three studies arrive from three Figma files in three visual languages.
 * These pieces are what pull them onto one system — and, since each study now
 * carries its own brand tint, what keeps them recognisably siblings rather
 * than three unrelated documents.
 */

/** Vertical rhythm for case-study sections, matching the rest of the site. */
export const SECTION = "py-14 md:py-20";

/**
 * Section index and label.
 *
 * A filled circle carrying the number, then the label in tracked uppercase,
 * matching the case-study designs. The circle takes the project's own colour,
 * so the marker doubles as a reminder of which study you are in.
 *
 * The number is centred with flex rather than line-height: a line-height that
 * centres a digit at one size stops centring it at another, and this badge
 * appears at two sizes.
 */
export function Eyebrow({
  n,
  invert = false,
  children,
}: {
  n: string;
  invert?: boolean;
  children: ReactNode;
}) {
  return (
    <div id={`section-${n}`} className="flex scroll-mt-32 items-center gap-3">
      <span
        aria-hidden
        className={`font-geist flex size-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${
          invert
            ? "bg-white/20 text-paper-white"
            : "text-paper-white bg-[color:var(--brand,#0069e0)]"
        }`}
      >
        {n}
      </span>
      <span className={invert ? TYPE_INVERT.eyebrow : TYPE.eyebrow}>
        {children}
      </span>
    </div>
  );
}

/**
 * Standard section head.
 *
 * The rule underneath is the project's colour, so scrolling the page keeps
 * telling you which study you are in without another label.
 */
export function Head({
  n,
  eyebrow,
  title,
  lead,
  invert = false,
}: {
  n: string;
  eyebrow: string;
  title: string;
  lead?: string;
  invert?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow n={n} invert={invert}>
        {eyebrow}
      </Eyebrow>
      <h2 className={`${invert ? TYPE_INVERT.h2 : TYPE.h2} mt-5`}>{title}</h2>
      {lead ? (
        <p className={`${invert ? TYPE_INVERT.lead : TYPE.lead} mt-5`}>{lead}</p>
      ) : null}
    </div>
  );
}

/** Fades a block up as it arrives. Matches the rest of the site's reveals. */
export function Rise({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Hairline card. Definition comes from the border, never elevation. */
export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`border-ink/[0.08] rounded-cards-sm border bg-white p-6 md:p-7 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * The button that closes a study: on to the next one, and from the last
 * one back to the first.
 *
 * It replaces "See the other case studies", which sent a reader back to
 * the index to choose again. Four studies in a fixed order do not need a
 * chooser between them, and the one thing a reader who has just finished
 * one wants is the next one.
 *
 * The order is `selectedWork`'s, so the loop follows the same sequence as
 * the cards on the homepage and changing that order here is impossible to
 * forget. Only entries with a written study are included; anything else
 * would be a link to a page that does not exist.
 */
export function NextCaseStudy({ slug }: { slug: string }) {
  const studies = selectedWork.filter((w) => w.study);
  const here = studies.findIndex((w) => w.slug === slug);
  if (here === -1) return null;
  const next = studies[(here + 1) % studies.length];
  if (!next) return null;

  return (
    <LiquidButton to={`/work/${next.slug}`}>
      See next case study
      <ArrowRightIcon />
    </LiquidButton>
  );
}

/**
 * The numbered takeaways that close every study.
 *
 * Each one is a card rather than a row on a hairline rule: the old list
 * put a small grey numeral in a 64px column against an undifferentiated
 * run of borders, so four lessons read as a table of contents. A tinted
 * card with an oversized numeral and a divider gives each lesson its own
 * object, which is the right weight for the last thing a reader sees.
 *
 * Colour comes from the study's own variables, not fixed hexes, so each
 * one closes in its own tint: `--brand-soft` for the card and `--figure`
 * for the numeral. `--figure` rather than `--figure-bar`, because the bar
 * colour is a pale fill on two of the four studies and a numeral set in
 * it would be close to invisible on the card.
 */
export function Learnings({
  items,
}: {
  items: readonly { n: string; title: string; body: string }[];
}) {
  return (
    <ol className="mt-12 space-y-4">
      {items.map((l, i) => (
        <Rise key={l.n} delay={i * 0.05}>
          <li className="rounded-cards border-ink/[0.08] flex items-center gap-6 border bg-[color:var(--brand-soft)] px-7 py-6 md:gap-10 md:px-8">
            <span
              className="font-serif-display shrink-0 text-[clamp(2rem,4vw,3rem)] leading-none"
              style={{ color: "var(--figure)" }}
            >
              {l.n}
            </span>
            <div className="border-ink/[0.10] border-l pl-6 md:pl-10">
              <h3 className={TYPE.h3}>{l.title}</h3>
              <p className="font-geist text-body-sm text-graphite mt-1.5 leading-[1.55]">
                {l.body}
              </p>
            </div>
          </li>
        </Rise>
      ))}
    </ol>
  );
}

/**
 * The whole arc in four lines, for the reader who gives the page a minute.
 * Sits on the project's tint so it reads as the study's own summary rather
 * than another white card in a run of white cards.
 */
export function Glance({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <div
      className="rounded-cards overflow-hidden bg-[color:var(--brand-soft)]"
    >
      <dl className="divide-ink/[0.06] grid divide-y md:grid-cols-2 md:divide-y-0">
        {items.map((g, i) => (
          <div
            key={g.label}
            className={`p-6 md:p-8 ${
              i % 2 === 1 ? "md:border-ink/[0.06] md:border-l" : ""
            } ${i > 1 ? "md:border-ink/[0.06] md:border-t" : ""}`}
          >
            <dt
              className={`${TYPE.eyebrow} text-[color:var(--brand)]`}
            >
              {g.label}
            </dt>
            <dd className={`${TYPE.body} mt-2`}>{g.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
