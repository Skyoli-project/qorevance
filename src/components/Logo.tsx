export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="43" height="48" viewBox="0 0 38 42" fill="none" aria-hidden="true" className="shrink-0">
        <path d="M19 2 L34 11 L34 31 L19 40 L4 31 L4 11 Z" stroke="var(--cyan-brand)" strokeWidth="1.7" />
        <path d="M12 16H26L19 28L12 16Z" stroke="var(--cyan-brand)" strokeWidth="1.2" />
        <circle cx="12" cy="16" r="2.4" fill="var(--cyan-brand)" />
        <circle cx="26" cy="16" r="2.4" fill="var(--cyan-brand)" />
        <circle cx="19" cy="28" r="2.4" fill="var(--cyan-brand)" />
      </svg>
      <div className="leading-none">
        <div className="text-[22px] sm:text-[26px] lg:text-[30px] font-bold tracking-tight text-foreground whitespace-nowrap">
          Core<span className="text-cyan-brand">vance</span>
          <span className="ml-1.5 font-semibold">Global</span>
        </div>
        <div className="mt-2 text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground">IT Staffing &amp; Recruiting</div>
      </div>
    </div>
  );
}
