import type { selectedWork } from "../lib/content";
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
  open = false,
}: {
  item: (typeof selectedWork)[number];
  /**
   * Shows the project's detail instead of its keyword. Same bubble as the
   * Fun cards: one element that grows, so it reads as the word opening out
   * rather than two chips swapping.
   */
  open?: boolean;
}) {
  return (
    <article
      // No entrance animation on the card itself. Inside the horizontal
      // rail its `whileInView` never fired, because the observer could not
      // agree the card was on screen, so every card sat at opacity 0 and the
      // section rendered empty. Nothing whose visibility matters should hang
      // off an animation that can fail to run.
      className={`border-ink/[0.06] rounded-cards flex h-full flex-col border p-5 md:p-6 ${
        themeFor(item.slug).surface
      }`}
    >
      <div
        className={`font-geist text-body-sm bg-white/70 mb-4 inline-block self-start rounded-[1.75rem] rounded-bl-[0.5rem] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          open ? "text-ink px-6 py-4 leading-[1.55]" : "text-ink px-5 py-2.5 font-semibold"
        }`}
      >
        {open ? item.detail : item.keyword}
      </div>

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
    </article>
  );
}
