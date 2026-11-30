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
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Text that reveals itself word by word as you scroll through it.
 *
 * Ported from React Bits (`ScrollReveal`, JavaScript + CSS variant), with
 * four changes for this project:
 *
 *  - TypeScript, and the element is a prop. The original is always an
 *    `h2`; the line this is used on is a statement, not a section heading,
 *    and the page already has its headings.
 *  - No stylesheet. The two rules it shipped with are `display:inline-block`
 *    on the word and piece spans, which are Tailwind classes here, and a
 *    font size and margin this project sets through its own type roles.
 *  - The word-gaps stay **outside** the `inline-block` spans, which is how
 *    the original splits them and also this project's standing rule: put
 *    whitespace inside an inline-block and it is stripped, so every word
 *    renders flush against the next.
 *  - `prefers-reduced-motion` is the original's `matchMedia` gate, kept as
 *    is. It matters more than usual here: the faded state is written as an
 *    inline style by the effect itself, so when the effect does not run,
 *    nothing writes it and the text sits at full opacity. That is the
 *    right way round. A version of this that put the faded state in CSS
 *    and animated *out* of it would leave the text at 12% opacity for
 *    anyone it failed on, which is a thing that has already happened once
 *    on this site.
 */

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const SCRUB_SPAN = 0.5;
const RISE_MASK = "inset(-1em -1em -0.15em -1em)";

const clampToScroll = (position: string) =>
  typeof position === "string" && !position.startsWith("clamp(")
    ? `clamp(${position})`
    : position;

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
  piece.style.transform = [
    lift ? `translateY(${lift.toFixed(2)}px)` : "",
    motion,
  ]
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
  smoothing = 0,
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
  smoothing?: number;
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
    return parts.every(
      (part) => typeof part === "string" || typeof part === "number",
    )
      ? parts.join("")
      : null;
  }, [children]);

  const splitText = useMemo(() => {
    if (text === null) return null;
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

  // The original keeps a `mounted` state here, set in an effect, so that
  // the layout effect below re-runs once after hydration. This app is a
  // client-only SPA with no server render, so the layout effect already
  // runs after the first paint with the split text in place, and the flag
  // only bought an extra render.
  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    const textEl = textRef.current;
    if (!el || !textEl) return;
    if (scrollContainerRef && !scrollContainerRef.current) return;

    const scroller = scrollContainerRef?.current || window;
    const wrappers = Array.from(
      el.querySelectorAll<HTMLElement>(".scroll-reveal-word"),
    );
    const pieces = wrappers.length
      ? Array.from(el.querySelectorAll<HTMLElement>(".scroll-reveal-piece"))
      : [textEl];
    const viewportHeight = () =>
      scroller instanceof HTMLElement ? scroller.clientHeight : window.innerHeight;
    const scrub = smoothing > 0 ? smoothing : true;
    const span = mode === "enter" ? Math.max(0.05, duration) : SCRUB_SPAN;
    const gap = Math.max(0, stagger);
    const look: Look = {
      effect,
      masked: effect === "rise" && wrappers.length > 0,
      baseOpacity,
      blur: enableBlur ? blurStrength : 0,
      offset: baseOffset,
      highlightColor,
    };
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const order = pieces.map((_, index) => index);
      const last = pieces.map(() => -1);
      const state = { p: 0 };
      let count = pieces.length;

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

      const total = () => span + Math.max(0, count - 1) * gap;

      /**
       * Nothing is faded until the scroll driver has actually ticked.
       *
       * The original paints the unread state once during setup and then
       * relies on GSAP's ticker to lift it. Where that ticker does not run
       * the sentence is left at `baseOpacity` for good: measured here at
       * 0.14 across every scroll position, which is a sentence you cannot
       * read. A background tab, a hidden view, a low-power mode or a
       * ScrollTrigger that never attaches all land in the same place.
       *
       * Painting only from the driver's own callback inverts that. If the
       * driver never runs, no inline opacity is ever written and the text
       * sits at full strength, which is the state it should fail into.
       */
      let driven = false;

      const render = () => {
        driven = true;
        const at = state.p * total();
        pieces.forEach((piece, index) => {
          const t = clamp01((at - order[index] * gap) / span);
          if (t === last[index]) return;
          last[index] = t;
          paintPiece(piece, t, look);
        });
      };

      /** Clears any faded state, for when the driver goes away again. */
      const reset = () => {
        if (!driven) return;
        pieces.forEach((piece) => {
          piece.style.opacity = "";
          piece.style.transform = "";
          piece.style.filter = "";
          piece.style.color = "";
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
      // Deliberately no paint here. See `driven` above: the first paint is
      // the driver's, so text nothing is driving stays readable.

      if (mode === "enter") {
        let played = false;
        const play = () => {
          if (played) return;
          played = true;
          gsap.to(state, { p: 1, duration: total(), ease: "none", onUpdate: render });
          if (baseRotation)
            gsap.to(el, { rotate: 0, duration: Math.min(total(), 1.4), ease: "power3.out" });
        };
        const startAt = () => {
          const view = viewportHeight();
          const top =
            el.getBoundingClientRect().top -
            (scroller instanceof HTMLElement
              ? scroller.getBoundingClientRect().top +
                scroller.clientTop -
                scroller.scrollTop
              : -window.scrollY);
          const raw = top - view + 0.2 * Math.min(el.offsetHeight, view);
          return Math.min(raw, ScrollTrigger.maxScroll(scroller) - 1);
        };
        if (baseRotation) gsap.set(el, { transformOrigin: "0% 50%", rotate: baseRotation });
        ScrollTrigger.create({
          trigger: el,
          scroller,
          start: startAt,
          onEnter: play,
          onLeave: play,
          onRefresh: (self) => {
            if (self.progress > 0) play();
          },
        });
      } else {
        if (baseRotation) {
          gsap.fromTo(
            el,
            { transformOrigin: "0% 50%", rotate: baseRotation },
            {
              ease: "none",
              rotate: 0,
              scrollTrigger: {
                trigger: el,
                scroller,
                start: "top bottom",
                end: clampToScroll(rotationEnd),
                scrub,
              },
            },
          );
        }
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: el,
            scroller,
            start: () =>
              `top bottom-=${0.2 * Math.min(el.offsetHeight, viewportHeight())}`,
            end: clampToScroll(wordAnimationEnd),
            scrub,
          },
        });
      }

      const resizeObserver =
        splitBy === "lines" && typeof ResizeObserver !== "undefined"
          ? new ResizeObserver(() => {
              measure();
              last.fill(-1);
              render();
            })
          : null;
      resizeObserver?.observe(textEl);

      return () => {
        resizeObserver?.disconnect();
        reset();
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
      };
    });

    return () => mm.revert();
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
    smoothing,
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
