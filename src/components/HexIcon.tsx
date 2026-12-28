import type { ReactNode } from "react";

/**
 * HexIcon — custom brand icon system.
 * A shared hexagon outline in navy (matching the logo mark) wraps a simple
 * two-color line glyph in cyan. Not a stock icon set.
 */
export function HexIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <polygon
        points="20,4 34,12 34,28 20,36 6,28 6,12"
        fill="none"
        stroke="var(--cyan-brand)"
        strokeWidth="1.5"
      />
      {children}
    </svg>
  );
}

export type GlyphKey =
  | "software"
  | "cloud"
  | "data"
  | "security"
  | "erp"
  | "infra"
  | "qa"
  | "pm"
  | "emerging"
  | "ba"
  | "healthcare"
  | "finance"
  | "retail"
  | "saas"
  | "manufacturing"
  | "government";

export function Glyph({ name }: { name: GlyphKey }) {
  const s = "var(--cyan-brand)";
  switch (name) {
    case "software":
      return (
        <path
          d="M16,15 L11,20 L16,25 M24,15 L29,20 L24,25"
          fill="none"
          stroke={s}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "cloud":
      return (
        <>
          <line x1="12" y1="15" x2="28" y2="15" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="20" x2="24" y2="20" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="25" x2="20" y2="25" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case "data":
      return (
        <>
          <rect x="12" y="19" width="4" height="8" fill={s} />
          <rect x="18" y="15" width="4" height="12" fill={s} />
          <rect x="24" y="11" width="4" height="16" fill={s} />
        </>
      );
    case "security":
      return (
        <>
          <rect x="14" y="14" width="12" height="12" transform="rotate(45 20 20)" fill="none" stroke={s} strokeWidth="1.5" />
          <circle cx="20" cy="20" r="1.6" fill={s} />
        </>
      );
    case "erp":
      return (
        <>
          <rect x="13" y="13" width="6" height="6" fill="none" stroke={s} strokeWidth="1.5" />
          <rect x="21" y="13" width="6" height="6" fill="none" stroke={s} strokeWidth="1.5" />
          <rect x="13" y="21" width="6" height="6" fill="none" stroke={s} strokeWidth="1.5" />
          <rect x="21" y="21" width="6" height="6" fill="none" stroke={s} strokeWidth="1.5" />
        </>
      );
    case "infra":
      return (
        <>
          <rect x="12" y="12" width="16" height="5" fill="none" stroke={s} strokeWidth="1.5" />
          <rect x="12" y="18.5" width="16" height="5" fill="none" stroke={s} strokeWidth="1.5" />
          <rect x="12" y="25" width="16" height="5" fill="none" stroke={s} strokeWidth="1.5" />
        </>
      );
    case "qa":
      return (
        <path
          d="M13,20 L18,25 L28,14"
          fill="none"
          stroke={s}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "pm":
      return (
        <>
          <circle cx="13" cy="26" r="1.8" fill={s} />
          <circle cx="20" cy="18" r="1.8" fill={s} />
          <circle cx="27" cy="22" r="1.8" fill={s} />
          <path d="M13,26 L20,18 L27,22" fill="none" stroke={s} strokeWidth="1.3" />
        </>
      );
    case "emerging":
      return (
        <>
          <line x1="20" y1="11" x2="20" y2="17" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="20" y1="23" x2="20" y2="29" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="11" y1="20" x2="17" y2="20" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="23" y1="20" x2="29" y2="20" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case "ba":
      return (
        <>
          <path
            d="M12,26 L18,18 L23,22 L29,13"
            fill="none"
            stroke={s}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="13" r="1.8" fill={s} />
        </>
      );
    // Industries — same visual language, abstract variants.
    case "healthcare":
      return (
        <>
          <line x1="20" y1="12" x2="20" y2="28" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="20" x2="28" y2="20" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case "finance":
      return (
        <>
          <line x1="12" y1="26" x2="28" y2="26" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14" y1="26" x2="14" y2="20" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="20" y1="26" x2="20" y2="16" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="26" y1="26" x2="26" y2="12" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case "retail":
      return (
        <>
          <path d="M12,15 L28,15 L26,27 L14,27 Z" fill="none" stroke={s} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M16,15 C16,12 18,11 20,11 C22,11 24,12 24,15" fill="none" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case "saas":
      return (
        <>
          <rect x="12" y="13" width="16" height="11" fill="none" stroke={s} strokeWidth="1.5" />
          <line x1="16" y1="28" x2="24" y2="28" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case "manufacturing":
      return (
        <>
          <path d="M12,27 L12,18 L18,22 L18,18 L24,22 L24,18 L28,20 L28,27 Z" fill="none" stroke={s} strokeWidth="1.5" strokeLinejoin="round" />
        </>
      );
    case "government":
      return (
        <>
          <polygon points="20,11 29,17 11,17" fill="none" stroke={s} strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="13" y1="20" x2="13" y2="26" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="20" y1="20" x2="20" y2="26" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="27" y1="20" x2="27" y2="26" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="11" y1="28" x2="29" y2="28" stroke={s} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
  }
}

export type IconItem = {
  glyph: GlyphKey;
  label: string;
  description: string;
};

export type IconGroup = {
  category: string;
  items: IconItem[];
};

/**
 * IconGrid — renders grouped specialty/industry lists with the custom
 * hexagon icon system. No borders, no card backgrounds.
 */
export function IconGrid({ groups }: { groups: IconGroup[] }) {
  return (
    <div className="mt-10 space-y-10">
      {groups.map((g) => (
        <div key={g.category}>
          <div
            className="text-xs font-semibold text-cyan-brand mb-7 text-center"
            style={{ textTransform: "uppercase", letterSpacing: "0.18em" }}
          >
            {g.category}
          </div>

          <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            {g.items.map((it) => (
              <div key={it.label} className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center">
                  <HexIcon>
                    <Glyph name={it.glyph} />
                  </HexIcon>
                </div>
                <h3 className="mt-5 text-base text-navy">{it.label}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground max-w-sm">
                  {it.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      ))}
    </div>
  );
}
