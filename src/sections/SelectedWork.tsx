import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { selectedWork, workStatement } from "../lib/content";
import { Container } from "../components/ui";
import { TYPE } from "../lib/type";
import { LiquidButton } from "../components/LiquidButton";
import { ArrowUpRightIcon } from "../components/icons";
import { themeFor } from "../lib/surfaces";

/**
 * Selected work, as a stack of sheets laid one over another.
 *
 * Each project holds the screen on its own long enough to be read and
 * clicked, and the next one then rises over it. Four cards, met one at a
 * time, on ordinary vertical scroll. No carousel, no rail, no hijacked
 * wheel.
 *
 * How it is built, and why this way:
 *
 *  - **The stack is CSS `position: sticky`, nothing else.** The cards are
 *    siblings of one container and each sticks a few pixels lower than the
 *    one before it. If every script on the page failed, the section would
 *    still be four readable cards that stack correctly.
 *
 *    This only works because they share one containing block. Sticky is
 *    confined to its own parent, so the obvious structure of one wrapper
 *    per card gives each card a sticky range of zero and the whole stack
 *    scrolls away like an ordinary list. Measured, not assumed: the first
 *    build did exactly that, with card tops at -187, -487 and -786 where
 *    they should have been pinned at 112.
 *
 *  - **There is a deliberate gap between the cards in the flow.** That gap
 *    is what gives each project its moment. Without it the next card was
 *    already climbing over the live one as it landed, and because a card
 *    covers from the bottom up, the first thing it took was the CTA.
 *
 *  - **The receding is a transform and nothing depends on it.** A card
 *    being covered scales down towards its own top edge, so the strip of
 *    it left showing narrows and the stack reads as sheets seen edge-on.
 *    Where that cannot run, every card sits at full size, still stuck,
 *    still layered, still covered in the right order.
 *
 *  - **Below `lg` the sticking is dropped**, not shrunk. A card tall enough
 *    to read on a phone is taller than the phone, and a sticky element
 *    taller than the viewport pins its top and hides its bottom, which is
 *    where the CTA lives.
 */

/** Where the first card comes to rest, clear of the fixed nav. */
const TOP = 112;
/** How far each card stops short of the one before it. */
const STEP = 10;
/** How far a covered card shrinks. Small on purpose. */
const RECEDE = 0.93;

