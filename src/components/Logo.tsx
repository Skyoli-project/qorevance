export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="h-10 w-10 shrink-0 sm:h-11 sm:w-11 lg:h-12 lg:w-12"
      >
        <rect width="48" height="48" rx="7" fill="var(--deep)" />
        <rect x="4.5" y="4.5" width="39" height="39" rx="4" stroke="var(--cyan-brand)" strokeWidth="1.1" />
        <text
          x="24"
          y="31"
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
        <div className="mt-2 text-[9px] font-medium uppercase tracking-[0.25em] text-muted-foreground sm:text-[10px] sm:tracking-[0.3em] lg:tracking-[0.43em]">IT Staffing &amp; Recruiting</div>
      </div>
    </div>
  );
}
