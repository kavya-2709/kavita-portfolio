import { Fragment } from "react";
import { motion } from "framer-motion";
import { Container, EASE } from "../components/ui";

/**
 * The statement moment: one belief, alone on the screen.
 *
 * A second paragraph used to sit under it listing the track record, which
 * said in prose what the work section says in projects, and it was the
 * first thing a visitor met. The line stands better on its own.
 *
 * Text flows and wraps naturally — the reveal is per-word rather than
 * per-line, because hard-broken lines re-wrap mid-phrase at other widths.
 */

const BELIEF =
  "I believe every interaction tells a story, and I'm here to make sure yours is one worth remembering.";

function Words({ text, className }: { text: string; className: string }) {
  return (
    <motion.p
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ show: { transition: { staggerChildren: 0.018 } } }}
      className={className}
    >
      {/* The word-gap must be a SIBLING of the inline-block wrapper. Put it
          inside and inline-block strips the trailing whitespace, so every
          word renders flush against the next. */}
      {text.split(" ").map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "115%" },
                show: { y: 0, transition: { duration: 0.75, ease: EASE } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {" "}
        </Fragment>
      ))}
    </motion.p>
  );
}

export default function Intro() {
  return (
    <section id="intro" className="relative pt-28 pb-14 md:pt-40 md:pb-20">
      <Container>
        <div className="mx-auto max-w-[1000px] text-center">
          <Words
            text={BELIEF}
            className="text-[clamp(1.5rem,3.6vw,3rem)] leading-[1.28] font-medium tracking-[-0.025em] text-ink"
          />

          {/* The full stop at the end of the thought. It sat 56px under the
              record paragraph; with that gone it keeps the same distance
              from the line it now follows, so the beat is unchanged. The
              delay comes down with it, since there is no second paragraph
              left for it to wait out. */}
          <motion.span
            aria-hidden
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.65 }}
            className="mt-14 inline-block h-2.5 w-2.5 rounded-full bg-ink"
          />
        </div>
      </Container>
    </section>
  );
}
