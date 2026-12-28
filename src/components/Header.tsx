import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Logo } from "./Logo";

const navLinks = [
  { to: "/services", label: "Services" },
  { to: "/employers", label: "For Employers" },
  { to: "/job-seekers", label: "For Job Seekers" },
  
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;


export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="container-page flex items-center justify-between gap-5 h-20 md:h-24">
        <Link to="/" className="shrink-0" aria-label="Corevance Global home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden xl:flex items-center gap-6" aria-label="Primary">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-ink hover:text-cyan-brand transition-colors"
              activeProps={{ className: "text-cyan-brand" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/employers"
            className="btn-outline text-sm hover:bg-fog"
          >
            Submit a Job
          </Link>
          <Link
            to="/contact"
            className="btn-primary text-sm hover:bg-primary/85"
          >
            Let’s Talk
          </Link>
        </div>



        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="xl:hidden shrink-0 min-h-11 min-w-11 flex items-center justify-center text-navy"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-navigation" className="xl:hidden max-h-[calc(100dvh_-_6rem)] overflow-y-auto border-t border-border bg-background">
          <nav className="container-page py-4 flex flex-col gap-3" aria-label="Mobile">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-base font-medium text-ink"
                activeProps={{ className: "text-cyan-brand" }}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Link to="/employers" onClick={() => setOpen(false)} className="btn-outline text-sm flex-1 hover:bg-fog">
                Submit a Job
              </Link>
              <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary text-sm flex-1 hover:bg-primary/85">
                Let’s Talk
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
