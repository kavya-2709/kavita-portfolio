import { motion } from "framer-motion";
import type { selectedWork } from "../lib/content";
import { EASE } from "./ui";
import { LiquidButton } from "./LiquidButton";
import { ArrowUpRightIcon } from "./icons";
import { themeFor } from "../lib/surfaces";
import { TYPE } from "../lib/type";
import BentoMedia from "./BentoMedia";

/**
 * One case-study card, on the same anatomy as the Fun cards.
 *
 * The project's bento of screens, then the index and client, the headline,
 * the impact line, the tags, and the action. The media block is shared with
 * Fun through `BentoMedia`, so the two halves of the site agree on
 * proportion, corner radius and gap by construction rather than by someone
 * remembering to keep two files in step.
 *
 * One component for both places a visitor meets this card, the homepage and
 * the work index. They used to be two near-identical blocks of markup, which
 * is how they drifted apart in the first place.
 *
 * Each card keeps its project's own pale tint, so the card and the study it
 * opens are the same colour.
 */
export default function ProjectCard({
  item,
  i = 0,
}: {
  item: (typeof selectedWork)[number];
  i?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
      className={`border-ink/[0.06] rounded-cards flex h-full flex-col border p-5 md:p-6 ${
        themeFor(item.slug).surface
      }`}
    >
      <BentoMedia hero={item.hero} heroAlt={item.heroAlt} thumbs={item.shots} />

      <div className="font-geist text-body-sm text-graphite/70 mt-5 flex items-center gap-3">
        <span>{item.index}</span>
        <span className="bg-ink/15 h-px w-6" />
        <span>{item.meta}</span>
      </div>

      <h3 className={`${TYPE.h3} mt-3`}>{item.title}</h3>
      <p className={`${TYPE.small} mt-3`}>{item.impact}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {item.tags.map((t) => (
          <li
            key={t}
            className="border-ink/[0.06] font-geist text-body-sm text-graphite rounded-full border bg-white px-3.5 py-1.5"
          >
            {t}
          </li>
        ))}
      </ul>

      {/* Only where there is a study to open. Intelgrader is on the page as
          work, not as a link to a page that has not been written. */}
      <div className="mt-auto pt-6">
        {item.study ? (
          <LiquidButton to={`/work/${item.slug}`} size="sm">
            Read case study
            <ArrowUpRightIcon />
          </LiquidButton>
        ) : null}
      </div>
    </motion.article>
  );
}
