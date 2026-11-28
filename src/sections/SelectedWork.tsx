import { useCallback, useEffect, useRef, useState } from "react";
import { selectedWork, workStatement } from "../lib/content";
import { Container } from "../components/ui";
import { TYPE } from "../lib/type";
import ProjectCard from "../components/ProjectCard";

/**
 * Selected work, as a rail of overlapping cards beside a standing statement.
 *
 * The statement is built like the Fun one: it sits to the left, stays put
 * while you move along the cards, and ends on the keyword of whichever card
 * you are on. The keyword is the thing the project was actually about, and
 * on the live card it grows into the sentence that earns it, so the card
 * says something rather than just holding a layout.
 *
 * The cards overlap and come forward one at a time. Two deliberate choices
 * about how:
 *
 *  - The rail is a **real horizontally scrollable element**, not a vertical
 *    scroll hijack. Pinning the page and converting wheel delta into sideways
 *    movement breaks trackpad, touch, keyboard and find-in-page all at once,
 *    and leaves a visitor unable to get past the section. Here a drag, a
 *    shift-wheel, a swipe and the Tab key all work, and the browser does it.
 *
 *  - The overlap is a negative margin in CSS, and the lift is a transform on
 *    top of it. If the active-card JS never runs, the cards are still laid
 *    out, still overlap, and still scroll. Nothing about the layout depends
 *    on the effect.
 */
export default function SelectedWork() {
  const railRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  /** Whichever card is nearest the middle of the rail is the one in hand. */
  const syncToScroll = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    // Both measured in viewport coordinates. `offsetLeft` is relative to the
    // offset parent, not the rail, so comparing it against `scrollLeft` mixes
    // two coordinate spaces and the first card wins every time.
    const box = rail.getBoundingClientRect();
    const first = rail.querySelector("article");
    // Anchored near the front of the rail rather than its centre. Centre
    // meant the second card was the live one before you had scrolled at
    // all, because the rail is wider than its viewport; the front card
    // should lead, and each one takes over as you bring it forward.
    const anchor =
      box.left + (first ? first.getBoundingClientRect().width / 2 : box.width / 2);
    let best = 0;
    let bestGap = Infinity;
    [...rail.children].forEach((li, i) => {
      const card = (li as HTMLElement).querySelector("article");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const gap = Math.abs(r.left + r.width / 2 - anchor);
      if (gap < bestGap) {
        bestGap = gap;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    syncToScroll();
    rail.addEventListener("scroll", syncToScroll, { passive: true });
    window.addEventListener("resize", syncToScroll);
    return () => {
      rail.removeEventListener("scroll", syncToScroll);
      window.removeEventListener("resize", syncToScroll);
    };
  }, [syncToScroll]);

  return (
    <section id="work" className="relative py-14 md:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className={TYPE.h2}>
              {workStatement.before}{" "}
              <span className="font-serif-display text-[color:#ef5a22] italic">
                {selectedWork[active]?.keyword ?? workStatement.resting}
              </span>
            </h2>
            <p className={`${TYPE.body} mt-6`}>{workStatement.lead}</p>
          </div>

          {/* The rail bleeds to the right edge so the overlap reads as a
              stack continuing off the page rather than a row that stops. */}
          <ul
            ref={railRef}
            className="-mr-6 flex snap-x snap-mandatory gap-0 overflow-x-auto overflow-y-visible pt-2 pb-6 md:-mr-10 lg:mr-0"
          >
            {selectedWork.map((item, i) => (
              <li
                key={item.slug}
                onPointerEnter={() => setActive(i)}
                onFocusCapture={() => setActive(i)}
                className={`w-[78vw] max-w-[360px] shrink-0 snap-center transition-[transform,opacity,margin] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] sm:w-[340px] ${
                  // Every card but the first tucks under the one before it.
                  i === 0 ? "" : "-ml-10 sm:-ml-14"
                } ${
                  active === i
                    ? "z-10 -translate-y-2 opacity-100"
                    : "z-0 opacity-85"
                }`}
                style={{ zIndex: active === i ? 10 : selectedWork.length - i }}
              >
                <ProjectCard item={item} open={active === i} />
              </li>
            ))}
            {/* Lets the last card reach the middle of the rail, so it can
                become the active one like every other card. */}
            <li aria-hidden className="w-[22vw] shrink-0 sm:w-40" />
          </ul>
        </div>
      </Container>
    </section>
  );
}
