import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { selectedWork, workStatement } from "../lib/content";
import { Container } from "../components/ui";
import { TYPE } from "../lib/type";
import { LiquidButton } from "../components/LiquidButton";
import { ArrowUpRightIcon } from "../components/icons";
import { themeFor } from "../lib/surfaces";

/**
 * Selected work: one project on screen at a time, swapped by scrolling.
 *
 * The section pins for its length and the cards exchange places inside it.
 * Scroll down and the next project comes in from the right while the
 * current one leaves to the left; scroll back up and exactly the same
 * thing happens in reverse. One project is ever fully visible, so the
 * reader is never deciding which of two cards they are meant to look at.
 *
 * The travel is sideways rather than vertical because the page is already
 * moving down: a card that also rises is going the same way as the scroll
 * and reads as part of it, where one crossing the frame reads as its own
 * movement, a project handing over to the next.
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
 *    Cards before the active one are parked to its left, cards after it to
 *    its right. Scrolling down, the next card is on the right and crosses
 *    in; scrolling up, the card you just left is now "after" the active
 *    one, so it returns from the right of its own accord. Nothing has to
 *    remember which way you went.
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

/**
 * Whether this screen gets the pinned, one-at-a-time treatment.
 *
 * Width is no longer part of the test. A phone used to get the plain
 * column, which meant four tall cards of full copy to scroll past before
 * the next section; the stack is what keeps that to one card at a time,
 * and it is arguably worth more on a small screen than a large one. The
 * card sheds its blurb and figures below `sm` so it fits the pinned
 * viewport.
 *
 * Height still matters: a card that does not fit inside the pinned
 * viewport has nowhere to go, so a short window gets the plain column.
 */
