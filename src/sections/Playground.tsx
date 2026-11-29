import { useEffect, useRef, useState } from "react";
import { playground as p } from "../lib/content";
import { Container } from "../components/ui";
import { TYPE } from "../lib/type";

/**
 * Playground — the motion clips, as a strip that never ends.
 *
 * The label, the sticker and the line are unchanged. What was one clip
 * lying flat on the page is now a rail of clips sliding past, so the
 * section grows as clips are added rather than being rebuilt for each one.
 *
 * The loop is the ordinary CSS one and nothing here is scroll-driven: two
 * identical runs sit side by side in a track, the track animates to
 * `translateX(-50%)`, and at the end of that the second run is exactly
 * where the first one started. No measuring, no listener, no reset, and no
 * seam. The site already had this keyframe for the testimonials and the
 * About reel, so this is the third use of it rather than a new idea.
 *
 * Two traps, both already paid for once in this project:
 *
 *  - **The gap belongs inside each run, never on the track.** A gap on the
 *    flex track makes the two runs unequal widths, so `-50%` lands
 *    mid-card and the strip jumps once a cycle.
 *  - **A run has to be at least as wide as the screen**, or the loop shows
 *    bare page before it comes round. With one clip in the list, the run
 *    repeats it until it is.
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
      </Container>

      <MotionStrip />
    </section>
  );
}

/**
 * Card width and the gap between cards, in px. The run is built from these.
 *
 * `CARD` is the widest a clip gets; on a narrow screen it comes down to a
 * share of the window instead, so a phone always sees a whole clip rather
 * than a card running off both edges.
 */
const CARD = 416;
const GAP = 20;
const cardWidth = (w: number) => Math.min(CARD, Math.round(w * 0.86));

function MotionStrip() {
  const ref = useRef<HTMLDivElement>(null);

  /**
   * How many times the clip list repeats inside one run.
   *
   * A run must overrun the window, or the track is narrower than the screen
   * and the loop shows empty page. Derived from the window width rather
   * than hardcoded, so a phone renders two cards where a wide desktop
   * renders five, instead of every screen paying for the widest one.
   */
  const [{ repeats, width }, setFit] = useState(() => ({
    repeats: 1,
    width: CARD,
  }));
  useEffect(() => {
    const fit = () => {
      const width = cardWidth(window.innerWidth);
      // Just enough to overrun the window. Every extra card here is another
      // video decoding for no one, since the run is already wider than the
      // screen the moment it passes it.
      const need = Math.ceil(window.innerWidth / (width + GAP));
      setFit({
        width,
        repeats: Math.max(1, Math.ceil(need / p.clips.length)),
      });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  /**
   * The clips are heavy, so nothing is fetched until the strip is near.
   *
   * Geometry first and the observer as a second opinion: an observer that
   * reports a false negative would leave the posters up for good, and the
   * rect says where the section is without trusting a callback.
   */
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
      ([entry]) => {
        if (entry.isIntersecting || near()) setLoad(true);
      },
      { rootMargin: `${MARGIN}px 0px` },
    );
    io.observe(el);
    // The geometry check above runs once, at mount, when the strip is far
    // away. On its own that leaves the observer as the only thing that can
    // ever start the clips, and an observer that stays quiet leaves the
    // posters up for good. Checking again on scroll costs a rect read per
    // scroll until the clips load, and then stops for the session.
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
  }, [load]);

  const run = Array.from({ length: repeats }, () => p.clips).flat();

  return (
    <div
      ref={ref}
      // `group` so hovering anywhere on the strip holds it still, which is
      // the only way to look at a clip properly while it is moving.
      className="group relative mt-10 overflow-hidden md:mt-14"
    >
      <div
        className="animate-marquee flex w-max group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${run.length * 11}s` }}
      >
        <Run clips={run} load={load} width={width} />
        <Run clips={run} load={load} width={width} hidden />
      </div>

      {/* The strip runs off both edges rather than stopping at a border, so
          the ends are feathered into the page the way the footer panorama
          is. Pointer-events off, or they would swallow hover on the cards. */}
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
  width,
  hidden = false,
}: {
  clips: typeof p.clips;
  load: boolean;
  width: number;
  /** The second copy. Identical to the eye, invisible to a screen reader. */
  hidden?: boolean;
}) {
  return (
    <div
      aria-hidden={hidden || undefined}
      // Gap inside the run, with matching trailing padding, so both runs
      // measure the same and -50% lands exactly on the repeat.
      className="flex shrink-0"
      style={{ gap: GAP, paddingRight: GAP }}
    >
      {clips.map((clip, i) => (
        <Clip
          key={`${clip.src}-${i}`}
          clip={clip}
          load={load}
          width={width}
          index={i}
          of={clips.length}
        />
      ))}
    </div>
  );
}

function Clip({
  clip,
  load,
  width,
  index,
  of,
}: {
  clip: (typeof p.clips)[number];
  load: boolean;
  width: number;
  index: number;
  of: number;
}) {
  const video = useRef<HTMLVideoElement>(null);

  /**
   * Each copy starts at a different point in the clip.
   *
   * With a short list, the same clip appears several times across the two
   * runs, and starting them all together makes a wall of identical frames
   * moving in lockstep: it reads as a bug rather than as a reel. Offsetting
   * each one by its share of the duration means no two are ever on the same
   * frame, and it costs a single assignment once the metadata lands.
   */
  const stagger = () => {
    const el = video.current;
    if (!el || !el.duration || !isFinite(el.duration)) return;
    el.currentTime = (el.duration * index) / Math.max(of, 1);
  };

  return (
    <figure
      className="group/clip m-0 shrink-0"
      style={{ width }}
    >
      <video
        ref={video}
        onLoadedMetadata={stagger}
        // `src` only once the strip is near; the poster renders either way.
        {...(load ? { src: clip.src } : {})}
        poster={clip.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        aria-label={clip.label}
        className="rounded-images border-ink/[0.08] block aspect-video w-full border bg-white object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/clip:scale-[1.03]"
      />
    </figure>
  );
}
