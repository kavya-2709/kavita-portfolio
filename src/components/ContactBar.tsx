import { useEffect, useRef, useState } from "react";
import { profile } from "../lib/content";
import {
  BehanceIcon,
  CheckIcon,
  InstagramIcon,
  LinkedInBrandIcon,
  SendIcon,
  XIcon,
} from "./icons";

/**
 * The footer's one row: the address on the left, the profiles on the
 * right.
 *
 * It replaces a pair of buttons that said "Email me" and "Connect on
 * LinkedIn". Those were the same control twice, and neither did the thing
 * people actually want from a footer address, which is to take a copy of
 * it without leaving the page and without a mail client opening over the
 * top of everything.
 *
 * So the address is a button, not a `mailto:`. Tapping it copies. The
 * label swaps to a confirmation for a moment and the live region
 * announces it, because a silent copy is indistinguishable from a dead
 * button.
 *
 * `mailto:` is still reachable: the address is also a real link in the
 * bar below this one, for anyone who does want their mail client.
 */

type Social = {
  name: string;
  href: string;
  Icon: typeof LinkedInBrandIcon;
  /** The platform's own colour, so each tile is recognisable at a glance. */
  tile: string;
};

export default function ContactBar() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  // A pending timer would otherwise fire into an unmounted component.
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      /**
       * Clipboard access is refused on an insecure origin and in some
       * embedded webviews. Selecting the address is the next best thing:
       * it puts the text under the reader's own copy shortcut instead of
       * failing silently.
       */
      const node = document.getElementById("contact-bar-email");
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  /**
   * Each platform's own colour, taken from its brand guidelines, with a
   * white glyph on top. Instagram has no single colour: its mark is the
   * published corner-to-corner gradient, so it gets that rather than a
   * flat pink approximation.
   */
  const socials: Social[] = [
    {
      name: "LinkedIn",
      href: profile.links.linkedin,
      Icon: LinkedInBrandIcon,
      tile: "#0a66c2",
    },
    { name: "X", href: profile.links.twitter, Icon: XIcon, tile: "#000000" },
    {
      name: "Instagram",
      href: profile.links.instagram,
      Icon: InstagramIcon,
      tile:
        "radial-gradient(circle at 28% 108%, #fdf497 0%, #fd5949 45%, #d6249f 62%, #285aeb 100%)",
    },
    {
      name: "Behance",
      href: profile.links.behance,
      Icon: BehanceIcon,
      tile: "#0057ff",
    },
    // A tile with no address would be a link to nowhere.
  ].filter((s) => Boolean(s.href));

  return (
    /**
     * Frosted rather than solid, because this now sits over the pond
     * rather than on white. An opaque bar would punch a grey rectangle
     * through the scene; letting the water show through keeps it reading
     * as something laid on the image. The hairline is what stops it
     * dissolving where the water is pale.
     */
    <div className="rounded-banner border-ink/[0.06] flex flex-col items-center justify-between gap-4 border bg-white/75 px-3 py-2 backdrop-blur-md sm:flex-row sm:gap-8 sm:px-6 sm:py-2.5">
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email address, ${profile.email}`}
        className="group/mail font-geist text-body text-ink hidden items-center gap-3 rounded-full transition-colors duration-300 sm:flex"
      >
        <span
          aria-hidden
          className="text-graphite group-hover/mail:text-ink flex transition-[transform,color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/mail:-translate-y-0.5"
        >
          {copied ? <CheckIcon /> : <SendIcon />}
        </span>
        <span id="contact-bar-email" className="group-hover/mail:underline">
          {copied ? "Copied to clipboard" : profile.email}
        </span>
      </button>

      {/* Announced once, when it changes, rather than on every render. */}
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>

      <ul className="flex items-center gap-2 sm:gap-2.5">
        {socials.map((s) => (
          <li key={s.name}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.name}
              title={s.name}
              /**
               * The lift on hover and focus is the whole animation. The
               * overshooting curve is what makes it read as a bounce
               * rather than a slide, and pressing puts it back down so a
               * tap feels like a press. The site's reduced-motion rule
               * flattens the duration, leaving the colour change.
               */
              style={{ background: s.tile }}
              className="text-paper-white flex size-9 items-center justify-center rounded-[11px] text-[0.95rem] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 focus-visible:-translate-y-1.5 active:translate-y-0 sm:size-11 sm:rounded-[14px] sm:text-[1.1rem]"
            >
              <s.Icon />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
