/**
 * The media block the project cards share.
 *
 * A hero across the top and up to two supporting shots beneath it, pinned to
 * one aspect ratio so that every card using it occupies the same height
 * whatever its screenshots happen to measure. That is the whole point: the
 * work cards and the Fun cards disagreed on height purely because their
 * source images had different proportions.
 *
 * Two CSS details are load-bearing, both the same trap. `fr` rows carry
 * `min-height: auto`, so a tall image expands its row past the share it was
 * given; and the block is usually a flex item, whose own `min-height: auto`
 * lets content outvote the aspect ratio entirely. Without `min-h-0` in both
 * places the ratio is declared and silently never applied.
 */
export type Shot = { src: string; alt: string };

export default function BentoMedia({
  hero,
  heroAlt,
  thumbs = [],
  className = "",
}: {
  hero: string;
  heroAlt: string;
  thumbs?: Shot[];
  className?: string;
}) {
  const solo = thumbs.length === 0;

  return (
    <div
      className={`grid aspect-[4/3] min-h-0 grid-cols-2 gap-2.5 ${
        // With nothing to sit beneath it the hero takes the whole block,
        // rather than leaving an empty row under itself.
        solo ? "grid-rows-1" : "grid-rows-[minmax(0,1.85fr)_minmax(0,1fr)]"
      } ${className}`}
    >
      <img
        src={hero}
        alt={heroAlt}
        loading="lazy"
        className="rounded-cards-sm border-ink/[0.08] col-span-2 h-full min-h-0 w-full border bg-white object-cover object-top"
      />
      {thumbs.map((t) => (
        <img
          key={t.src}
          src={t.src}
          alt={t.alt}
          loading="lazy"
          // A single supporting shot spans the row rather than leaving a
          // hole beside itself.
          className={`rounded-cards-sm border-ink/[0.08] h-full min-h-0 w-full border bg-white object-cover object-top ${
            thumbs.length === 1 ? "col-span-2" : ""
          }`}
        />
      ))}
    </div>
  );
}
