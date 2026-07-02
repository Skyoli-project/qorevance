import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C20.4 8.75 21 11.1 21 14.05V21h-4v-6.2c0-1.48-.03-3.38-2.06-3.38-2.06 0-2.38 1.6-2.38 3.27V21H9z"/>
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
      <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.79l-5.32-6.96L4.3 22H1.04l8.04-9.18L1.5 2h6.96l4.81 6.37L18.244 2zm-2.38 18h1.88L7.24 4H5.26l10.6 16z"/>
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.25-1.55 1.6-1.55h1.7V4.3c-.3 0-1.3-.13-2.5-.13-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4V14h2.7v8z"/>
    </svg>
  );
}

const socials = [
  { label: "LinkedIn", Icon: LinkedInIcon },
  { label: "X", Icon: XIcon },
  { label: "Facebook", Icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white mt-24">
      <div className="container-page py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="bg-white inline-block rounded-md px-3 py-2">
            <Logo />
          </div>
          <p className="mt-4 text-sm text-white/80 max-w-xs">
            Connecting U.S. businesses with technology talent that actually fits.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map(({ label, Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-md border border-white/25 flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="text-white/80 hover:text-white">About</Link></li>
            <li><Link to="/services" className="text-white/80 hover:text-white">Services</Link></li>
            <li><Link to="/faq" className="text-white/80 hover:text-white">FAQ</Link></li>
            <li><Link to="/contact" className="text-white/80 hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider">For Employers</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/employers" className="text-white/80 hover:text-white">Submit a Job</Link></li>
            <li><Link to="/services" className="text-white/80 hover:text-white">Direct Hire</Link></li>
            <li><Link to="/services" className="text-white/80 hover:text-white">Contract Staffing</Link></li>
            <li><Link to="/services" className="text-white/80 hover:text-white">Managed Staffing</Link></li>
          </ul>
        </div>


        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider">For Job Seekers</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/job-seekers" className="text-white/80 hover:text-white">Browse Jobs</Link></li>
            <li><Link to="/job-seekers" className="text-white/80 hover:text-white">Submit Resume</Link></li>
            <li><Link to="/job-seekers" className="text-white/80 hover:text-white">Career Resources</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page py-5 flex flex-col md:flex-row md:items-center gap-3 text-sm text-white/80">
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <a href="tel:+18005550100" className="hover:text-white">(800) 555-0100</a>
            <a href="mailto:info@qorehire.com" className="hover:text-white">info@qorehire.com</a>
            <span>United States, nationwide remote and onsite placements.</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-white/70">
          <p>Qore Hire, 2026. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
          </div>

        </div>
      </div>
    </footer>
  );
}
