import { motion } from "framer-motion";
import { Container, EASE } from "../components/ui";
import ScrollReveal from "../components/ScrollReveal";

/**
 * The statement moment: one belief, alone on the screen.
 *
 * A second paragraph used to sit under it listing the track record, which
 * said in prose what the work section says in projects, and it was the
 * first thing a visitor met. The line stands better on its own.
 *
 * The reveal is scroll-scrubbed rather than played on entry: the words
 * brighten as you move through them and go back if you scroll up, so the
 * line is something you read rather than something that performs at you.
 * It is per-word, not per-line, because hard-broken lines re-wrap
 * mid-phrase at other widths.
 *
 * Three settings are deliberate. `baseRotation` is 0, where the component
 * ships with 3 degrees: this line is centred, and a tilted centred block
 * reads as a mistake rather than as a flourish. The highlight each word
 * passes through is the koi orange the Work and Fun headings already use,
 * so the accent is the site's one accent. And `baseOpacity` is high enough
 * that an unread word is faint rather than absent.
 */

const BELIEF =
  "I believe every interaction tells a story, and I'm here to make sure yours is one worth remembering.";

export default function Intro() {
  return (
    <section
      id="intro"
      // Tighter into the Ripples of impact section below. The pair used to
      // add up to the site's standard 112/160 gap, which was right when a
      // second paragraph sat here and too much air now that the line is on
      // its own. Only the bottom changes, so every other section junction
      // keeps the standard spacing.
      className="relative pt-28 pb-4 md:pt-40 md:pb-6"
    >
      <Container>
        <div className="mx-auto max-w-[1000px] text-center">
          <ScrollReveal
            as="p"
            mode="scrub"
            splitBy="words"
            effect="fade"
            highlightColor="#ef5a22"
            baseOpacity={0.14}
            baseRotation={0}
            stagger={0.06}
            enableBlur
            blurStrength={5}
            // The component's default ends the reveal at `bottom bottom`,
            // which for a block this short is 128px of scrolling: measured,
            // the line was fully lit while still at the very bottom edge of
            // the screen, so nobody would ever catch it happening. Ending
            // when the line reaches the middle of the screen spreads it over
            // roughly 500px, and it lands finished just as it settles.
            wordAnimationEnd="center center"
            containerClassName="text-[clamp(1.5rem,3.6vw,3rem)] leading-[1.28] font-medium tracking-[-0.025em] text-ink"
          >
            {BELIEF}
          </ScrollReveal>

          {/* The full stop at the end of the thought. It sat 56px under the
              record paragraph; with that gone it keeps the same distance
              from the line it now follows, so the beat is unchanged. */}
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
