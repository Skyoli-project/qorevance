import type { ReactNode } from "react";

/**
 * TwoColList — bold heading on the left (~1/3), description on the right (~2/3),
 * with a thin hairline rule beneath each row. No borders, no fills, no dots.
 */
export function TwoColList({ items }: { items: Array<[string, string]> }) {
  return (
    <ul className="mt-10 border-t border-border">
      {items.map(([title, body]) => (
        <li
          key={title}
          className="grid md:grid-cols-3 gap-4 md:gap-10 py-5 md:py-6 border-b border-border"
        >
          <div className="md:col-span-1">
            <h3 className="text-navy">{title}</h3>
          </div>
          <div className="md:col-span-2">
            <p className="text-muted-foreground text-[17px] leading-relaxed">{body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Timeline — vertical line down the left, small solid navy circle with the
 * step number, heading + description on the right.
 */
export function Timeline({
  items,
  numbered = true,
}: {
  items: Array<{ title?: string; body: string }>;
  numbered?: boolean;
}) {
  return (
    <ol className="mt-10 relative">
      <div
        aria-hidden
        className="absolute left-4 top-2 bottom-2 w-px bg-border"
      />
      {items.map((it, i) => (
        <li key={i} className="relative pl-14 pb-10 last:pb-0">
          <div className="absolute left-0 top-0 w-9 h-9 rounded-full bg-navy text-white flex items-center justify-center font-bold text-sm ring-4 ring-white">
            {numbered ? i + 1 : "•"}
          </div>
          {it.title && <h3 className="text-navy leading-tight">{it.title}</h3>}
          <p className={`text-muted-foreground text-[17px] leading-relaxed ${it.title ? "mt-2" : ""}`}>
            {it.body}
          </p>
        </li>
      ))}
    </ol>
  );
}

/**
 * EngagementTable — brochure-style comparison table.
 */
export function EngagementTable({
  rows,
}: {
  rows: Array<{ model: string; what: string; ideal: string }>;
}) {
  return (
    <div className="mt-10 overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            <th className="py-4 px-5 font-semibold text-sm uppercase tracking-wider w-1/4">Model</th>
            <th className="py-4 px-5 font-semibold text-sm uppercase tracking-wider w-1/2">What It Is</th>
            <th className="py-4 px-5 font-semibold text-sm uppercase tracking-wider w-1/4">Ideal For</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.model} className="border-b border-border align-top">
              <td className="py-3.5 px-5 font-semibold text-navy">{r.model}</td>
              <td className="py-3.5 px-5 text-muted-foreground">{r.what}</td>
              <td className="py-3.5 px-5 text-muted-foreground">{r.ideal}</td>
            </tr>
          ))}
        </tbody>
      </table>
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

/**
 * SectionDivider — thin hairline used between white sections in place of
 * alternating background fills.
 */
export function SectionDivider({ children }: { children?: ReactNode }) {
  return <div className="container-page"><div className="border-t border-border">{children}</div></div>;
}