const wantsPin = () =>
  window.innerHeight >= 560 &&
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

  return (
    <section id="work" className="relative py-14 md:py-20">
      <Container>
        {/* Short on purpose. The cards are the section. */}
        <div className="max-w-3xl">
          <h2 className={TYPE.h2}>
            {workStatement.headingBefore}{" "}
            {/* The same orange italic word the Fun heading uses, so the two
                sections read as one site rather than two designs. */}
            <span className="font-serif-display text-[color:#ef5a22] italic">
              {workStatement.headingAccent}
            </span>{" "}
            {workStatement.headingAfter}
          </h2>
        </div>
      </Container>

      <div
        ref={pinRef}
        className="relative mt-1 md:mt-2"
        style={pinned ? { height: `${total * PER_CARD_VH}vh` } : undefined}
      >
        <div
          /*
            Centred in the space the floating header leaves, not in the
            raw viewport.

            Centring against the whole window put the keyword tag and the
            client mark directly under the capsule, where they read as
            part of it. The tag sits above the card inside this block, so
            it is the first thing the centring pushes into the header.

            The offset is on `top` and the height, not on padding. Padding
            applies whether or not the block is stuck, so a `pt-28` left a
            112px hole under the heading for the whole approach to the
            section and only did its job once the block engaged. Sticking
            at `top-28` against a viewport-minus-28 box puts the content
            below the header when stuck and adds nothing when it is not.
          */
          className={
            pinned
              ? "sticky top-28 flex h-[calc(100vh-7rem)] items-center pb-6"
              : ""
          }
        >
          <Container>
            {pinned ? <KeywordTag active={active} /> : null}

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
 * The tag above the cards: the project's word, and the project.
 *
 * The word alone was not enough. It says what a project was *about*,
 * which is the interesting half, but on its own "trust" does not tell you
 * whose card you are looking at, and that is the half the eye wants
 * first. A logo would say it, except only three of the four have one, and
 * a row that is a logo, a logo, a word, a logo reads as a mistake.
 *
 * So the name travels with the word, in the Fun cards' own tag, which is
 * also what keeps the two halves of the homepage marking their contents
 * the same way.
 *
 * Both parts are rendered once per project into one grid cell and faded
 * between, rather than swapping the text of a single element. Two reasons,
 * both structural: a text swap has nothing to transition between, and the
 * cell sizes itself to the widest pair once, so the tag holds one width
 * instead of jumping as the names change length.
 */
function KeywordTag({ active }: { active: number }) {
  return (
    <div
      // The live pair is announced; the three parked behind it are not.
      aria-live="polite"
      className="inline-grid"
    >
      {selectedWork.map((item, i) => (
        <span
          key={item.slug}
          aria-hidden={i !== active}
          // Sliding the same way the cards do, so the tag reads as part of
          // the same movement rather than a label that happens to change.
          className={`col-start-1 row-start-1 flex items-center gap-3 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            i === active
              ? "translate-x-0 opacity-100"
              : "pointer-events-none translate-x-3 opacity-0"
          }`}
        >
          <span className="font-geist text-body-sm text-ink bg-mist-gray rounded-[1.75rem] rounded-bl-[0.5rem] px-5 py-2.5 font-semibold">
            {item.keyword}
          </span>
          {item.logo ? (
            // One height for every mark, width left to the artwork. Setting
            // both would squash whichever logo is not the shape of the box,
            // and these run from 2:1 to nearly 7:1.
            <img
              src={item.logo}
              alt={item.meta}
              className="h-6 w-auto max-w-[10rem] object-contain object-left"
            />
          ) : (
            <span className="font-geist text-body-sm text-graphite">
              {item.meta}
            </span>
          )}
        </span>
      ))}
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
  /** `past` is parked to the left of the live card, `next` to its right. */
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
      // No heading on the card any more, so it needs a name of its own.
      aria-label={item.meta}
      className={`border-ink/[0.08] rounded-cards grid gap-7 border p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-10 lg:p-9 ${
        theme.surface
      } ${
        pinned
          ? `col-start-1 row-start-1 transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              live
                ? "pointer-events-auto translate-x-0 scale-100 opacity-100"
                : `pointer-events-none opacity-0 ${
                    state === "past"
                      ? "-translate-x-[14%] scale-[0.96]"
                      : "translate-x-[14%] scale-[0.96]"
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
        {/* Unpinned there is no shared tag above the stack, so each card
            carries its own: the word and the mark together, the same pair
            the tag shows. Without the mark a card here would say only
            "trust", which is the half that does not tell you whose work
            you are looking at. */}
        {pinned ? null : (
          <div className="mb-5 flex items-center gap-3">
            <span className="font-geist text-body-sm text-ink bg-mist-gray rounded-[1.75rem] rounded-bl-[0.5rem] px-5 py-2.5 font-semibold">
              {item.keyword}
            </span>
            {item.logo ? (
              <img
                src={item.logo}
                alt={item.meta}
                className="h-6 w-auto max-w-[10rem] object-contain object-left"
              />
            ) : (
              <span className="font-geist text-body-sm text-graphite">
                {item.meta}
              </span>
            )}
          </div>
        )}

        <div className="font-geist text-body-sm text-graphite/70 flex items-center gap-3">
          <span>{item.index}</span>
          <span className="bg-ink/15 h-px w-6" />
          <span>{item.category}</span>
        </div>

        {/* The one line doing any persuading. The brand name used to sit
            above it and is now in the tag, which is the better place for
            it: it belongs to the rail rather than to the card, and saying
            it twice on one screen made the card's own line the second
            thing you read. */}
        <p className={`${TYPE.h2} mt-4 sm:mt-5`}>{item.headline}</p>

        {/*
          Headline, cover and button only on a phone.

          The blurb, the figures and the role line are what made each card
          a screen and a half of reading, which is the thing that does not
          survive being stacked: you cannot skim four of them if every one
          has to be read. They are all still on the study itself, one tap
          away, which is where someone who wants them is going anyway.
        */}
        <p className={`${TYPE.body} mt-5 hidden max-w-prose sm:block`}>
          {item.blurb}
        </p>

        {/* The figures, read at a glance rather than dug out of a sentence. */}
        <dl className="mt-7 hidden flex-wrap gap-x-10 gap-y-4 sm:flex">
          {item.metrics.map((m) => (
            <div key={m.label} className="max-w-[13rem]">
              <dt className="font-serif-display text-ink text-[1.75rem] leading-none">
                {m.value}
              </dt>
              <dd className={`${TYPE.small} mt-2`}>{m.label}</dd>
            </div>
          ))}
        </dl>

        <p className={`${TYPE.small} text-graphite/70 mt-7 hidden sm:block`}>
          {[item.role, item.year].filter(Boolean).join(" · ")}
        </p>

        {/* Solid, not the site's default outline. Each card sits on its
            project's own pale tint, and an outlined button on a tint is
            two near-whites with a hairline between them: the one thing
            asking to be clicked was the quietest thing on the card. The
            icon takes `currentColor`, so it turns with the label. */}
        <LiquidButton
          to={`/work/${item.slug}`}
          size="sm"
          tone="solid"
          className="mt-5"
        >
          Explore project
          <ArrowUpRightIcon />
        </LiquidButton>
      </div>

      {/*
        The cover keeps the card's padding on every side, and is never
        cropped.

        It used to be forced into a 16:10 box with `object-cover`, so a
        3:2 cover lost a slice off the top and bottom and the 1.8:1 one
        lost its sides. Dropping the fixed ratio lets each cover size
        itself: full column width, its own height, centred in the card by
        the grid's `items-center`. That is the largest it can be while
        still sitting inside the padding, which is what the tint margin
        is for.
      */}
      <figure className="m-0 min-h-0">
        <img
          src={item.cover}
          alt={item.coverAlt}
          loading="lazy"
          className="rounded-images border-ink/[0.08] w-full border bg-white"
        />
      </figure>
    </article>
  );
}
