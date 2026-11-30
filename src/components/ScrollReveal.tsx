import {
  Children,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type ElementType,
  type ReactNode,
  type RefObject,
} from "react";

/**
 * Text that reveals itself word by word as you scroll through it.
 *
 * Same idea and the same props as React Bits' `ScrollReveal`, but driven
 * by a scroll listener and a rect instead of GSAP and ScrollTrigger. The
 * original pulled in gsap + ScrollTrigger, which cost 47kB gzipped — more
 * than half the entire entry bundle — to animate one sentence. The maths
 * underneath is scroll position to per-word opacity, which is a few lines
 * and a pattern this project already runs in three other places.
 *
 * What that swap keeps:
 *
 *  - The look. Easing curves, the blur ramp, the highlight sweep and the
 *    rise/flip/scale transforms are the original's, unchanged.
 *  - The props, so it stays drop-in. `rotationEnd` and `wordAnimationEnd`
 *    still take ScrollTrigger's `"<element edge> <viewport edge>"` form
 *    for the three edges that syntax uses most: `top`, `center`, `bottom`.
 *    The rest of ScrollTrigger's grammar (pixel and percentage offsets,
 *    `clamp()`, functions) is not implemented and would be ignored.
 *
 * What it drops: `smoothing`, which lagged the reveal behind the scroll
 * through GSAP's ticker. Nothing here uses it, and reintroducing a ticker
 * to support it would undo the point of the change.
 *
 * **Nothing is faded unless this is actually driving it.** The unread
 * state is written by the same code that lifts it, never by CSS, so a
 * reader whose browser this fails on gets the sentence at full strength.
 * That is not hypothetical: the GSAP version painted the faded state
 * during setup and left the line at 0.14 opacity, unreadable, anywhere
 * its ticker did not run.
 */

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** How much of the reveal one piece occupies, before the stagger spreads them. */
const SPAN = 0.5;
const RISE_MASK = "inset(-1em -1em -0.15em -1em)";

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);
const smooth = (value: number) => value * value * (3 - 2 * value);
const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);
const easeBack = (value: number, overshoot: number) => {
  const shifted = value - 1;
  return (
    1 +
    (overshoot + 1) * shifted * shifted * shifted +
    overshoot * shifted * shifted
  );
};
const glowAt = (t: number) =>
  t <= 0 || t >= 1
    ? 0
    : t < 0.35
      ? smooth(t / 0.35)
      : 1 - smooth((t - 0.35) / 0.65);

type Effect = "fade" | "rise" | "flip" | "scale";

type Look = {
  effect: Effect;
  masked: boolean;
  baseOpacity: number;
  blur: number;
  offset: number;
  highlightColor: string;
};

const paintPiece = (piece: HTMLElement, t: number, look: Look) => {
  let reveal = t;
  let fadeIn = t;
  let motion = "";
  if (look.effect === "rise") {
    reveal = easeOut(t);
    fadeIn = clamp01(reveal * 1.25);
    if (reveal < 1) {
      motion = look.masked
        ? `translateY(${((1 - reveal) * 100).toFixed(2)}%) translateY(${((1 - reveal) * 0.2).toFixed(3)}em)`
        : `translateY(${((1 - reveal) * 0.8).toFixed(3)}em)`;
    }
  } else if (look.effect === "flip") {
    reveal = easeBack(t, 1.2);
    fadeIn = clamp01(t * 2);
    if (t < 1) motion = `perspective(6em) rotateX(${((1 - reveal) * 90).toFixed(2)}deg)`;
  } else if (look.effect === "scale") {
    reveal = easeBack(t, 1.6);
    fadeIn = clamp01(t * 1.6);
    if (t < 1) motion = `scale(${(0.35 + 0.65 * reveal).toFixed(4)})`;
  }
  if (look.highlightColor) fadeIn = Math.max(fadeIn, clamp01(t / 0.35));
  const settle = clamp01(reveal);
  const lift = look.offset * (1 - settle);
  piece.style.opacity =
    t >= 1 ? "" : (look.baseOpacity + (1 - look.baseOpacity) * fadeIn).toFixed(3);
  piece.style.transform = [lift ? `translateY(${lift.toFixed(2)}px)` : "", motion]
    .filter(Boolean)
    .join(" ");
  piece.style.filter =
    look.blur && settle < 1 ? `blur(${(look.blur * (1 - settle)).toFixed(2)}px)` : "";
  if (look.highlightColor) {
    const glow = glowAt(t);
    piece.style.color =
      glow > 0.002
        ? `color-mix(in srgb, ${look.highlightColor} ${(glow * 100).toFixed(1)}%, currentColor)`
        : "";
  }
};

