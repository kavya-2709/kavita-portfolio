import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue } from "framer-motion";
import { testimonials } from "../lib/content";
import { Container, EASE } from "../components/ui";
import { TYPE } from "../lib/type";

/**
 * Recommendations, pegged to a line that never stops moving.
 *
 * It replaces a single sheet that cross-faded between quotes on a timer.
 * With five that fails twice: four of five are always hidden, and the
 * stage has to be a fixed height set from the longest quote, so the
 * short ones float in dead space. Hanging them puts every one on screen
 * and lets them be different lengths on purpose.
 *
 * **The drift is continuous.** The track is translated by a motion value
 * every frame and wrapped at half its width, with the list rendered
 * twice, so there is no end to reach and no pause between passes. An
 * earlier version used the element's own `overflow-x`, which was better
 * for accessibility but could only ever scroll to an end and stop.
 *
 * Dragging adds to the same offset rather than fighting it, so a throw
 * nudges the line along and the drift carries on from wherever it lands.
 *
 * **Cards drop in.** On the section's first appearance each card falls
 * from the line with a short stagger, left to right, so the row reads as
 * something hung rather than something that was always there.
 *
 * Shadows are deliberate and are the sanctioned exception: these are
 * paper pegged to a line, the same licence the old sheet had.
 */

/**
 * Pale grounds, mixed well down towards white.
 *
 * The first version used the palette's washes at full strength and the
 * row came out as five saturated blocks competing with each other and
 * with the work above it. These sit a few steps up from the page, enough
 * to tell the cards apart and no more.
 */
const TINTS = ["#eef7f2", "#f3effa", "#fdf1ea", "#edf3fb", "#fdf7e6"];

/** A degree or so each way, so the line looks hung rather than printed. */
const TILT = [-1.4, 0.9, -0.7, 1.3, -1];

/** Pixels per second the line travels, left, forever. */
const DRIFT = 26;

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

/** The wooden peg holding a card to the line. */
function Peg() {
  return (
    <span
      aria-hidden
      className="absolute -top-3.5 left-1/2 z-20 flex h-7 w-5 -translate-x-1/2 items-start justify-center rounded-[3px] shadow-[0_1px_2px_rgba(10,13,18,0.25)]"
      style={{ background: "linear-gradient(180deg,#e2b681 0%,#c9975f 100%)" }}
    >
      <span className="mt-3 h-px w-full bg-[#9a6f3f]/50" />
    </span>
  );
}

function Card({
  t,
  i,
  shown,
  clone,
}: {
  t: (typeof testimonials)[number];
  i: number;
  shown: boolean;
  clone?: boolean;
}) {
  const when = "when" in t ? (t.when as string) : undefined;
  const photo = "photo" in t ? (t.photo as string) : undefined;

  return (
    <motion.li
      // The second pass is decorative: a screen reader should hear each
      // recommendation once, not twice.
      aria-hidden={clone || undefined}
      className="relative w-[280px] shrink-0 pt-4 sm:w-[330px]"
      initial={{ y: -36, opacity: 0 }}
      animate={shown ? { y: 0, opacity: 1 } : undefined}
      transition={{
        duration: 0.6,
        ease: EASE,
        delay: clone ? 0 : Math.min(i * 0.09, 0.5),
      }}
      style={{ rotate: `${TILT[i % TILT.length]}deg` }}
    >
      <Peg />
      <figure
        className="rounded-cards-sm m-0 px-6 pt-7 pb-6 shadow-[0_1px_2px_rgba(10,13,18,0.07),0_14px_28px_-18px_rgba(10,13,18,0.30)]"
        style={{ background: TINTS[i % TINTS.length] }}
      >
        <div className="flex items-center gap-3">
          {photo ? (
            <img
              src={photo}
              alt=""
              loading="lazy"
              className="size-10 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden
              className="font-geist text-ink/70 flex size-10 shrink-0 items-center justify-center rounded-full bg-white/70 text-[13px] font-semibold"
            >
              {initials(t.name)}
            </span>
          )}
          <div className="min-w-0">
            <p className="font-geist text-ink text-body-sm font-semibold">
              {t.name}
            </p>
            <p className="font-geist text-ink/60 text-caption leading-[1.35]">
              {t.role}
            </p>
          </div>
        </div>

        {/* The line LinkedIn prints above a recommendation: who they were
            to her, and when. It is what makes the praise mean something. */}
        <p className="font-geist text-ink/55 text-caption mt-4 border-t border-dashed border-[color:rgba(10,13,18,0.16)] pt-3 tracking-[0.06em] uppercase">
          {t.relationship}
          {when ? ` · ${when}` : ""}
        </p>

        <blockquote className="font-geist text-charcoal text-body-sm m-0 mt-3 leading-[1.6]">
          {t.quote}
        </blockquote>
      </figure>
    </motion.li>
  );
}

