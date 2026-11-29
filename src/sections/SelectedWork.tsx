import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { selectedWork, workStatement } from "../lib/content";
import { Container } from "../components/ui";
import { TYPE } from "../lib/type";
import { LiquidButton } from "../components/LiquidButton";
import { ArrowUpRightIcon } from "../components/icons";
import { themeFor } from "../lib/surfaces";
import BentoMedia from "../components/BentoMedia";

/**
 * Selected work, as a stack of sheets laid one over another.
 *
 * Each project is a full editorial card that holds the screen on its own for
 * a beat, and the next one rises over it as you keep scrolling. Four cards,
 * met one at a time, in one continuous vertical scroll. No carousel, no
 * horizontal rail, no hijacked wheel.
 *
 * How the stacking is built, and why this way:
 *
 *  - **The stack is CSS `position: sticky`, nothing else.** The four cards
 *    are siblings of one container and each sticks a few pixels lower than
 *    the one before it. If every script on the page failed, the section
 *    would still be four readable cards that stack correctly.
 *
 *    This only works because they share one containing block. Sticky is
 *    confined to its own parent, so the obvious structure of one wrapper
 *    per card gives each card a sticky range of zero and the whole stack
 *    scrolls away like an ordinary list. Measured, not assumed: the first
 *    build did exactly that, and the cards' tops ran to -187, -487, -786
 *    where they should have been pinned at 112.
 *
 *  - **Each card sticks ten pixels lower than the last**, so the top edges
 *    of the cards already laid down stay visible as thin strips above the
 *    live card. Without the step, each card would land exactly on the last
 *    and the stack would read as one card changing its contents.
 *
 *  - **The receding is a transform and nothing else depends on it.** A card
 *    being covered scales down towards its own top edge, so its strip
 *    narrows and the stack reads as sheets seen edge-on. Where that cannot
 *    run, every card sits at full size, still stuck, still layered, still
 *    covered in the right order. This is the rule the old work rail broke:
 *    nothing whose visibility matters may hang off an animation that can
 *    fail to run.
 *
 *  - **Below `lg` the sticking is dropped entirely**, not shrunk. A card
 *    tall enough to read on a phone is taller than the phone, and a sticky
 *    element taller than the viewport pins its top and hides its bottom,
 *    which is where the CTA lives. On a narrow screen the cards are four
 *    cards in sequence, with the same content in the same order.
 *
 * The cards share one layout system and differ inside it: the side the
 * visual sits on alternates, and `figure` picks the composition of the
 * visual itself, so four projects do not arrive on the same template.
 */

/** Where the first card comes to rest, clear of the fixed nav. */
const TOP = 112;
/** How far each card stops short of the one before it. */
const STEP = 10;
/** How far a covered card shrinks. Small on purpose. */
const RECEDE = 0.93;

type Item = (typeof selectedWork)[number];

/** The geometry the recede needs, or null until the stack has been measured. */
type Metrics = { top: number; cardHeight: number; stacking: boolean };

