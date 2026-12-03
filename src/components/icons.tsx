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

/**
 * Brand marks, for the footer's social tiles.
 *
 * These are the platforms' own glyphs rather than the stroked
 * approximations that were here before. A drawn-from-scratch "Bē" or a
 * plain crossed X reads as a generic symbol; the real mark is recognised
 * before it is read, which is the entire job of an icon in a row of five.
 *
 * Filled, not stroked, so they need their own base: brand marks are solid
 * shapes and the 1.8 stroke the rest of the file uses would hollow them
 * out. Paths are the standard 24px ones, drawn in `currentColor` so each
 * tile's white glyph comes from its own text colour.
 */
const brand = {
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
};

export function XIcon({ className = "" }: IconProps) {
  return (
    <svg {...brand} className={base(className)}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zm-1.291 19.49h2.039L6.486 3.24H4.298z" />
    </svg>
  );
}

export function InstagramIcon({ className = "" }: IconProps) {
  return (
    <svg {...brand} className={base(className)}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export function BehanceIcon({ className = "" }: IconProps) {
  return (
    <svg {...brand} className={base(className)}>
      <path d="M7.799 5.698c.589 0 1.12.051 1.606.156.483.102.899.273 1.244.512.342.238.611.555.804.951.187.396.281.891.281 1.47 0 .674-.152 1.236-.46 1.684-.303.448-.755.814-1.35 1.1.816.232 1.426.641 1.826 1.227.403.588.607 1.293.607 2.12 0 .668-.13 1.247-.39 1.737a3.1 3.1 0 01-1.047 1.191c-.44.301-.94.524-1.502.665-.564.139-1.146.212-1.746.212H0V5.698h7.799zm-.449 5.011c.48 0 .878-.115 1.192-.341.312-.229.463-.6.463-1.112 0-.286-.051-.521-.152-.705a1.14 1.14 0 00-.414-.428 1.75 1.75 0 00-.596-.215 3.83 3.83 0 00-.701-.06H3.246v2.861h4.104zm.183 5.252c.291 0 .57-.28.835-.86.26-.57.49-.153.682-.29.195-.138.351-.323.464-.559.112-.236.168-.536.168-.896 0-.713-.2-1.222-.598-1.526-.398-.306-.927-.456-1.583-.456H3.246v3.787h4.287zM16.937 15.973c.44.433 1.072.65 1.896.65.593 0 1.104-.154 1.529-.46.428-.31.689-.63.788-.969h2.345c-.376 1.168-.951 2.002-1.728 2.504-.775.503-1.714.754-2.818.754-.767 0-1.459-.124-2.078-.37a4.345 4.345 0 01-1.571-1.054 4.73 4.73 0 01-.995-1.634 6.01 6.01 0 01-.348-2.081c0-.742.119-1.431.359-2.07a4.838 4.838 0 011.021-1.651 4.73 4.73 0 011.578-1.097 5.09 5.09 0 012.034-.4c.828 0 1.551.161 2.169.482.617.321 1.125.753 1.521 1.294.398.542.684 1.159.858 1.851.174.692.236 1.415.188 2.17h-6.874c0 .789.219 1.479.659 1.894l-.533-.813zm3.359-4.724c-.35-.384-.936-.595-1.645-.595-.463 0-.848.079-1.154.236-.307.157-.553.351-.74.579a2.05 2.05 0 00-.389.729 3.29 3.29 0 00-.13.686h4.695c-.069-.733-.287-1.251-.637-1.635zM22.57 6.235h-5.82v1.42h5.82v-1.42z" />
    </svg>
  );
}

export function LinkedInBrandIcon({ className = "" }: IconProps) {
  return (
    <svg {...brand} className={base(className)}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
