import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets scroll on route change.
 *
 * A per-page `useEffect` wasn't enough — it fires before layout settles and
 * the browser then restores the previous offset, landing you mid-page.
 * useLayoutEffect runs before paint, and disabling the browser's own scroll
 * restoration stops it fighting us back.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    /**
     * A hash wins over the reset.
     *
     * Now that Work is an anchor into the homepage rather than a page,
     * `/#work` has to land on the section. Without this the reset below
     * fires on arrival and drops the reader at the top of the hero
     * instead, which looks like the link not working.
     *
     * `hash` is in the dependencies as well as `pathname`, because
     * clicking Work while already on the homepage changes only the hash
     * and would otherwise not re-run.
     */
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        // Same reason as below: the stylesheet's smooth scrolling would
        // turn this into an animation the next layout pass cancels.
        target.scrollIntoView({ behavior: "instant", block: "start" });
        return;
      }
    }

    // `behavior: instant` is required: the stylesheet sets
    // `html { scroll-behavior: smooth }`, which turns this into an animation.
    // The incoming route then changes the page height mid-flight and cancels
    // it, leaving you stranded at the old offset.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
