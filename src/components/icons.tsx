/**
 * CTA glyphs.
 *
 * Every button on the site shares one shape and one animation, which made
 * them read as interchangeable: an email, a case study and a PDF all looked
 * like the same control. The icon is what distinguishes them, so each one
 * describes what actually happens rather than decorating the label.
 *
 * All drawn on the same 24px grid at the same 1.8 stroke and sized in `em`,
 * so a glyph scales with its button's type instead of needing its own size.
 */
type IconProps = { className?: string };

const base = (className: string) =>
  `size-[1.05em] shrink-0 ${className}`;

const common = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Opens a document in a new tab. Used by the resume button. */
export function ExternalIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

/** Plays a recording. Used by the demo-video buttons on /fun. */
export function PlayIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      {/* Filled, because a hollow triangle at 1.05em reads as a chevron. */}
      <path d="M8 5.5v13l11-6.5z" fill="currentColor" strokeWidth={1.4} />
    </svg>
  );
}

/** Goes somewhere else on this site. */
export function ArrowRightIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

/** Opens a case study: forward and out, since it is a deeper page. */
export function ArrowUpRightIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

/** Starts an email. */
export function MailIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

/** Off to a profile on another service. */
export function LinkedInIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7.5 10.5V17" />
      <path d="M7.5 7.5v.01" />
      <path d="M11.5 17v-3.75a2.25 2.25 0 0 1 4.5 0V17" />
      <path d="M11.5 17v-6.5" />
    </svg>
  );
}

/**
 * Social marks, for the footer row.
 *
 * Drawn on the same 24px grid and the same 1.8 stroke as everything
 * above, rather than dropped in as the official filled brand logos. Five
 * filled logos in five brand colours next to this site's line glyphs
 * would read as a sticker sheet; stroked marks keep the footer in one
 * voice and let the tiles carry the colour.
 */
export function XIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      <path d="M4 4l16 16" />
      <path d="M20 4L4 20" />
    </svg>
  );
}

export function InstagramIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M16.9 7.1v.01" />
    </svg>
  );
}

/** Behance: the Be mark, reduced to its two stacked bowls and the bar. */
export function BehanceIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      <path d="M2 6.5h5.2a2.75 2.75 0 0 1 0 5.5H2z" />
      <path d="M2 12h5.6a2.9 2.9 0 0 1 0 5.8H2z" />
      <path d="M14.5 7.2h5.8" />
      <path d="M13.6 14.2h7.8a3.4 3.4 0 0 0-6.8-.6 3.4 3.4 0 0 0 6.1 2.4" />
    </svg>
  );
}

/** A paper plane, for the copy-the-address control. */
export function SendIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      <path d="M21.5 3.5L2.5 10.2l7.3 2.9 2.9 7.4z" />
      <path d="M21.5 3.5L9.8 13.1" />
    </svg>
  );
}

/** Confirmation after the address is copied. */
export function CheckIcon({ className = "" }: IconProps) {
  return (
    <svg {...common} className={base(className)}>
      <path d="M4.5 12.5l5 5 10-11" />
    </svg>
  );
}
