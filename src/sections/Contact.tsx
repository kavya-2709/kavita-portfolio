import { motion } from "framer-motion";
import { profile } from "../lib/content";
import { Container, EASE } from "../components/ui";
import { LiquidButton } from "../components/LiquidButton";
import { ExternalIcon, MailIcon } from "../components/icons";
import { TYPE } from "../lib/type";
import FooterScene from "../components/FooterScene";
import ContactBar from "../components/ContactBar";

/**
 * Closing section: the hook, then the pond, then a thin black bar carrying
 * the footer links.
 *
 * The heading is the one line on the page that has to do sales. It states
 * the value rather than describing the service: the finished thing looking
 * effortless is exactly what makes the work invisible, so naming that is
 * what a hiring manager nods at. The invitation underneath stays plain.
 *
 * `FooterScene` closes the page on the same pond the hero opens on. The gap
 * above it is deliberately tight because the image begins in white, so
 * extra margin only reads as a hole.
 *
 * The links sit on the bar rather than on the water — over the pond they kept
 * crossing lily pads, which dropped contrast to the AA threshold.
 */
export default function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden pt-14 md:pt-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: EASE }}
            className={TYPE.lead}
          >
            Tell me what you are working on. I read every message and reply
            to all of them.
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            className={`${TYPE.h1} mt-6`}
          >
            Let's build something worth using
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <LiquidButton href={`mailto:${profile.email}`} tone="solid">
              <MailIcon />
              Start a conversation
            </LiquidButton>
            <LiquidButton href={profile.links.resume}>
              <ExternalIcon />
              Read the resume
            </LiquidButton>
          </motion.div>
        </div>

      </Container>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative mt-2 md:mt-3"
      >
        {/*
          The scene, with the contact bar laid over its lower edge.

          The bar used to sit above the image on white, which put a grey
          slab between the closing line and the artwork and meant the page
          ended on two stacked bands. Over the water it reads as one
          closing image with the address on it, and the scene keeps the
          full height it was cropped for.

          The wrapper is `relative` so the bar positions against the image
          rather than the whole footer, and the bar's own container keeps
          the page gutter so it lines up with everything above it.
        */}
        <div className="relative">
          <FooterScene />

          {/*
            Overlaid from `sm` up, stacked underneath on a phone.

            The scene is only 200px tall below `sm`, and the bar turns into
            a column there (address over icons), so overlaying it buried
            the girl and the cat under a card taller than half the image.
            Under that width it sits below the picture instead, where it
            costs the scene nothing.
          */}
          <div className="mt-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:pb-5 md:pb-9">
            <Container>
              <div className="mx-auto max-w-4xl">
                <ContactBar />
              </div>
            </Container>
          </div>
        </div>

        {/* The page ends on the scene. The black credit strip that used to
            close it added a hard band under the artwork and repeated the
            address the bar already carries. */}
        <div className="h-8 sm:h-0" />
      </motion.div>
    </footer>
  );
}