export default function Testimonials() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const [dragging, setDragging] = useState(false);
  const shown = useInView(section, { once: true, amount: 0.15 });

  /**
   * One pass of the list, measured rather than assumed.
   *
   * The cards are different widths at different breakpoints and their
   * heights vary with the quote, so the wrap point has to come from the
   * rendered track. Re-measured on resize; until it is known the drift
   * simply does not wrap.
   */
  const half = useRef(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      half.current = el.scrollWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const paused = useRef(false);
  useAnimationFrame((_, delta) => {
    if (paused.current) return;
    const w = half.current;
    let next = x.get() - (DRIFT * delta) / 1000;
    if (w > 0 && next <= -w) next += w;
    x.set(next);
  });

  /**
   * Drag adds to the same offset the drift writes, so the two compose
   * instead of one overriding the other: let go mid-throw and the line
   * carries on from where it is.
   *
   * Listeners are on `window` for move and up, because a throw regularly
   * leaves the rail before it ends and React props on the element would
   * stop tracking the moment it did.
   */
  useEffect(() => {
    const el = track.current?.parentElement;
    if (!el) return;
    let startX = 0;
    let startOffset = 0;
    let active = false;

    const down = (e: PointerEvent) => {
      active = true;
      startX = e.clientX;
      startOffset = x.get();
      paused.current = true;
      setDragging(true);
    };
    const move = (e: PointerEvent) => {
      if (!active) return;
      const w = half.current;
      let next = startOffset + (e.clientX - startX);
      if (w > 0) {
        // keep the offset inside one pass so the wrap stays seamless
        while (next <= -w) next += w;
        while (next > 0) next -= w;
      }
      x.set(next);
    };
    const up = () => {
      if (!active) return;
      active = false;
      paused.current = false;
      setDragging(false);
    };

    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [x]);

  const pass = (clone: boolean) =>
    testimonials.map((t, i) => (
      <Card
        key={(clone ? "b" : "a") + t.name + t.role}
        t={t}
        i={i}
        shown={shown}
        clone={clone}
      />
    ));

  return (
    <section ref={section} className="relative py-14 md:py-20">
      <Container>
        {/* No "drag to see more" label. The row now moves on its own, so
            the affordance is the motion itself: a line that is already
            travelling does not need to be told it can be pushed. */}
        <div>
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
              className="font-geist text-caption text-graphite tracking-[0.3em] uppercase"
            >
              What people say
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
              className={`${TYPE.h2} mt-3`}
            >
              Hung out to read
            </motion.h2>
          </div>
        </div>
      </Container>

      <div className="relative mt-12">
        {/* The line itself, behind the pegs, running the full width. */}
        <span
          aria-hidden
          className="bg-ink/20 absolute inset-x-0 top-[18px] h-px"
        />

        <div
          className={`overflow-hidden pt-2 pb-10 ${
            dragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          <motion.ul
            ref={track}
            style={{ x }}
            className="m-0 flex w-max list-none items-start gap-6 pl-6 md:pl-10"
          >
            {pass(false)}
            {pass(true)}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