/**
 * ScrollTrigger's `"top bottom"` form, for the edges that syntax uses.
 *
 * Returns the document scroll position at which the element's edge meets
 * the viewport's. `"center center"` is the line reaching the middle of the
 * screen, `"bottom bottom"` its last line reaching the bottom, and so on.
 */
const edgeAt = (
  spec: string,
  rect: DOMRect,
  scrollTop: number,
  viewTop: number,
  viewHeight: number,
) => {
  const [elementEdge = "top", viewEdge = "bottom"] = spec.trim().split(/\s+/);
  const onElement =
    elementEdge === "bottom"
      ? rect.height
      : elementEdge === "center"
        ? rect.height / 2
        : 0;
  const onView =
    viewEdge === "top" ? 0 : viewEdge === "center" ? viewHeight / 2 : viewHeight;
  return scrollTop + (rect.top - viewTop) + onElement - onView;
};

export default function ScrollReveal({
  children,
  as: Tag = "h2",
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  baseOffset = 0,
  stagger = 0.05,
  splitBy = "words",
  effect = "fade",
  mode = "scrub",
  duration = 0.8,
  highlightColor = "",
  containerClassName = "",
  textClassName = "",
  rotationEnd = "bottom bottom",
  wordAnimationEnd = "bottom bottom",
}: {
  children: ReactNode;
  /** The element to render. The original is always an `h2`. */
  as?: ElementType;
  scrollContainerRef?: RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  baseOffset?: number;
  stagger?: number;
  splitBy?: "words" | "chars" | "lines";
  effect?: Effect;
  mode?: "scrub" | "enter";
  duration?: number;
  highlightColor?: string;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const text = useMemo(() => {
    const parts = Children.toArray(children);
    return parts.every((part) => typeof part === "string" || typeof part === "number")
      ? parts.join("")
      : null;
  }, [children]);

  const splitText = useMemo(() => {
    if (text === null) return null;
    // The whitespace stays a SIBLING of the inline-block spans. Put it
    // inside one and it is stripped, so every word renders flush against
    // the next.
    return text.split(/(\s+)/).map((word, index) =>
      word.trim() === "" ? (
        word
      ) : (
        <span className="scroll-reveal-word inline-block" key={index}>
          {splitBy === "chars" ? (
            Array.from(word).map((char, charIndex) => (
              <span className="scroll-reveal-piece inline-block" key={charIndex}>
                {char}
              </span>
            ))
          ) : (
            <span className="scroll-reveal-piece inline-block">{word}</span>
          )}
        </span>
      ),
    );
  }, [text, splitBy]);

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    const textEl = textRef.current;
    if (!el || !textEl) return;
    if (scrollContainerRef && !scrollContainerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scroller = scrollContainerRef?.current ?? null;
    const target: Window | HTMLElement = scroller ?? window;

    const wrappers = Array.from(
      el.querySelectorAll<HTMLElement>(".scroll-reveal-word"),
    );
    const pieces = wrappers.length
      ? Array.from(el.querySelectorAll<HTMLElement>(".scroll-reveal-piece"))
      : [textEl];

    const look: Look = {
      effect,
      masked: effect === "rise" && wrappers.length > 0,
      baseOpacity,
      blur: enableBlur ? blurStrength : 0,
      offset: baseOffset,
      highlightColor,
    };

    const order = pieces.map((_, index) => index);
    const last = pieces.map(() => -1);
    let count = pieces.length;
    const gap = Math.max(0, stagger);

    /** Groups words into rendered lines, for `splitBy="lines"`. */
    const measure = () => {
      if (splitBy !== "lines" || !wrappers.length) return;
      let line = -1;
      let top = -Infinity;
      wrappers.forEach((wrapper, index) => {
        const next = wrapper.offsetTop;
        if (Math.abs(next - top) > 2) {
          line += 1;
          top = next;
        }
        order[index] = line;
      });
      count = line + 1;
    };

    const total = () => SPAN + Math.max(0, count - 1) * gap;

    const paint = (progress: number) => {
      const at = progress * total();
      pieces.forEach((piece, index) => {
        const t = clamp01((at - order[index] * gap) / SPAN);
        if (t === last[index]) return;
        last[index] = t;
        paintPiece(piece, t, look);
      });
    };

    measure();
    pieces.forEach((piece) => {
      piece.style.willChange =
        pieces.length > 80
          ? ""
          : effect === "fade" && !baseOffset
            ? "opacity"
            : "opacity, transform";
      piece.style.transformOrigin = effect === "flip" ? "50% 100%" : "";
    });
    if (look.masked) {
      wrappers.forEach((wrapper) => {
        wrapper.style.clipPath = RISE_MASK;
      });
    }
    if (baseRotation) el.style.transformOrigin = "0% 50%";

    /**
     * Where the reveal starts and ends, in scroll position.
     *
     * Read fresh on every sync rather than cached. The block's place on
     * the page moves as lazy images above it load, and geometry measured
     * once at mount is the bug that has bitten this project twice.
     */
    const geometry = () => {
      const rect = el.getBoundingClientRect();
      const viewHeight = scroller ? scroller.clientHeight : window.innerHeight;
      const viewTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const scrollTop = scroller ? scroller.scrollTop : window.scrollY;
      const lead = 0.2 * Math.min(rect.height, viewHeight);
      // The original's start: the block's top, a touch above the fold.
      const from = scrollTop + (rect.top - viewTop) - (viewHeight - lead);
      return { rect, viewHeight, viewTop, scrollTop, from };
    };

    const progressOf = (spec: string) => {
      const { rect, viewHeight, viewTop, scrollTop, from } = geometry();
      const to = edgeAt(spec, rect, scrollTop, viewTop, viewHeight);
      if (to <= from) return 1;
      return clamp01((scrollTop - from) / (to - from));
    };

    /**
     * Run straight off the scroll event, with no animation frame in front
     * of it.
     *
     * Throttling to `requestAnimationFrame` is the usual reflex and it is
     * the wrong one here: a page the browser considers hidden parks rAF at
     * zero, so the reveal would freeze at whatever it was painted at on
     * mount, and a line that mounted below the fold would freeze faded.
     * The work this avoids is one rect read and at most a few style
     * writes, which is less than the frame bookkeeping would cost.
     */
    const sync = () => {
      paint(progressOf(wordAnimationEnd));
      if (baseRotation) {
        el.style.rotate = `${(baseRotation * (1 - progressOf(rotationEnd))).toFixed(3)}deg`;
      }
    };

    if (mode === "enter") {
      // Played once, the moment the block is reached, rather than tied to
      // the scroll. Still no ticker: one transition on the pieces and the
      // paint runs twice, at each end.
      let played = false;
      const play = () => {
        if (played) return;
        const { rect, viewHeight } = geometry();
        if (rect.top > viewHeight - 0.2 * Math.min(rect.height, viewHeight)) return;
        played = true;
        paint(0);
        pieces.forEach((piece, index) => {
          piece.style.transition = `opacity ${duration}s ease-out ${index * gap}s, transform ${duration}s ease-out ${index * gap}s, filter ${duration}s ease-out ${index * gap}s`;
        });
        if (baseRotation) {
          el.style.transition = `rotate ${Math.min(duration, 1.4)}s cubic-bezier(0.16,1,0.3,1)`;
        }
        // Flush the styles just written, so the transition has a state
        // to start from, then set the end state. The usual
        // `requestAnimationFrame` here would never fire in a hidden page
        // and would leave the text stuck at its faded start.
        void el.offsetWidth;
        paint(1);
        if (baseRotation) el.style.rotate = "0deg";
      };
      play();
      target.addEventListener("scroll", play, { passive: true });
      window.addEventListener("resize", play);
      return () => {
        target.removeEventListener("scroll", play);
        window.removeEventListener("resize", play);
        pieces.forEach((piece) => {
          piece.style.transition = "";
          piece.style.opacity = "";
          piece.style.transform = "";
          piece.style.transformOrigin = "";
          piece.style.filter = "";
          piece.style.color = "";
          piece.style.willChange = "";
        });
        el.style.transition = "";
        el.style.rotate = "";
        el.style.transformOrigin = "";
      };
    }

    sync();
    target.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measure();
            last.fill(-1);
            sync();
          })
        : null;
    resizeObserver?.observe(textEl);

    return () => {
      resizeObserver?.disconnect();
      target.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      pieces.forEach((piece) => {
        piece.style.opacity = "";
        piece.style.transform = "";
        piece.style.transformOrigin = "";
        piece.style.filter = "";
        piece.style.color = "";
        piece.style.willChange = "";
      });
      wrappers.forEach((wrapper) => {
        wrapper.style.clipPath = "";
      });
      el.style.rotate = "";
      el.style.transformOrigin = "";
    };
  }, [
    scrollContainerRef,
    text,
    splitBy,
    effect,
    mode,
    duration,
    highlightColor,
    enableBlur,
    baseOpacity,
    baseRotation,
    blurStrength,
    baseOffset,
    stagger,
    rotationEnd,
    wordAnimationEnd,
  ]);

  return (
    <Tag ref={containerRef} className={containerClassName} aria-label={text ?? undefined}>
      <span
        ref={textRef}
        className={`block ${textClassName}`}
        aria-hidden={text === null ? undefined : true}
      >
        {splitText ?? children}
      </span>
    </Tag>
  );
}
