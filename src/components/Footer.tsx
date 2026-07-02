import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-navy text-white mt-10">
      <div className="container-page py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="bg-white inline-block rounded-md px-3 py-2">
            <Logo />
          </div>
          <p className="mt-4 text-sm text-white/80 max-w-xs">
            Connecting U.S. businesses with technology talent that actually fits.
          </p>
          <div className="mt-5 text-sm text-white/80">
            <a href="mailto:info@qorehire.com" className="hover:text-white">info@qorehire.com</a>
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
            <li><Link to="/job-seekers" className="text-white/80 hover:text-white">Submit Your Resume</Link></li>
            <li><Link to="/job-seekers" className="text-white/80 hover:text-white">Career Resources</Link></li>
            <li><Link to="/faq" className="text-white/80 hover:text-white">Candidate FAQ</Link></li>
            <li><Link to="/contact" className="text-white/80 hover:text-white">Talk to a Recruiter</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-white/70">
          <p>Qore Hire, 2026. All rights reserved. United States.</p>

          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
