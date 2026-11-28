import { selectedWork } from "../lib/content";
import { Container } from "../components/ui";
import { TYPE } from "../lib/type";
import ProjectCard from "../components/ProjectCard";

/**
 * Selected work, on the same anatomy as the Fun cards.
 *
 * This replaces a scroll-driven sticky stack. The stack looked good but it
 * pinned each card to the viewport and scaled it as you passed, so the three
 * studies could only be read one at a time and never compared, and on a
 * phone it spent most of a screen's height on the animation. A plain grid
 * shows all three at once and matches Fun.
 */
export default function SelectedWork() {
  return (
    <section id="work" className="relative py-14 md:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className={TYPE.h2}>Selected work</h2>
          <p className={`${TYPE.lead} mt-4`}>
            Edtech, car care and exam prep. Different industries, same job:
            making the next step obvious.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {selectedWork.map((item, i) => (
            <ProjectCard key={item.slug} item={item} i={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
