import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { selectedWork, workStatement } from "../lib/content";
import { Container } from "../components/ui";
import { TYPE } from "../lib/type";
import { LiquidButton } from "../components/LiquidButton";
import { ArrowUpRightIcon } from "../components/icons";
import { themeFor } from "../lib/surfaces";
import { KoiBody } from "../components/Koi";

/**
 * Selected work: one project on screen at a time, swapped by scrolling.
 *
 * The section pins for its length and the cards exchange places inside it.
 * Scroll down and the next project rises into view while the current one
 * lifts, shrinks and fades out; scroll back up and exactly the same thing
 * happens in reverse. One project is ever fully visible, so the reader is
 * never deciding which of two cards they are meant to be looking at.
 *
 * This replaces a sticky stack where the cards physically overlapped. The
 * stack was right on paper and wrong in the hand: the covering never looked
 * deliberate, and giving each card enough room to be read and clicked
 * before the next one arrived made the section enormous. A swap needs no
 * overlap at all, so it is both calmer and about a third shorter.
 *
 * Four things hold this together:
 *
 *  - **Direction comes out of the arithmetic, not a scroll-direction flag.**
 *    Cards before the active one are parked above it, cards after it below.
 *    Scrolling down, the next card is below and rises; scrolling up, the
 *    card you just left is now "after" the active one, so it returns from
 *    below of its own accord. Nothing has to remember which way you went.
 *
 *  - **The motion is a CSS transition, not an animated value.** Only the
 *    active index comes from JavaScript. Where `requestAnimationFrame` is
 *    throttled, which includes this project's own preview pane, a transform
 *    written from rAF freezes wherever it was. A CSS transition is owned by
 *    the compositor and arrives at its resting value regardless.
 *
 *  - **Hidden cards are `inert`.** They are still in the document, so a
 *    fully transparent card would otherwise hold a tab stop and a clickable
 *    CTA the reader cannot see.
 *
 *  - **Below `lg`, and under `prefers-reduced-motion`, there is no pinning
 *    and no swapping.** The section becomes four cards in a column, all
 *    visible, in the same order. A pin on a phone costs a reader their
 *    scrollbar's meaning for three screens; reduced motion means they have
 *    asked for exactly this.
 */

/** How much scrolling each project gets, as a share of the viewport. */
const PER_CARD_VH = 65;

/** Counter geometry, fixed so the koi can be placed by arithmetic. */
const DOT_W = 48;
const DOT_GAP = 8;

/**
 * Whether this screen gets the pinned, one-at-a-time treatment.
 *
 * Height matters as much as width. A card that does not fit inside the
 * pinned viewport has nowhere to go, so a short window gets the plain
 * column instead, the same as a phone does.
 */
