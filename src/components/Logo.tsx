export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="shrink-0">
        <circle cx="24" cy="24" r="23" fill="var(--deep)" />
        <circle cx="24" cy="24" r="18.4" stroke="var(--cyan-brand)" strokeWidth="1.1" />
        <text
          x="24"
          y="30.8"
          textAnchor="middle"
          fontFamily="Roboto, 'Helvetica Neue', Arial, sans-serif"
          fontWeight="700"
          fontSize="19"
          letterSpacing="0.6"
          fill="var(--primary-foreground)"
        >
          CG
        </text>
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
