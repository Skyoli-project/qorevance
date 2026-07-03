import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { IconGrid, type IconGroup } from "@/components/HexIcon";
import heroTeam from "@/assets/hero-team.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IT Staffing Agency and Tech Recruiting Firm | Qore Hire" },
      {
        name: "description",
        content:
          "Qore Hire is a U.S. IT staffing and recruiting agency placing software, data, cloud, and AI talent through contract, contract to hire, and direct hire.",
      },
      { property: "og:title", content: "IT Staffing Agency and Tech Recruiting Firm | Qore Hire" },
      {
        property: "og:description",
        content:
          "U.S. IT staffing and recruiting. Software, data, cloud, and AI talent through contract, contract to hire, and direct hire.",
      },
      { property: "og:url", content: "https://qorehire.com/" },
      { name: "twitter:title", content: "IT Staffing Agency and Tech Recruiting Firm | Qore Hire" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/" }],
  }),
  component: Home,
});

const services = [
  {
    title: "Contract Staffing",
    body: "Skilled technology professionals on a defined engagement, ready to contribute from week one.",
  },
  {
    title: "Contract to Hire",
    body: "Work with a candidate on contract first, then convert to a permanent employee when it clicks.",
  },
  {
    title: "Direct Hire",
    body: "A full-cycle search that delivers a candidate ready for a permanent offer.",
  },
  {
    title: "Managed Staffing",
    body: "Sourcing, onboarding, and oversight across multiple roles or a full new function.",
  },
];

const why = [
  {
    title: "Specialist Recruiters",
    body: "Every search is led by a recruiter who works only in technology roles and understands your stack.",
  },
  {
    title: "A Real Pipeline",
    body: "We keep an active bench of vetted professionals so most searches begin with candidates already in hand.",
  },
  {
    title: "Shortlists in a Week",
    body: "Sourcing and screening happen in parallel. Most clients see a shortlist within their first week.",
  },

  {
    title: "One Point of Contact",
    body: "One account manager who learns your stack and your standards, not a rotating cast of recruiters.",
  },
  {
    title: "Placements That Last",
    body: "We optimize for twelve-month retention with a replacement guarantee built into every agreement.",
  },
];

const roleGroups: IconGroup[] = [
  {
    category: "Engineering",
    items: [
      { glyph: "software", label: "Software Development", description: "Full stack, front end, back end, and mobile engineers working across React, Node, Python, .NET, Java, Go, iOS, and Android, from greenfield builds to legacy modernization." },
      { glyph: "cloud", label: "Cloud and DevOps", description: "AWS, Azure, and GCP engineers and architects who own infrastructure end to end: Terraform, Kubernetes, CI/CD pipelines, observability, and the pages that come in at 2 a.m." },
      { glyph: "emerging", label: "Emerging Technology", description: "Blockchain, IoT, and AR/VR practitioners with production experience, not weekend project resumes. A smaller but active bench for specialized initiatives." },
    ],
  },
  {
    category: "Data and Security",
    items: [
      { glyph: "data", label: "Data, AI and ML", description: "Data engineers, analytics engineers, and ML engineers who have taken models past prototype, into production, with monitoring, retraining, and cost controls behind them." },
      { glyph: "security", label: "Cybersecurity", description: "SOC analysts, security engineers, cloud security specialists, and GRC leads who can harden systems and defend them without stalling the roadmap." },
      { glyph: "erp", label: "ERP and Enterprise Apps", description: "Functional and technical consultants across SAP, Oracle, Workday, and Salesforce, for implementations, upgrades, and long-running support." },
    ],
  },
  {
    category: "Delivery and Operations",
    items: [
      { glyph: "infra", label: "Infrastructure and Networking", description: "Systems administrators, network engineers, and site reliability engineers who keep the platform running quietly, the way it is supposed to." },
      { glyph: "qa", label: "Quality Assurance", description: "Manual, automation, and performance test engineers experienced with Selenium, Cypress, Playwright, and load testing at production scale." },
      { glyph: "pm", label: "Project and Program Management", description: "Technical PMs, Scrum Masters, and delivery leads who bring structure to complex initiatives without drowning teams in ceremony." },
      { glyph: "ba", label: "Business Analysis", description: "Business and systems analysts who translate stakeholder needs into requirements engineering teams can actually build against." },
    ],
  },
];