const wantsPin = () =>
  window.matchMedia("(min-width: 1024px)").matches &&
  window.innerHeight >= 680 &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function SelectedWork() {
  const pinRef = useRef<HTMLDivElement>(null);
  /**
   * Resolved before the first paint, not after it.
   *
   * Starting this at `false` and correcting it in an effect meant the cards
   * rendered once at full opacity and then had to *transition* down to
   * hidden. Anywhere that transition cannot run, they stayed visible: four
   * cards piled on top of each other, all of them opaque. The hidden state
   * has to be the state they are first painted in.
   */
  const [pinned, setPinned] = useState(wantsPin);
  const [active, setActive] = useState(0);
  /** Which way the koi is pointing: it turns to face the way you moved. */
  const [facing, setFacing] = useState(1);
  const lastActive = useRef(0);
  const total = selectedWork.length;

  /**
   * The scroll span the pin actually travels: its height less the one
   * viewport that stays on screen throughout. Every position below is a
   * fraction of this, so nothing depends on a measurement taken earlier.
   */
  const span = useCallback(() => {
    const el = pinRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const travel = rect.height - window.innerHeight;
    if (travel <= 0) return null;
    return { top: rect.top + window.scrollY, travel };
  }, []);

  useLayoutEffect(() => {
    const check = () => setPinned(wantsPin());
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("resize", check);
    motion.addEventListener("change", check);
    return () => {
      window.removeEventListener("resize", check);
      motion.removeEventListener("change", check);
    };
  }, []);

  /**
   * Which project the current scroll position belongs to.
   *
   * A plain `scroll` listener, deliberately, rather than anything that
   * samples on an animation frame. Frame-driven scroll tracking stops dead
   * in a page the browser considers hidden, where `requestAnimationFrame`
   * is parked at zero ticks a second. A scroll listener keeps working, and
   * it does no measuring at all until something actually moves.
   */
  useEffect(() => {
    // Unpinned, every card renders live whatever `active` says, so there
    // is nothing to reset and nothing to listen for.
    if (!pinned) return;
    const sync = () => {
      const s = span();
      if (!s) return;
      const p = (window.scrollY - s.top) / s.travel;
      const i = Math.min(total - 1, Math.max(0, Math.floor(p * total)));
      if (i === lastActive.current) return;
      // Decided here rather than in an effect on `active`: this is the
      // event that caused the change, and it knows where we came from.
      setFacing(i > lastActive.current ? 1 : -1);
      lastActive.current = i;
      setActive(i);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [pinned, span, total]);

  /** Jumps to the middle of a project's stretch of scroll. */
  const goTo = (i: number) => {
    const s = span();
    if (!s) return;
    window.scrollTo({ top: s.top + ((i + 0.5) / total) * s.travel });
  };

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
      </Container>

      <div
        ref={pinRef}
        className="relative mt-10 md:mt-14"
        style={pinned ? { height: `${total * PER_CARD_VH}vh` } : undefined}
      >
        <div
          className={pinned ? "sticky top-0 flex h-screen items-center" : ""}
        >
          <Container>
            {pinned ? (
              <Counter
                active={active}
                total={total}
                goTo={goTo}
                facing={facing}
              />
            ) : null}

            {/*
              Stacked by grid, not by absolute positioning.
              Every card is placed in the same cell, so the block is as tall
              as the tallest card and all four are stretched to exactly that
              height. The fixed height this replaces was the cause of the
              uneven framing: content that fitted at one window height
              overflowed its own padding at another, and the gap under the
              CTA differed from card to card.
            */}
            <div className={pinned ? "mt-5 grid" : "flex flex-col gap-6"}>
              {selectedWork.map((item, i) => (
                <ProjectPanel
                  key={item.slug}
                  item={item}
                  pinned={pinned}
                  state={!pinned || i === active ? "live" : i < active ? "past" : "next"}
                />
              ))}
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}

/**
 * Which project you are on, and a way to any of the others.
 *
 * It earns its place twice over. One card at a time hides how many there
 * are, and the three cards that are not showing are `inert`, so without
 * these there would be no way to reach them except by scrolling.
 */
function Counter({
  active,
  total,
  goTo,
  facing,
}: {
  active: number;
  total: number;
  goTo: (i: number) => void;
  /** 1 going forward, -1 going back. The koi turns to match. */
  facing: number;
}) {
  return (
    <div className="relative inline-block">
      <div className="flex" style={{ gap: DOT_GAP }}>
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-current={i === active}
            aria-label={`Project ${i + 1} of ${total}: ${selectedWork[i].meta}`}
            style={{ width: DOT_W }}
            className={`font-geist text-body-sm grid h-8 place-items-center rounded-full transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              i === active
                ? "bg-ink text-paper-white"
                : "text-graphite/60 hover:text-ink bg-ink/[0.05]"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
      </div>

      {/*
        The koi swims to whichever number you are on.

        It is the same fish as the loader and the scroll trail, so this
        adds motion without adding a fifth drawing to the site. The travel
        is a transform transition rather than an animated value, so it
        plays wherever CSS plays; the idle bob is a keyframe, which the
        global reduced-motion rule already stills.

        Position is arithmetic, not measurement: the buttons are a fixed
        width and gap, so the fish's home is `index * (width + gap)` and
        nothing has to be read back out of the DOM.
      */}
      <div aria-hidden className="pointer-events-none mt-1 h-7">
        <div
          className="w-12 transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: `translateX(${active * (DOT_W + DOT_GAP)}px) scaleX(${facing})`,
          }}
        >
          <svg viewBox="-31 -12 50 24" className="h-7 w-12 overflow-visible">
            <g className="koi-bob">
              <KoiBody />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function ProjectPanel({
  item,
  pinned,
  state,
}: {
  item: (typeof selectedWork)[number];
  pinned: boolean;
  /** `past` is parked above the live card, `next` below it. */
  state: "past" | "live" | "next";
}) {
  const live = state === "live";
  const theme = themeFor(item.slug);

  return (
    <article
      // Nothing but the live card may be reached: the others are still in
      // the document, fully transparent, and would otherwise hold a tab
      // stop and a CTA nobody can see.
      inert={pinned && !live}
      aria-hidden={pinned && !live}
      className={`border-ink/[0.08] rounded-cards grid gap-8 border p-7 sm:p-9 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12 lg:p-11 ${
        theme.surface
      } ${
        pinned
          ? `col-start-1 row-start-1 transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              live
                ? "pointer-events-auto translate-y-0 scale-100 opacity-100 blur-0"
                : `pointer-events-none opacity-0 ${
                    state === "past"
                      ? "-translate-y-10 scale-[0.94]"
                      : "translate-y-10 scale-[0.98]"
                  }`
            }`
          : ""
      }`}
    >
      {/*
        One vertical rhythm, declared once.

        The spacing used to be six different `mt-` values picked per
        element, which is why no two cards framed the same way. Three steps
        now: 8px inside a pair that belongs together, 20px between items,
        28px between groups.
      */}
      <div>
        <div className="font-geist text-body-sm text-graphite/70 flex items-center gap-3">
          <span>{item.index}</span>
          <span className="bg-ink/15 h-px w-6" />
          <span>{item.category}</span>
        </div>

        <h3 className={`${TYPE.h3} mt-5`}>{item.meta}</h3>
        {/* The one line doing any persuading. */}
        <p className={`${TYPE.h2} mt-2`}>{item.headline}</p>
        <p className={`${TYPE.body} mt-5 max-w-prose`}>{item.blurb}</p>

        {/* The figures, read at a glance rather than dug out of a sentence. */}
        <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
          {item.metrics.map((m) => (
            <div key={m.label} className="max-w-[13rem]">
              <dt className="font-serif-display text-ink text-[1.75rem] leading-none">
                {m.value}
              </dt>
              <dd className={`${TYPE.small} mt-2`}>{m.label}</dd>
            </div>
          ))}
        </dl>

        <p className={`${TYPE.small} text-graphite/70 mt-7`}>
          {[item.role, item.year].filter(Boolean).join(" · ")}
        </p>

        <LiquidButton to={`/work/${item.slug}`} size="sm" className="mt-5">
          Explore project
          <ArrowUpRightIcon />
        </LiquidButton>
      </div>

      <figure className="m-0 min-h-0">
        <img
          src={item.cover}
          alt={item.coverAlt}
          loading="lazy"
          className="rounded-images border-ink/[0.08] aspect-[16/10] w-full border bg-white object-cover"
        />
      </figure>
    </article>
  );
}
