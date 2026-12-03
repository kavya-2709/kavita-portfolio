import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../lib/content";
import { Container, EASE } from "../components/ui";
import { useCountUp } from "../lib/useCountUp";

/**
 * "Ripples of impact" — the −1 m reflections layer.
 *
 * Each number floats at its own height and bobs on the surface, throws a
 * ripple ring outward on a slow loop, and casts a mirrored reflection
 * beneath it. Numbers count up when they scroll into view rather than
 * sitting inert in a row of boxes.
 */

const CONTEXT = [
  "Nine steps became five at Clean4Wheels — and support tickets fell with it.",
  "Across booking, faith-tech, edtech and marketplace products.",
  "Owned from first research call to pixel-accurate handoff.",
];

/**
 * Vertical offsets so the three never sit on one dead horizontal line.
 * Halved on a phone: at full size the cascade pushed the third number
 * most of a thumb below the first and the row stopped reading as a row.
 */
const OFFSET = [0, 46, 14];
const OFFSET_SM = [0, 20, 6];
const BOB = [5.5, 6.8, 6.1];

/**
 * True below Tailwind's `sm`.
 *
 * The offsets and the ripple diameter are inline styles rather than
 * classes, because they are numbers the animation reads, so they cannot
 * be switched with a breakpoint prefix. Read once and on resize.
 */
function useNarrow() {
  const [narrow, setNarrow] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 640,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return narrow;
}

function Stat({
  value,
  label,
  context,
  index,
}: {
  value: string;
  label: string;
  context: string;
  index: number;
}) {
  const { ref, value: shown } = useCountUp(value);
  const narrow = useNarrow();
  const ring = narrow ? 58 : 130;

  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.12 }}
      className="relative flex min-w-0 flex-1 justify-center"
      style={{ marginTop: narrow ? OFFSET_SM[index] : OFFSET[index] }}
    >
      <motion.div
        className="group relative flex flex-col items-center text-center"
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: BOB[index], repeat: Infinity, ease: "easeInOut" }}
      >
        {/* ripple rings pushing outward from the number */}
        {[0, 1].map((r) => (
          <motion.span
            key={r}
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 rounded-full border border-iris-blue/35"
            style={{
              width: ring,
              height: ring,
              marginLeft: -ring / 2,
              marginTop: -ring * 0.6,
            }}
            animate={{ scale: [0.55, 1.9], opacity: [0.5, 0] }}
            transition={{
              duration: 4.4,
              repeat: Infinity,
              ease: "easeOut",
              delay: index * 0.5 + r * 2.2,
            }}
          />
        ))}

        <span
          ref={ref as React.Ref<HTMLSpanElement>}
          className="font-serif-display text-ink relative text-[clamp(1.35rem,5.2vw,92px)] leading-none tabular-nums"
        >
          {shown}
        </span>

        <span className="font-geist text-ink mt-2.5 max-w-[104px] text-[11px] leading-[1.35] sm:text-body sm:mt-5 sm:max-w-[190px] sm:leading-normal">
          {label}
        </span>
        {/* The sentence under each number is the first thing to go on a
            phone: three of them turn a glanceable row into a paragraph. */}
        <span className="font-geist text-body-sm text-graphite mt-1.5 hidden max-w-[200px] sm:block">
          {context}
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function Impact() {
  return (
    <section className="relative py-14 md:py-20">
      <Container>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center font-geist text-caption tracking-[0.3em] text-graphite uppercase"
        >
          Ripples of impact
        </motion.p>

        {/* One row at every width. Stacked, the three read as three separate
            facts a phone has to scroll past; side by side they read as one
            set, which is the point of the section. The offsets and ripple
            rings below shrink to suit. */}
        <div className="mt-10 flex items-start gap-2 sm:mt-16 sm:gap-6">
          {profile.stats.map((s, i) => (
            <Stat
              key={s.label}
              value={s.value}
              label={s.label}
              context={CONTEXT[i]}
              index={i}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
