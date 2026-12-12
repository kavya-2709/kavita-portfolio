import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { testimonials } from "../lib/content";
import { Container, EASE } from "../components/ui";
import { TYPE } from "../lib/type";

/**
 * Recommendations, pegged to a line.
 *
 * It replaces a single sheet that cross-faded between three quotes on a
 * timer. That had two problems once there were five: a carousel shows
 * one thing and hides the rest, so four of five were always invisible,
 * and the stage had to be a fixed height set from the longest quote,
 * which left the short ones floating in dead space.
 *
 * Hanging them instead solves both. Every card is on screen at once, and
 * because they hang from a common line rather than sitting in a box,
 * they are free to be different lengths — a two-line recommendation and
 * a ten-line one look deliberate side by side instead of looking like a
 * layout bug.
 *
 * **Scrolling is native.** The rail is an `overflow-x-auto` element, so
 * a trackpad, a touch swipe, a keyboard and a screen reader all work
 * without being reimplemented. The pointer-drag below is added on top
 * for mouse users, who have no other way to pan a horizontal strip.
 *
 * Shadows are on purpose and are the sanctioned exception: these read as
 * paper pegged to a line, the same licence the old sheet had.
 */

/** Pale grounds from the site's own palette, cycled by position. */
const TINTS = [
  "var(--color-mint-wash)",
  "var(--color-lavender-wash)",
  "var(--color-peach-wash)",
  "var(--color-powder-blue)",
  "var(--color-solar-wash)",
];

/** A degree or two each way, so the line looks hung rather than printed. */
const TILT = [-1.6, 1.1, -0.8, 1.7, -1.2];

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
      {/* the spring, a darker seam across the middle */}
      <span className="mt-3 h-px w-full bg-[#9a6f3f]/50" />
    </span>
  );
}

function Card({
  t,
  i,
}: {
  t: (typeof testimonials)[number];
  i: number;
}) {
  const when = "when" in t ? (t.when as string) : undefined;
  const photo = "photo" in t ? (t.photo as string) : undefined;

  return (
    <li
      className="relative w-[280px] shrink-0 pt-4 sm:w-[330px]"
      style={{ rotate: `${TILT[i % TILT.length]}deg` }}
    >
      <Peg />
      <figure
        className="rounded-cards-sm m-0 px-6 pt-7 pb-6 shadow-[0_1px_2px_rgba(10,13,18,0.08),0_14px_28px_-18px_rgba(10,13,18,0.35)]"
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
        <p className="font-geist text-ink/55 text-caption mt-4 border-t border-dashed border-[color:rgba(10,13,18,0.18)] pt-3 tracking-[0.06em] uppercase">
          {t.relationship}
          {when ? ` · ${when}` : ""}
        </p>

        <blockquote className="font-geist text-charcoal text-body-sm m-0 mt-3 leading-[1.6]">
          {t.quote}
        </blockquote>
      </figure>
    </li>
  );
}

export default function Testimonials() {
  const rail = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  /**
   * Click-and-drag panning, for mice.
   *
   * Listeners go on the element rather than on React props because the
   * move and up handlers have to keep firing once the pointer leaves the
   * rail, which is exactly what happens when you throw the line sideways.
   * Pointer capture would do it too, but it also swallows the click that
   * follows, so links inside a card stop working.
   */
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let startX = 0;
    let startLeft = 0;
    let active = false;

    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      active = true;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      setDragging(true);
    };
    const move = (e: PointerEvent) => {
      if (!active) return;
      el.scrollLeft = startLeft - (e.clientX - startX);
    };
    const up = () => {
      if (!active) return;
      active = false;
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
  }, []);

  return (
    <section className="relative py-14 md:py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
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

          {/* Says the row moves. A strip that can be dragged and does not
              say so is a strip most people never drag. */}
          <p className="font-geist text-caption text-fog tracking-[0.11em] uppercase">
            ← Drag to see more →
          </p>
        </div>
      </Container>

      <div className="relative mt-12">
        {/* The line itself, behind the pegs, running the full width. */}
        <span
          aria-hidden
          className="bg-ink/20 absolute inset-x-0 top-[18px] h-px"
        />

        <div
          ref={rail}
          // `overscroll-x-contain` stops a sideways throw from turning
          // into a browser back-gesture at the end of the rail.
          className={`no-scrollbar overflow-x-auto overscroll-x-contain pt-2 pb-10 ${
            dragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
          tabIndex={0}
          role="region"
          aria-label="Recommendations, scroll sideways for more"
        >
          <ul className="m-0 flex w-max list-none items-start gap-6 px-6 md:px-10">
            {testimonials.map((t, i) => (
              <Card key={t.name + t.role} t={t} i={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
