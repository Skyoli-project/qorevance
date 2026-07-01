import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "./Logo";

const navLinks = [
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/employers", label: "For Employers" },
  { to: "/job-seekers", label: "For Job Seekers" },
  { to: "/insights", label: "Insights" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;


export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
      <div className="container-page flex items-center justify-between h-16">
        <Link to="/" className="shrink-0" aria-label="Qore Hire home">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-ink hover:text-cyan-brand transition-colors"
              activeProps={{ className: "text-cyan-brand" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+18005550100"
            className="text-sm font-medium text-ink hover:text-cyan-brand"
          >
            (800) 555-0100
          </a>
          <Link
            to="/employers"
            className="btn-outline text-sm hover:bg-fog"
          >
            Submit a Job
          </Link>
          <Link
            to="/contact"
            className="btn-primary text-sm hover:bg-[#0a2340]"
          >
            Find Talent
          </Link>
        </div>


        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 text-navy"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <nav className="container-page py-4 flex flex-col gap-3" aria-label="Mobile">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-ink"
                activeProps={{ className: "text-cyan-brand" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Link to="/employers" onClick={() => setOpen(false)} className="btn-outline text-sm flex-1 hover:bg-fog">
                Submit a Job
              </Link>
              <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary text-sm flex-1 hover:bg-[#0a2340]">
                Find Talent
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
