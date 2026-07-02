import type { ReactNode } from "react";

/**
 * TwoColList — simple responsive grid of title + body. No hairlines, no dots.
 */
export function TwoColList({ items }: { items: Array<[string, string]> }) {
  return (
    <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
      {items.map(([title, body]) => (
        <div key={title}>
          <h3 className="text-navy text-lg">{title}</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed">{body}</p>
        </div>
      ))}
    </div>
  );
}

/**
 * Timeline — clean numbered steps in a horizontal grid. No vertical rail.
 */
export function Timeline({
  items,
  numbered = true,
}: {
  items: Array<{ title?: string; body: string }>;
  numbered?: boolean;
}) {
  return (
    <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <div key={i}>
          {numbered && (
            <div className="text-sm font-bold tracking-widest text-cyan-brand">
              {String(i + 1).padStart(2, "0")}
            </div>
          )}
          {it.title && (
            <h3 className={`text-navy text-lg ${numbered ? "mt-3" : ""}`}>{it.title}</h3>
          )}
          <p className={`text-muted-foreground leading-relaxed ${it.title || numbered ? "mt-3" : ""}`}>
            {it.body}
          </p>
        </div>
      ))}
    </div>
  );
}

/**
 * EngagementTable — simple card grid, not a brochure table.
 */
export function EngagementTable({
  rows,
}: {
  rows: Array<{ model: string; what: string; ideal: string }>;
}) {
  return (
    <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {rows.map((r) => (
        <div key={r.model}>
          <h3 className="text-navy text-lg">{r.model}</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed">{r.what}</p>
          <p className="mt-4 text-sm text-ink/80">
            <span className="font-semibold text-navy">Ideal for:</span> {r.ideal}
          </p>
        </div>
      ))}
    </div>
  );
}

/**
 * PullQuote — large serif pull quote with small-caps attribution.
 */
export function PullQuote({
  quote,
  attribution,
}: {
  quote: string;
  attribution: string;
}) {
  return (
    <figure className="max-w-3xl mx-auto text-center">
      <blockquote
        className="text-2xl md:text-3xl leading-snug text-navy"
        style={{ fontFamily: "var(--font-serif)", fontWeight: 400, letterSpacing: "-0.01em" }}
      >
        <span className="text-cyan-brand">“</span>
        {quote}
        <span className="text-cyan-brand">”</span>
      </blockquote>
      <figcaption
        className="mt-6 text-xs font-semibold text-ink"
        style={{ textTransform: "uppercase", letterSpacing: "0.18em" }}
      >
        {attribution}
      </figcaption>
    </figure>
  );
}

export function SectionDivider({ children }: { children?: ReactNode }) {
  return <div className="container-page"><div className="border-t border-border">{children}</div></div>;
}