export default function SelectedWork() {
  const stackRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const { scrollY } = useScroll();

  /**
   * Where each card lands, derived rather than read back.
   *
   * The cards are sticky, so their own rects stop reporting the truth the
   * moment one lands. The container never moves relative to the document,
   * and at `lg` the cards are flush siblings of equal height, so the whole
   * stack follows from the container's offset and one card height.
   */
  useLayoutEffect(() => {
    const measure = () => {
      const el = stackRef.current;
      const card = el?.querySelector("article");
      if (!el || !card) return;
      const next = {
        top: el.getBoundingClientRect().top + window.scrollY,
        // `offsetHeight`, not a rect: a rect reports the *scaled* height, so
        // re-measuring after a card had already receded would feed the
        // recede its own output and the stack would drift out of step.
        cardHeight: (card as HTMLElement).offsetHeight,
        // Matches the `lg:` breakpoint the sticky classes key off. Below it
        // the cards are a plain list and nothing should be transformed.
        stacking: window.matchMedia("(min-width: 1024px)").matches,
      };
      // Guarded, because the observer below fires on every layout change
      // and a fresh object each time would re-render the whole stack.
      setMetrics((prev) =>
        prev &&
        prev.top === next.top &&
        prev.cardHeight === next.cardHeight &&
        prev.stacking === next.stacking
          ? prev
          : next,
      );
    };
    measure();

    /**
     * Re-measured whenever the page's height changes, not just on resize.
     *
     * Everything above this section is lazy-loaded imagery, so the stack's
     * document offset at mount is hundreds of pixels off where it ends up.
     * A single measurement left the recede keyed to a position the cards
     * never occupy, and the transform sat at 0.99999 for the whole section
     * while the stacking itself, which is CSS, looked perfect. That is the
     * failure this guards: the effect silently not running, with nothing
     * broken enough to notice.
     */
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section id="work" className="relative py-14 md:py-20">
      <Container>
        {/* Short on purpose. The cards are the section. */}
        <div className="max-w-2xl">
          <p className={`${TYPE.small} text-fog`}>{workStatement.label}</p>
          <h2 className={`${TYPE.h2} mt-4`}>
            {workStatement.heading[0]}
            <br />
            {workStatement.heading[1]}
          </h2>
          <p className={`${TYPE.body} mt-5`}>{workStatement.lead}</p>
        </div>

        <div ref={stackRef} className="relative mt-12 md:mt-16">
          {selectedWork.map((item, i) => (
            <StackCard
              key={item.slug}
              item={item}
              index={i}
              last={i === selectedWork.length - 1}
              metrics={metrics}
              scrollY={scrollY}
            />
          ))}
          {/* Keeps the container taller than the last card so it can stay
              stuck for a beat instead of leaving the moment it arrives. */}
          <div aria-hidden className="hidden lg:block lg:h-[24vh]" />
        </div>
      </Container>
    </section>
  );
}

function StackCard({
  item,
  index,
  last,
  metrics,
  scrollY,
}: {
  item: Item;
  index: number;
  last: boolean;
  metrics: Metrics | null;
  scrollY: ReturnType<typeof useScroll>["scrollY"];
}) {
  const reduced = useReducedMotion();

  /**
   * The scroll positions at which this card lands and at which the next one
   * lands on top of it. Equal values would make the transform a divide by
   * zero, so an unmeasured stack falls back to a range that never moves.
   */
  const pitch = metrics ? metrics.cardHeight - STEP : 0;
  const landed = metrics ? metrics.top + index * metrics.cardHeight - TOP - index * STEP : 0;
  const covered = landed + (pitch || 1);

  const scale = useTransform(scrollY, [landed, covered], [1, RECEDE], {
    clamp: true,
  });

  // The last card is never covered, so shrinking it would read as the
  // section deflating rather than as a sheet going under.
  const animate = !!metrics && metrics.stacking && !reduced && !last;

  const flip = index % 2 === 1;
  const theme = themeFor(item.slug);

  return (
    <div
      className="mb-6 lg:sticky lg:mb-0"
      style={{ top: TOP + index * STEP, zIndex: index + 1 }}
    >
      <motion.article
        style={{
          scale: animate ? scale : 1,
          // Towards the top edge, so the strip left peeking above the
          // incoming card stays in line instead of sliding out of it.
          transformOrigin: "top center",
        }}
        className={`border-ink/[0.08] rounded-cards grid gap-7 border p-6 sm:p-8 lg:h-[min(74vh,40rem)] lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12 lg:p-10 ${theme.surface}`}
      >
        <div className={flip ? "lg:order-2" : ""}>
          <div className="font-geist text-body-sm text-graphite/70 flex items-center gap-3">
            <span>{item.index}</span>
            <span className="bg-ink/15 h-px w-6" />
            <span>{item.category}</span>
          </div>

          <h3 className={`${TYPE.h3} mt-4`}>{item.meta}</h3>
          {/* The card's one strong line, and the most important text on it
              after the project's name. */}
          <p className={`${TYPE.h2} mt-2`}>{item.headline}</p>
          <p className={`${TYPE.body} mt-5 max-w-prose`}>{item.blurb}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <li
                key={t}
                className="border-ink/[0.06] font-geist text-body-sm text-graphite rounded-full border bg-white px-3.5 py-1.5"
              >
                {t}
              </li>
            ))}
          </ul>

          <p className={`${TYPE.small} text-graphite/70 mt-5`}>
            {[item.role, item.year].filter(Boolean).join(" · ")}
          </p>

          {/* Only where there is a study to open. Intelgrader is on the page
              as work, not as a link to a page nobody has written. */}
          {item.study ? (
            <LiquidButton to={`/work/${item.slug}`} size="sm" className="mt-6">
              Explore project
              <ArrowUpRightIcon />
            </LiquidButton>
          ) : null}
        </div>

        <Figure item={item} flip={flip} />
      </motion.article>
    </div>
  );
}

/**
 * The visual half, composed to suit the project rather than dropped into the
 * same frame four times.
 *
 * `min-h-0` because a grid item carries `min-height: auto`, which lets a
 * tall image outvote whatever height the column was given.
 */
function Figure({ item, flip }: { item: Item; flip: boolean }) {
  const side = `min-h-0 ${flip ? "lg:order-1" : ""}`;

  if (item.figure === "solo") {
    return (
      <figure className={`${side} m-0`}>
        <img
          src={item.hero}
          alt={item.heroAlt}
          loading="lazy"
          // Cropped a little taller than the bento block, so the one-image
          // card is a different shape as well as a different count.
          className="rounded-images border-ink/[0.08] aspect-[7/6] w-full border bg-white object-cover object-top"
        />
      </figure>
    );
  }

  if (item.figure === "screens" && "screens" in item) {
    // Phone exports, so they stand in a row rather than stacking into a
    // bento. The middle one is raised, which is the only thing keeping
    // three identical rectangles from reading as a contact sheet.
    const screens = item.screens;
    return (
      <figure className={`${side} m-0 flex items-center justify-center`}>
        {screens.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            loading="lazy"
            // Overlapped rather than spaced: three phones laid side by side
            // in a column this narrow come out too small to show anything.
            // Overlapping buys each one about a fifth more width, and the
            // middle screen sits forward and clear of both.
            // 9/20 is the exports' own ratio (320x712), so the whole screen
            // shows. Cropping them shorter left only the illustration at
            // the top of each one visible, and the UI below it cut off.
            className={`rounded-cards-sm border-ink/[0.08] aspect-[9/20] w-[38%] shrink-0 border bg-white object-cover ${
              i === 0 ? "" : "-ml-5"
            } ${i === 1 ? "z-10 -translate-y-6" : ""}`}
          />
        ))}
      </figure>
    );
  }

  return (
    <BentoMedia
      hero={item.hero}
      heroAlt={item.heroAlt}
      thumbs={item.shots}
      className={side}
    />
  );
}
