export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="58"
        height="64"
        viewBox="0 0 38 42"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M19 2 L34 11 L34 31 L19 40 L4 31 L4 11 Z"
          fill="#0C2B4E"
        />
        <line x1="12" y1="16" x2="26" y2="16" stroke="#2E8FE0" strokeWidth="1.2" />
        <line x1="12" y1="16" x2="19" y2="28" stroke="#2E8FE0" strokeWidth="1.2" />
        <line x1="26" y1="16" x2="19" y2="28" stroke="#2E8FE0" strokeWidth="1.2" />
        <circle cx="12" cy="16" r="2.4" fill="#2E8FE0" />
        <circle cx="26" cy="16" r="2.4" fill="#2E8FE0" />
        <circle cx="19" cy="28" r="2.4" fill="#2E8FE0" />
      </svg>
      <div className="leading-none">
        <div className="text-3xl font-extrabold tracking-tight">
          <span className="text-navy">Qore</span>
          <span aria-hidden="true">&nbsp;</span>
          <span className="text-cyan-brand">Hire</span>
        </div>

        <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60">
          IT Staffing &amp; Recruiting
        </div>
      </div>
    </div>
  );
}
