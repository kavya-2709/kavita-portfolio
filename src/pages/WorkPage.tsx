import { useState } from "react";
import { motion } from "framer-motion";
import { liveWork, selectedWork } from "../lib/content";
import { Container, EASE, Reveal } from "../components/ui";
import { ArrowUpRightIcon } from "../components/icons";
import { TYPE } from "../lib/type";
import ProjectCard from "../components/ProjectCard";
import Contact from "../sections/Contact";

/**
 * Work index — case studies, shipped work, and the playground beneath.
 *
 * The heading and the cards deliberately match the homepage's `SelectedWork`
 * section: same words, same type, same three surfaces. The homepage stacks
 * them and this lists them flat, but a card should not change identity
 * between the two places a visitor meets it.
 */

function LiveWork() {
  // null = nothing flipped. Cards turn back when the pointer leaves.
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-mist-gray py-14 md:py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <p className={TYPE.eyebrow}>{liveWork.eyebrow}</p>
            <h2 className={`${TYPE.h2} mt-4 max-w-xl`}>{liveWork.title}</h2>
          </div>
          <p className={TYPE.eyebrow}>{liveWork.hint}</p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {liveWork.items.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={it.name} className="[perspective:1400px]">
                {/*
                  The card turns over on hover and turns back when the cursor
                  leaves: front is the banner, back is the detail. It stays an
                  anchor rather than a button because the action is navigation,
                  and a button loses middle-click, open-in-new-tab and the
                  status bar.

                  `aspect-[20/13]` is the banners' own ratio (1400x910), so
                  the artwork sits in the frame uncropped — object-cover has
                  nothing to trim at the exact aspect.

                  Touch has no hover, so a tap flips rather than following the
                  link; the second tap opens it. The back face carries the
                  visible "Visit live" affordance so that is not a guess.
                */}
                <a
                  href={it.href}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => setOpen(i)}
                  onMouseLeave={() => setOpen(null)}
                  onFocus={() => setOpen(i)}
                  onBlur={() => setOpen(null)}
                  onClick={(e) => {
                    if (window.matchMedia("(hover: none)").matches && !isOpen) {
                      e.preventDefault();
                      setOpen(i);
                    }
                  }}
                  aria-label={`${it.name}, ${it.tag}. Opens the live product in a new tab.`}
                  className="group/live rounded-cards relative block aspect-[20/13] w-full [transform-style:preserve-3d] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: isOpen ? "rotateY(180deg)" : "rotateY(0deg)" }}
                >
                  {/* front — the banner, whole */}
                  <span className="rounded-cards border-ink/[0.08] absolute inset-0 overflow-hidden border bg-white [backface-visibility:hidden]">
                    <img
                      src={it.image}
                      alt={it.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span
                      className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-5"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(10,13,18,0.78) 0%, rgba(10,13,18,0) 100%)",
                      }}
                    >
                      <span className="bg-paper-white/70 size-2 shrink-0 rounded-full" />
                      <span className="font-geist text-body text-paper-white font-medium">
                        {it.name}
                      </span>
                    </span>
                  </span>

                  {/* back — the detail, pre-rotated so it reads the right way
                      round once the card has turned */}
                  <span
                    className="bg-ink rounded-cards border-ink/[0.08] absolute inset-0 flex flex-col justify-end border p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                  >
                    <span className="font-geist text-caption tracking-[0.11em] text-white/60 uppercase">
                      {it.tag}
                    </span>
                    <span className="font-serif-display text-paper-white mt-2 block text-[1.75rem] leading-[1.1]">
                      {it.name}
                    </span>
                    <span className="font-geist text-body-sm mt-3 block text-white/85">
                      {it.detail}
                    </span>
                    <span className="font-geist text-body-sm mt-2 block text-white/55">
                      {it.stat}
                    </span>
                    <span className="font-geist text-body-sm text-paper-white mt-5 inline-flex items-center gap-2">
                      Visit live
                      <ArrowUpRightIcon />
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <main className="pt-28 md:pt-36">
        <section className="py-14 md:py-20">
          <Container>
            {/* Same words and same type as the homepage section. */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="max-w-3xl"
            >
              <h1 className={TYPE.h1}>Selected work</h1>
              <p className={`${TYPE.lead} mt-4`}>
                Edtech, car care and exam prep. Different industries, same job:
                making the next step obvious.
              </p>
            </motion.div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {selectedWork.map((item, i) => (
                <ProjectCard key={item.slug} item={item} i={i} />
              ))}
            </div>
          </Container>
        </section>

        <Reveal>
          <LiveWork />
        </Reveal>

        {/* The motion reel used to close this page. It now lives on /fun with
            the rest of the self-directed work, so Work is case studies and
            shipped products only and the case studies keep the page. */}
      </main>
      <Contact />
    </>
  );
}
