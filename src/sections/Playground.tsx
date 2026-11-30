import { useCallback, useEffect, useRef, useState } from "react";
import { playground as p } from "../lib/content";
import { Container, EASE } from "../components/ui";
import { TYPE } from "../lib/type";

/**
 * Playground — the motion rail.
 *
 * A staggered carousel of square cards. The focused clip sits upright in
 * the middle at full size, its neighbours lean away from it, scaled down
 * and offset in opposite directions, and the two beyond those sit further
 * out at zero opacity waiting to come round. It advances on its own and
 * you can click or tab to any visible card to bring it forward.
 *
 * **Every clip is cropped to 1:1.** That is the point of the shape rather
 * than a side effect: a new clip can be any aspect the export happened to
 * be, 16:9, 9:16 or 4:5, and it drops into the same square without the
 * rail having to know anything about it. The trade is a centre crop, so a
 * clip whose subject sits off-centre loses the edges.
 *
 * It needs at least five clips. The five positions are filled by modulo,
 * so with fewer than that a clip would have to occupy two places at once.
 *
 * Two deliberate departures from the markup this was built from:
 *
 *  - **No shadows.** The source leans on `box-shadow` for the depth, and
 *    this site has none anywhere by standing rule: cards get their
 *    definition from a hairline. The scale and opacity differences carry
 *    the depth on their own.
 *  - **The easing is the site's**, `cubic-bezier(0.16, 1, 0.3, 1)`, not
 *    the source's near-identical but different curve, so this moves like
 *    everything else here.
 */

/** How long a card holds the middle before the rail advances. */
const HOLD_MS = 3000;

