import { useEffect, useRef, useState } from "react";
import { playground as p } from "../lib/content";
import { Container } from "../components/ui";
import { TYPE } from "../lib/type";

/**
 * Playground — the motion clips.
 *
 * The label, the sticker and the line above are unchanged.
 *
 * **A clip here is already a rail.** The first one is a composition of
 * several separate motion studies laid out side by side and moving: an
 * avatar card, a Halloween screen, a pet-picker screen. That is the thing
 * the section is showing, and it is meant to be read at size.
 *
 * Getting that wrong is what the previous version did. It treated the whole
 * composition as one thumbnail, then tiled four shrunken copies of it across
 * the screen to fill a marquee, so the page showed four tiny identical
 * copies of a busy picture instead of one rail you could actually watch.
 *
 * So the rule is: **a clip is shown at full width, never shrunk to make a
 * loop work.** With one clip that means exactly what it meant before, the
 * rail lying open on the page and looping on its own. With more than one,
 * they travel past in an endless strip, still at full width, one at a time.
 * The strip only exists once there is more than one thing to put in it.
 */
export default function Playground() {
  return (
    <section id="playground" className="relative py-14 md:py-20">
      <Container>
        {/* A label and a line, not a second title. This sits below the one
            big statement at the top of /fun, and when every section carried
            its own badge and serif heading the page read as four openings
            stacked on each other rather than one page. */}
        <div className="border-ink/[0.08] flex flex-wrap items-start justify-between gap-6 border-t pt-10">
          <div>
            <h2 className={TYPE.h3}>
              {p.title} <span className="text-clay italic">{p.titleAccent}</span>
            </h2>
          </div>

          <div className="flex items-start gap-5">
            <img
              src={p.sticker}
              alt=""
              aria-hidden
              width={96}
              height={96}
              className="h-[56px] w-auto shrink-0 -rotate-6"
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

        <MotionStrip />
      </Container>
    </section>
  );
}

/** The gap between clips once there is more than one. */
const GAP = 28;

/**
 * The strip's shared height, by breakpoint. Panels take their width from
 * it and from their own ratio, so nothing is cropped and nothing is boxed.
 */
const STRIP_H = "h-[180px] sm:h-[260px] lg:h-[380px]";

/** The same numbers, for working out how wide a run comes out. */
const stripHeight = (w: number) => (w >= 1024 ? 380 : w >= 640 ? 260 : 180);

/** A clip's `aspect` as a number, for the same sum. */
const ratio = (clip: (typeof p.clips)[number]) => {
  const [w, h] = clip.aspect.split("/").map((n) => parseFloat(n));
  return h ? w / h : 16 / 9;
};

function MotionStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const load = useNearViewport(ref);
  const single = p.clips.length < 2;

  /**
   * How many times the list repeats inside one run.
   *
   * A run has to be wider than the window or the loop shows bare page
   * before it comes round. Measured from the clips' own widths at the
   * strip's height, since they are no longer all the same shape. With five
   * clips this is 1 on any screen, and every extra repeat would be another
   * heavy clip decoding for nobody.
   */
  const [repeats, setRepeats] = useState(1);
  useEffect(() => {
    if (single) return;
    const fit = () => {
      const h = stripHeight(window.innerWidth);
      const runWidth = p.clips.reduce((sum, c) => sum + h * ratio(c) + GAP, 0);
      setRepeats(Math.max(1, Math.ceil(window.innerWidth / runWidth)));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [single]);

  // One clip is the rail itself: it lies open on the page and loops, which
  // is what it did before any of this. There is nothing to scroll past.
  if (single) {
    return (
      <div
        ref={ref}
        className="relative mt-12 md:mt-16"
        style={{ aspectRatio: p.clips[0].aspect }}
      >
        <Clip clip={p.clips[0]} load={load} feather />
      </div>
    );
  }

  const run = Array.from({ length: repeats }, () => p.clips).flat();

  return (
    <div
      ref={ref}
      // `group` so hovering anywhere holds the strip still, which is the
      // only way to watch a clip properly while it is moving.
      className={`group relative mt-12 overflow-hidden md:mt-16 ${STRIP_H}`}
    >
      {/*
        The ordinary CSS loop, the site's third use of it after the
        testimonials and the About reel: two identical runs in a track, the
        track animated to translateX(-50%), so the end of a cycle is exactly
        where the last one began. No measuring, no reset, no seam.

        The gap lives inside each run with matching trailing padding. On the
        track it would make the two runs unequal widths, and -50% would land
        mid-clip and jump once a cycle.
      */}
      <div
        className="animate-marquee flex h-full w-max group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${run.length * 14}s` }}
      >
        <Run clips={run} load={load} repeated={repeats > 1} />
        <Run clips={run} load={load} repeated={repeats > 1} hidden />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-white to-transparent"
      />
    </div>
  );
}

function Run({
  clips,
  load,
  repeated,
  hidden = false,
}: {
  clips: typeof p.clips;
  load: boolean;
  /** Whether the same clip appears more than once in a run. */
  repeated: boolean;
  /** The second copy. Identical to the eye, invisible to a screen reader. */
  hidden?: boolean;
}) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex h-full shrink-0"
      style={{ gap: GAP, paddingRight: GAP }}
    >
      {clips.map((clip, i) => (
        // Full height, and whatever width that clip's own ratio asks for.
        // Nothing is cropped to a common frame and nothing is letterboxed
        // inside one: a portrait clip is simply a narrow panel.
        <div
          key={`${clip.src}-${i}`}
          className="h-full shrink-0"
          style={{ aspectRatio: clip.aspect }}
        >
          <Clip
            clip={clip}
            load={load}
            offset={repeated ? i / clips.length : 0}
          />
        </div>
      ))}
    </div>
  );
}

function Clip({
  clip,
  load,
  offset = 0,
  feather = false,
}: {
  clip: (typeof p.clips)[number];
  load: boolean;
  /** Fades the clip's own edges into the page. The lone rail only. */
  feather?: boolean;
  /**
   * Where in the clip this copy starts, as a fraction of its duration.
   *
   * Only used where the same clip appears more than once in a run. Copies
   * all starting together are a wall of identical frames moving in
   * lockstep, which reads as a bug rather than as a reel.
   */
  offset?: number;
}) {
  const video = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative h-full">
      <video
        ref={video}
        onLoadedMetadata={() => {
          const el = video.current;
          if (!el || !offset || !el.duration || !isFinite(el.duration)) return;
          el.currentTime = el.duration * offset;
        }}
        // `src` only once the strip is near; the poster renders either way.
        {...(load ? { src: clip.src } : {})}
        poster={clip.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        aria-label={clip.label}
        // `contain`, not `cover`. The box is already the clip's own ratio,
        // so the two agree; `contain` is the guard that a clip whose file
        // is swapped for a differently shaped one gets fitted rather than
        // silently cropped.
        className="block h-full w-full object-contain"
      />

      {feather ? (
        <>
          {/* Only on the lone full-width rail. Feathering every panel in a
              strip fades the edge of each card, which reads as a render
              fault rather than as the clip sitting on the page.
              Pointer-events off, or the fades would swallow hover. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[12%] bg-gradient-to-b from-white to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-t from-white to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-white to-transparent"
          />
        </>
      ) : null}
    </div>
  );
}

/**
 * True once the element is within a screen or so of the viewport.
 *
 * The clips are heavy, so nothing is fetched until then. Geometry decides
 * it and the observer is a second opinion: an observer that reports a false
 * negative would leave the posters up for good. The geometry check also
 * repeats on scroll, because running it once at mount, while the section is
 * still far away, leaves the observer as the only thing that can ever start
 * the clips.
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
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || near()) setLoad(true);
    }, { rootMargin: `${MARGIN}px 0px` });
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
