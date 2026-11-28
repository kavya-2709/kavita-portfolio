/**
 * The four marks for "How I work".
 *
 * One hand is drawing all four: the same 120 box, the same 2.4 stroke, the
 * same rounded ends, the same single accent per mark, and the same habit of
 * leaving a line slightly open rather than closing it neatly. That sameness
 * is the whole point of drawing them here instead of sourcing them: four
 * illustrations from four places would read as clip art no matter how good
 * each one was.
 *
 * Accents come from the site's own tokens rather than new hexes: iris for
 * the question, clay for the route, solar for the craft, koi for the loop.
 *
 * Marks are decorative. The card states the idea in words, so each `svg`
 * is `aria-hidden` and carries no title.
 */
const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type MarkProps = { className?: string };

const box = (className: string) =>
  `text-ink w-full max-w-[200px] ${className}`;

/** Curiosity: a glass held over something, with a compass needle inside. */
export function MarkWhy({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={box(className)}>
      <g {...STROKE}>
        {/* lens */}
        <circle cx="52" cy="50" r="27" />
        {/* handle, deliberately overshooting the lens a touch */}
        <path d="M72 70 93 94" />
        <path d="M86 84 95 76" />
        {/* the needle: asking which way, not pointing */}
        <path d="M52 36 59 54 52 50 45 54Z" fill="#0069e0" stroke="#0069e0" />
        <path d="M52 64v3" />
        {/* three marks of noticing */}
        <path d="M18 28h6M24 22v6" />
        <path d="M96 34h5" />
        <path d="M14 66h4" />
      </g>
    </svg>
  );
}

/** Complexity made simple: a tangle resolving into one route, on a fold. */
export function MarkSimple({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={box(className)}>
      <g {...STROKE}>
        {/* the fold */}
        <path d="M14 30 44 20 76 32 106 22v66l-30 10-32-12-30 10z" />
        <path d="M44 20v66M76 32v66" />
        {/* tangle on the left, one clean line out of it on the right */}
        <path
          d="M26 62c6-9 1-13 7-15s7 9 13 6-3-11 4-12"
          stroke="#c2643a"
        />
        <path d="M50 41c14 2 20 14 34 16" stroke="#c2643a" />
        {/* where it arrives */}
        <path d="M78 52l8 5-7 6" stroke="#c2643a" />
        <circle cx="88" cy="58" r="3.4" fill="#c2643a" stroke="#c2643a" />
      </g>
    </svg>
  );
}

/** Craft: a grid, a rule with ticks, and one thing lined up on it. */
export function MarkDetails({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={box(className)}>
      <g {...STROKE}>
        {/* the grid, drawn lightly and not quite to the edges */}
        <g opacity="0.45">
          <path d="M26 24v62M48 22v66M70 24v62M92 26v58" />
          <path d="M22 44h74M20 66h78" />
        </g>
        {/* the rule */}
        <path d="M18 92h84v14H18z" />
        <path d="M32 92v7M46 92v10M60 92v7M74 92v10M88 92v7" />
        {/* the one element placed on it */}
        <path d="M48 44h22v22H48z" fill="#fff2be" stroke="currentColor" />
        {/* a small sparkle, for the bit that is just taste */}
        <path d="M86 32v10M81 37h10" stroke="#f0c020" />
      </g>
    </svg>
  );
}

/** Iteration: a pencil, a loop, and a rough shape becoming a resolved one. */
export function MarkRepeat({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={box(className)}>
      <g {...STROKE}>
        {/* the loop, open at the top so it reads as going round again */}
        <path d="M86 44a32 32 0 1 0 6 26" stroke="#ef5a22" />
        <path d="M78 36l9 9-10 7" stroke="#ef5a22" />
        {/* the pencil */}
        <path d="M44 78 70 52l9 9-26 26-12 3z" />
        <path d="M41 90l12-3M64 58l9 9" />
        {/* rough, then resolved */}
        <path d="M26 36c5-4 9 1 13-3" opacity="0.6" />
        <circle cx="34" cy="54" r="5" fill="#ef5a22" stroke="#ef5a22" />
      </g>
    </svg>
  );
}