export default function Playground() {
  return (
    <section id="playground" className="relative py-14 md:py-20">
      <Container>
        {/*
          Three things on one line, so they share a centre line.

          They used to hang off a shared top edge, which is the wrong
          reference when the three are 44px, 104px and two lines of 14px
          tall: the heading sat high, the sticker dangled well below the
          sentence it belongs to, and nothing in the row agreed with
          anything else. Centring is the only alignment that reads as
          deliberate across heights that different.

          The rule above this is gone too. The section already has the
          site's standard spacing above it, and the rule was drawing a
          second, harder division on top of that.
        */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-8">
          <h2 className={TYPE.h2}>
            {p.title} <span className="text-clay italic">{p.titleAccent}</span>
          </h2>

          <div className="flex items-center gap-5">
            <img
              src={p.sticker}
              alt=""
              aria-hidden
              width={160}
              height={160}
              className="h-[88px] w-auto shrink-0 -rotate-6 md:h-[104px]"
            />
            <p className={`${TYPE.small} max-w-sm`}>
              {p.blurbBefore}
              <em className="font-serif-display text-ink not-italic">
                <span className="italic">{p.blurbEmphasis}</span>
              </em>
              {p.blurbAfter}
            </p>
          </div>
        </div>
      </Container>

      <MotionRail />
    </section>
  );
}

/**
 * Where each card sits, by its distance from the focused one.
 *
 * Offsets are fractions of the card rather than fixed pixels, so the whole
 * arrangement holds its proportions from a phone to a wide desktop instead
 * of needing a second set of numbers per breakpoint.
 */
const SLOTS: Record<number, { x: string; y: number; scale: number; opacity: number }> = {
  [-2]: { x: "calc(var(--far) * -1)", y: 0.103, scale: 0.52, opacity: 0 },
  [-1]: { x: "calc(var(--near) * -1)", y: 0.191, scale: 0.6, opacity: 1 },
  0: { x: "0px", y: -0.029, scale: 1, opacity: 1 },
  1: { x: "var(--near)", y: -0.191, scale: 0.6, opacity: 1 },
  2: { x: "var(--far)", y: -0.103, scale: 0.52, opacity: 0 },
};

function MotionRail() {
  const ref = useRef<HTMLDivElement>(null);
  const load = useNearViewport(ref);
  const clips = p.clips;
  const total = clips.length;
  const [active, setActive] = useState(0);

  /**
   * How far a card is from the focused one, as a signed number that wraps.
   * Card 0 is one step *after* the last card, not `total - 1` steps before.
   */
  const distance = useCallback(
    (index: number) => {
      let diff = (index - active + total) % total;
      if (diff > total / 2) diff -= total;
      return diff;
    },
    [active, total],
  );

  /**
   * Which clips have had a `src` attached, and so have been fetched.
   *
   * Nine clips is about 63MB, and handing all of them to the browser at
   * once because the section came near the viewport is most of that
   * downloaded for someone who watches a few cards go by. A clip is
   * fetched once it has a place on the rail, which is two turns before it
   * reaches the middle, and once fetched it stays: taking a `src` away
   * restarts the download the next time round.
   */
  const [fetched, setFetched] = useState(
    () => new Set([-2, -1, 0, 1, 2].map((i) => (i + total) % total)),
  );

  /** Moves the rail, and puts the new card's neighbours in line to fetch. */
  const focus = useCallback(
    (index: number) => {
      setFetched((prev) => {
        const next = new Set(prev);
        for (const step of [-2, -1, 0, 1, 2]) {
          next.add((index + step + total) % total);
        }
        return next.size === prev.size ? prev : next;
      });
      setActive(index);
    },
    [total],
  );

  /**
   * The current index, for the timer to read without being rebuilt every
   * time the rail moves. Written in an effect rather than during render,
   * because a render is not allowed to have side effects and a ref write
   * is one.
   */
  const activeRef = useRef(active);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  /**
   * Advances on a timer, which skips a turn while a pointer is over the
   * rail or a card has focus. A carousel that keeps moving under the thing
   * someone is trying to look at or click is the whole reason carousels
   * have a bad name.
   *
   * The hold is asked for on each tick rather than tracked as state fed by
   * enter and leave handlers. Those have to arrive in pairs, and a missed
   * leave, which is what a pointer going straight from the rail to outside
   * the window produces, leaves the rail stopped for the rest of the
   * session. Measured that happening before this went in. Reading the
   * state at the moment it matters cannot get stuck.
   */
  useEffect(() => {
    if (!load) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const el = ref.current;
      if (el && (el.matches(":hover") || el.contains(document.activeElement))) {
        return;
      }
      focus((activeRef.current + 1) % total);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [load, total, focus]);

  return (
    <div
      ref={ref}
      // The rail runs past the container's edges, so the cards waiting
      // their turn are cut off by the page rather than by a box.
      className="relative mt-12 flex items-center justify-center overflow-hidden md:mt-16 [--card:62vw] [--far:92vw] [--near:46vw] sm:[--card:300px] sm:[--far:580px] sm:[--near:308px] lg:[--card:340px] lg:[--far:680px] lg:[--near:350px]"
      style={{ height: "calc(var(--card) * 1.5)" }}
    >
      {clips.map((clip, index) => {
        const diff = distance(index);
        const slot = SLOTS[diff];
        const focused = diff === 0;
        const reachable = Math.abs(diff) <= 1;
        // Every card with a place on the rail runs, including the two at
        // zero opacity: they are already moving when they slide into view,
        // which is the difference between a rail and a slideshow.
        const placed = Math.abs(diff) <= 2;

        return (
          <button
            key={clip.src}
            type="button"
            // Only the three cards you can actually see are reachable; the
            // two parked at zero opacity would otherwise be tab stops
            // leading nowhere.
            tabIndex={reachable ? 0 : -1}
            aria-hidden={reachable ? undefined : true}
            aria-current={focused}
            aria-label={clip.label}
            onClick={() => focus(index)}
            onFocus={() => focus(index)}
            style={{
              width: "var(--card)",
              height: "var(--card)",
              zIndex: focused ? 4 : Math.abs(diff) === 1 ? 2 : 1,
              opacity: slot ? slot.opacity : 0,
              transform: slot
                ? `translateX(${slot.x}) translateY(calc(var(--card) * ${slot.y})) scale(${slot.scale})`
                : "scale(0.4)",
              transitionTimingFunction: `cubic-bezier(${EASE.join(",")})`,
            }}
            className={`border-ink/[0.08] rounded-cards absolute block overflow-hidden border bg-white p-0 transition-[transform,opacity] duration-[850ms] ${
              reachable ? "cursor-pointer" : "pointer-events-none"
            }`}
          >
            <Clip
              clip={clip}
              load={load && fetched.has(index)}
              playing={placed}
            />
          </button>
        );
      })}
    </div>
  );
}

function Clip({
  clip,
  load,
  playing,
}: {
  clip: (typeof p.clips)[number];
  load: boolean;
  /** Every card that has a place in the rail runs, not just the middle. */
  playing: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);

  /**
   * Every card on the rail runs, continuously, and is never rewound.
   *
   * The rail is a wall of motion that happens to bring one card forward;
   * it is not a player that shows clips one at a time. So taking the
   * middle changes a card's size and position and nothing else, and a card
   * off to the side is as alive as the one in front of it.
   *
   * An earlier version ran only the middle card and restarted it each
   * time it arrived. That made every card's animation start from its own
   * first frame, which sounds better than it looked: the two cards beside
   * the live one sat frozen, so most of what you could see of the rail was
   * still, and the thing lost the point of being a motion rail.
   */
  useEffect(() => {
    const el = video.current;
    if (!el || !load) return;
    if (!playing) {
      el.pause();
      return;
    }
    // Rejected when the browser declines to autoplay. Nothing breaks: the
    // poster stays up.
    const start = () => void el.play().catch(() => {});
    start();
    // A clip fetched a moment ago has nothing to play yet; this starts it
    // the instant it does.
    el.addEventListener("loadeddata", start, { once: true });

    /**
     * Start it again when the page comes back.
     *
     * A browser suspends media on a page it considers hidden, and leaves
     * it suspended on return. Without this the effect has no reason to run
     * again for a card that was already placed, so a visitor who changes
     * tab and comes back finds the rail moving between frozen cards. Only
     * the ones that happen to change position would ever recover.
     */
    const resume = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", resume);

    return () => {
      el.removeEventListener("loadeddata", start);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [playing, load]);

  return (
    <video
      ref={video}
      {...(load ? { src: clip.src } : {})}
      poster={clip.poster}
      loop
      muted
      playsInline
      preload="none"
      aria-hidden
      // `cover` is the whole trick: whatever shape the export is, the
      // square frame takes the middle of it and the rail stays uniform.
      className="block h-full w-full object-cover object-center"
    />
  );
}

/**
 * True once the element is within a screen or so of the viewport.
 *
 * The clips are heavy, so nothing is fetched until then. Geometry decides
 * it and the observer is a second opinion: an observer that reports a
 * false negative would leave the posters up for good. The geometry check
 * also repeats on scroll, because running it once at mount, while the
 * section is still far away, leaves the observer as the only thing that
 * can ever start the clips.
 */
function useNearViewport(ref: React.RefObject<HTMLElement | null>) {
  const [load, setLoad] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window),
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || load) return;
    const MARGIN = 600;
    const near = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight + MARGIN && r.bottom > -MARGIN;
    };
    if (near()) {
      setLoad(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting || near()) setLoad(true);
      },
      { rootMargin: `${MARGIN}px 0px` },
    );
    io.observe(el);
    const check = () => {
      if (near()) setLoad(true);
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [load, ref]);

  return load;
}