export default function SelectedWork() {
  /**
   * Every card's element, so each one can watch the card that covers it.
   *
   * The recede used to be keyed to numbers measured once: where the stack
   * sits in the document, and how tall a card is. Both go stale the moment
   * anything above the section changes height, and everything above it is
   * lazy-loaded imagery. The symptom was the quietest kind: the stacking,
   * which is CSS, stayed perfect while the transform sat pinned at one end
   * of its range for the whole section.
   *
   * Reading the covering card's live position instead needs no stored
   * geometry and cannot drift. It costs one `getBoundingClientRect` per
   * card per frame, and they are reads with no writes between them, so
   * they resolve against a single layout.
   */
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  return (
    <section id="work" className="relative py-14 md:py-20">
      <Container>
        {/* Short on purpose. The cards are the section. */}
        <div className="max-w-2xl">
          <h2 className={TYPE.h2}>
            {workStatement.heading[0]}
            <br />
            {workStatement.heading[1]}
          </h2>
          <p className={`${TYPE.body} mt-5`}>{workStatement.lead}</p>
        </div>

        <div className="relative mt-12 md:mt-16">
          {selectedWork.map((item, i) => (
            <StackCard
              key={item.slug}
              item={item}
              index={i}
              last={i === selectedWork.length - 1}
              register={(el) => {
                cardRefs.current[i] = el;
              }}
              next={() => cardRefs.current[i + 1] ?? null}
            />
          ))}
          {/* Keeps the container taller than the last card so it can stay
              stuck for a beat instead of leaving as soon as it arrives. */}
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
  register,
  next,
}: {
  item: (typeof selectedWork)[number];
  index: number;
  last: boolean;
  register: (el: HTMLElement | null) => void;
  next: () => HTMLElement | null;
}) {
  const reduced = useReducedMotion();
  const self = useRef<HTMLElement | null>(null);
  const { scrollY } = useScroll();

  /**
   * How far the next card has come over this one, 0 to 1.
   *
   * Expressed entirely in live viewport coordinates: the covering card's
   * top edge travels from this card's bottom edge to its own resting
   * place, and that journey is exactly the overlap. Nothing before it
   * counts, which is what keeps a card at full size while it is still the
   * only thing on screen.
   */
  const scale = useTransform(scrollY, () => {
    const el = self.current;
    const cover = next();
    // The last card is never covered; shrinking it would read as the
    // section deflating rather than as a sheet going under.
    if (!el || !cover || last || reduced) return 1;
    // Matches the `lg:` breakpoint the sticky classes key off. Below it
    // the cards are a plain list and nothing should be transformed.
    if (window.innerWidth < 1024) return 1;

    const from = TOP + el.offsetHeight;
    const to = TOP + (index + 1) * STEP;
    const t = (from - cover.getBoundingClientRect().top) / (from - to);
    return 1 - Math.min(Math.max(t, 0), 1) * (1 - RECEDE);
  });

  const flip = index % 2 === 1;
  const theme = themeFor(item.slug);

  return (
    <div
      // The gap below each card is the dwell: the stretch of scrolling
      // where this project is the only thing on screen and its CTA is
      // reachable. Measured at about half a viewport per card.
      className={`mb-6 lg:sticky ${last ? "lg:mb-0" : "lg:mb-[320px]"}`}
      style={{ top: TOP + index * STEP, zIndex: index + 1 }}
    >
      <motion.article
        ref={(el) => {
          self.current = el;
          register(el);
        }}
        style={{
          scale,
          // Towards the top edge, so the strip left peeking above the
          // incoming card stays in line instead of sliding out of it.
          transformOrigin: "top center",
        }}
        className={`border-ink/[0.08] rounded-cards grid gap-7 border p-6 sm:p-8 lg:h-[min(70vh,36rem)] lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12 lg:p-10 ${theme.surface}`}
      >
        <div className={flip ? "lg:order-2" : ""}>
          <div className="font-geist text-body-sm text-graphite/70 flex items-center gap-3">
            <span>{item.index}</span>
            <span className="bg-ink/15 h-px w-6" />
            <span>{item.category}</span>
          </div>

          <h3 className={`${TYPE.h3} mt-4`}>{item.meta}</h3>
          {/* The card's one strong line, and the only text on it doing any
              persuading. */}
          <p className={`${TYPE.h2} mt-2`}>{item.headline}</p>
          <p className={`${TYPE.body} mt-4 max-w-prose`}>{item.blurb}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <li
                key={t}
                className="border-ink/[0.06] font-geist text-body-sm text-graphite rounded-full border bg-white px-3.5 py-1.5"
              >
                {t}
              </li>
            ))}
          </ul>

          <p className={`${TYPE.small} text-graphite/70 mt-4`}>
            {[item.role, item.year].filter(Boolean).join(" · ")}
          </p>

          <LiquidButton to={`/work/${item.slug}`} size="sm" className="mt-5">
            Explore project
            <ArrowUpRightIcon />
          </LiquidButton>
        </div>

        {/* One cover, shown large. The small supporting thumbnails that
            used to sit under it showed nothing legible at that size and
            made four already-busy cards busier. */}
        <figure className={`m-0 min-h-0 ${flip ? "lg:order-1" : ""}`}>
          <img
            src={item.cover}
            alt={item.coverAlt}
            loading="lazy"
            className="rounded-images border-ink/[0.08] aspect-[16/10] w-full border bg-white object-cover"
          />
        </figure>
      </motion.article>
    </div>
  );
}