const steps = [
  { n: "01", title: "Intake", body: "A working session on the role, the team, the stack, and what success looks like in the first ninety days." },
  { n: "02", title: "Source and Screen", body: "Specialist recruiters run a targeted search and technically screen every candidate before you see a resume." },
  { n: "03", title: "Shortlist and Support", body: "You get a small, curated shortlist. We coordinate interviews, references, offer, and onboarding." },
];

function Home() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-fog border-b border-border">
        <div className="container-page py-10 md:py-14 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            
            <h1>
              Technology talent, delivered with the rigor an enterprise hiring team expects.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Qore Hire places software engineers, cloud specialists, data professionals, and cybersecurity talent with companies across the United States. Every candidate is technically screened before you see a resume.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary hover:bg-[#0a2340]">Request Talent</Link>
              <Link to="/job-seekers" className="btn-outline hover:bg-white">Submit a Resume</Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded overflow-hidden shadow-md ring-1 ring-navy/10">
              <img
                src={heroTeam}
                alt="Technology team collaborating in a modern office"
                width={1280}
                height={1600}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/45 via-transparent to-cyan-brand/15 mix-blend-multiply" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 bg-white">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2>Our Services</h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Four ways to bring on technology talent, matched to the outcome you need.
            </p>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title}>
                <h3 className="text-navy text-lg">{s.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link to="/services" className="font-medium text-navy underline underline-offset-4">
              View all services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Qore Hire */}
      <section className="py-12 bg-fog border-t border-border">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2>Why Companies Choose Qore Hire</h2>
            <p className="mt-4 text-muted-foreground text-lg">
              A specialist IT staffing partner built for the roles a generalist recruiter cannot fill.
            </p>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {why.map((w) => (
              <div key={w.title}>
                <h3 className="text-navy text-lg">{w.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* People */}
      <section className="py-12 bg-white border-t border-border">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2>The People Behind the Placements</h2>
            <p className="mt-4 text-muted-foreground text-lg">
              We recruit the way we would want to be recruited: directly, honestly, and with a clear understanding of the work.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <figure className="relative aspect-[4/3] rounded overflow-hidden shadow-sm ring-1 ring-navy/10">
              <img
                src="https://images.unsplash.com/photo-1774600134168-b9ebd714e4e1?auto=format&fit=crop&w=800&q=80"
                alt="Team collaborating on laptops in a modern office"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </figure>
            <figure className="relative aspect-[4/3] rounded overflow-hidden shadow-sm ring-1 ring-navy/10">
              <img
                src="https://images.unsplash.com/photo-1758873269117-d5845126928a?auto=format&fit=crop&w=800&q=80"
                alt="Team reviewing plans around a whiteboard"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </figure>
            <figure className="relative aspect-[4/3] rounded overflow-hidden shadow-sm ring-1 ring-navy/10">
              <img
                src="https://images.unsplash.com/photo-1758691737003-2edd1be8b891?auto=format&fit=crop&w=800&q=80"
                alt="Two colleagues working together on a laptop"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-12 bg-white border-t border-border">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2>Practice Areas</h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Nine technology practices, each led by recruiters who work those roles full time.
            </p>
          </div>
          <IconGrid groups={roleGroups} />
        </div>
      </section>

      {/* Process */}
      <section className="py-12 bg-fog border-t border-border">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2>How We Work</h2>
            <p className="mt-4 text-muted-foreground text-lg">
              A defined, three-stage delivery process. You always know where the search stands.
            </p>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n}>
                <h3 className="text-navy text-lg">{s.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-navy text-white py-14">
        <div className="container-page grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-white">Ready to hire, or ready to get hired?</h2>
            <p className="mt-3 text-white/80 max-w-2xl">
              Tell us about the role or the career move. A specialist will follow up within one business day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary bg-cyan-brand border-cyan-brand hover:bg-white hover:text-navy">
              Talk to Us
            </Link>
            <Link to="/job-seekers" className="btn-outline border-white text-white hover:bg-white hover:text-navy">
              View Careers
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}


