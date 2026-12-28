import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer bg-fog text-foreground border-t border-border">
      <div className="container-page py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="inline-block">
            <Logo />
          </div>
          <p className="mt-4 text-sm text-foreground/80 max-w-xs">
            IT recruiting for the teams you’re building and the career you’re shaping. United States.
          </p>
          <div className="mt-5 text-sm text-foreground/80">
            <a href="mailto:info@corevanceglobal.com" className="hover:text-foreground">info@corevanceglobal.com</a>
          </div>

        </div>

        <div>
          <h2 className="text-foreground font-semibold text-sm uppercase tracking-wider">Company</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="text-foreground/80 hover:text-foreground">About</Link></li>
            <li><Link to="/services" className="text-foreground/80 hover:text-foreground">Services</Link></li>
            <li><Link to="/faq" className="text-foreground/80 hover:text-foreground">FAQ</Link></li>
            <li><Link to="/contact" className="text-foreground/80 hover:text-foreground">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-foreground font-semibold text-sm uppercase tracking-wider">For Employers</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/employers" className="text-foreground/80 hover:text-foreground">Submit a Job</Link></li>
            <li><Link to="/services" className="text-foreground/80 hover:text-foreground">Direct Hire</Link></li>
            <li><Link to="/services" className="text-foreground/80 hover:text-foreground">Contract Staffing</Link></li>
            <li><Link to="/services" className="text-foreground/80 hover:text-foreground">Managed Staffing</Link></li>
          </ul>
        </div>


        <div>
          <h2 className="text-foreground font-semibold text-sm uppercase tracking-wider">For Job Seekers</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/job-seekers" className="text-foreground/80 hover:text-foreground">Submit Your Resume</Link></li>
            <li><Link to="/job-seekers" className="text-foreground/80 hover:text-foreground">Recruiting Support</Link></li>
            <li><Link to="/faq" className="text-foreground/80 hover:text-foreground">Candidate FAQ</Link></li>
            <li><Link to="/contact" className="text-foreground/80 hover:text-foreground">Talk to a Recruiter</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-foreground/15">
        <div className="container-page py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-foreground/70">
          <p>Corevance Global, 2026. All rights reserved. United States.</p>

          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-foreground">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
