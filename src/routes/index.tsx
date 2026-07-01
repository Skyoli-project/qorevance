import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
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

const whyCards = [
  {
    title: "A Real Talent Pipeline",
    body: "We keep an active bench of technology professionals across dozens of specialties, so most searches start with candidates already in hand instead of a search from scratch.",
  },
  {
    title: "Fast Turnaround",
    body: "Most clients get a shortlist within a week of their first call with us, because sourcing and screening happen at the same time instead of one after the other.",
  },
  {
    title: "Recruiters Who Know Tech",
    body: "Our team has technical and staffing backgrounds. They can tell the difference between a systems administrator and a cloud architect, and they screen candidates accordingly.",
  },
  {
    title: "Coverage Across the U.S.",
    body: "We place candidates in every major technology market in the country, for remote, hybrid, and onsite roles.",
  },
  {
    title: "Direct Communication",
    body: "You get one point of contact who learns your tech stack and hiring standards, instead of a different recruiter every time you call.",
  },
];

const roles = [
  ["Software Development and Engineering", "full stack, mobile, and platform engineers"],
  ["Cloud and DevOps", "engineers and architects across AWS, Azure, and GCP"],
  ["Data Analytics and AI", "data engineers, ML engineers, and AI specialists"],
  ["Cybersecurity", "SOC analysts, security engineers, and GRC roles"],
  ["ERP and Enterprise Applications", "SAP, Oracle, Workday, and Salesforce"],
  ["Quality Assurance and Testing", "manual, automation, and performance testers"],
  ["Infrastructure and Network Engineering", "systems administrators and network engineers"],
  ["Project and Program Management", "technical PMs, Scrum Masters, and delivery leads"],
  ["Business Analysis", "requirements and systems analysts"],
  ["Emerging Technology", "blockchain, IoT, and AR/VR specialists"],
];

const engagements = [
  {
    title: "Contract Staffing",
    body: "Add a skilled professional to your team for a set period of time. Good for a project, a busy season, or a gap you need filled without adding headcount.",
  },
  {
    title: "Contract to Hire",
    body: "Work with someone on a contract basis first, then bring them on full time once you know it is a fit.",
  },
  {
    title: "Direct Hire",
    body: "We run the full search and recruiting process and hand you a candidate ready for a permanent offer.",
  },
  {
    title: "Managed Staffing",
    body: "For bigger initiatives, we handle sourcing, onboarding, and ongoing oversight for multiple roles at once.",
  },
];

const steps = [
  "We talk. You tell us about the role, the team, and the timeline. We ask a lot of questions.",
  "We source. We search our network and active channels for people who match what you actually need, not just the job title.",
  "We screen. Every candidate is checked for technical ability and background before we send them your way.",
  "You get a shortlist. A small number of candidates, with notes on why each one made the cut.",
  "We help you close. If you make an offer, we help coordinate the start date and paperwork.",
  "We stay in touch. We check in after placement to make sure things are working out.",
];

function Home() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-fog border-b border-border">
        <div className="container-page py-16 md:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow mb-4">Enterprise IT Staffing · Est. 2011</div>
            <h1>
              Technology talent, delivered with the rigor an enterprise hiring team expects.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              For fifteen years, Qore Hire has placed software engineers, cloud architects, data scientists, and cybersecurity specialists inside Fortune 1000 companies, mid-market technology firms, and public-sector agencies across the United States. Every candidate is technically screened by a specialist recruiter before a resume reaches your inbox.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary hover:bg-[#0a2340]">Request Talent</Link>
              <Link to="/industries" className="btn-outline hover:bg-white">Explore Industries</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-cyan-brand" /> ISO 27001 aligned processes</span>
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-cyan-brand" /> MBE / WBE certified partners</span>
              <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-cyan-brand" /> E-Verify employer</span>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-2xl ring-1 ring-navy/10">
              <img
                src={heroTeam}
                alt="Technology team collaborating in a modern office"
                width={1280}
                height={1600}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/45 via-transparent to-cyan-brand/15 mix-blend-multiply" />
            </div>
            <div className="hidden md:block absolute -bottom-6 -left-6 bg-white rounded-lg shadow-lg p-5 max-w-[240px] border border-border">
              <div className="text-3xl font-extrabold text-navy">72 hrs</div>
              <div className="text-sm text-muted-foreground mt-1">Median time from intake to a technically screened shortlist</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="container-page pb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              ["15", "years placing tech talent"],
              ["12,000+", "placements since 2011"],
              ["94%", "12-month retention rate"],
              ["50", "U.S. states served"],
            ].map(([n, l]) => (
              <div key={l} className="card-surface text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-navy tracking-tight">{n}</div>
                <div className="text-sm text-muted-foreground mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted-by strip */}
      <section className="border-b border-border bg-white py-10">
        <div className="container-page">
          <div className="text-center eyebrow">Trusted by technology and enterprise teams nationwide</div>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center opacity-70">
            {["Northwind", "Vantage", "Meridian", "Halcyon", "Ironclad", "Beacon"].map((n) => (
              <div
                key={n}
                className="text-center text-navy/70 border border-border rounded-md py-4 px-2"
                style={{ fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "-0.02em", fontSize: "1.15rem" }}
              >
                {n}
              </div>
            ))}
          </div>
          <div className="mt-4 text-center text-[11px] uppercase tracking-widest text-muted-foreground">
            Representative client set · logos replaced with real accounts under signed MSAs
          </div>
        </div>
      </section>


      {/* Why - split layout */}
      <section className="py-20 bg-white">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-start">
          <div className="lg:sticky lg:top-24">
            <div className="text-xs font-semibold uppercase tracking-widest text-cyan-brand mb-3">
              Why Clients Work With Us
            </div>
            <h2>Recruiters who understand the work, not just the job title.</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              We built Qore Hire around a simple idea. Send fewer, better candidates, back it up with real screening, and stay in touch after the hire. Here is what that looks like day to day.
            </p>
            <div className="mt-6">
              <Link to="/services" className="font-semibold">See how we work →</Link>
            </div>
          </div>
          <ul className="grid gap-4">
            {whyCards.map((c) => (
              <li key={c.title} className="card-surface flex gap-4">
                <div className="mt-1 w-2 h-2 rounded-full bg-cyan-brand shrink-0" />
                <div>
                  <h3 className="text-lg">{c.title}</h3>
                  <p className="mt-2 text-muted-foreground text-[15px]">{c.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>


      {/* Roles */}
      <section className="py-20 bg-fog">
        <div className="container-page">
          <h2>Technology Roles We Staff</h2>
          <p className="mt-4 text-muted-foreground max-w-3xl">
            Different roles need different sourcing. Here is where we spend most of our time.
          </p>
          <ul className="mt-10 grid md:grid-cols-2 gap-4">
            {roles.map(([title, sub]) => (
              <li key={title} className="card-surface flex gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-cyan-brand shrink-0" />
                <div>
                  <div className="font-semibold text-navy">{title}</div>
                  <div className="text-sm text-muted-foreground">{sub}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link to="/services" className="font-semibold">
              See how we staff each of these roles →
            </Link>
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section className="py-20 bg-white">
        <div className="container-page">
          <h2>How We Structure Engagements</h2>
          <p className="mt-4 text-muted-foreground max-w-3xl">
            We offer a few ways to bring someone on, depending on what you are trying to solve.
          </p>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {engagements.map((e) => (
              <article key={e.title} className="card-surface">
                <h3>{e.title}</h3>
                <p className="mt-3 text-muted-foreground">{e.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/services" className="font-semibold">See all services →</Link>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 bg-fog">
        <div className="container-page">
          <h2>What Happens After You Call Us</h2>
          <ol className="mt-10 grid md:grid-cols-2 gap-5">
            {steps.map((s, i) => (
              <li key={i} className="card-surface flex gap-4">
                <div className="w-9 h-9 shrink-0 rounded-full bg-navy text-white flex items-center justify-center font-bold">
                  {i + 1}
                </div>
                <p className="text-muted-foreground">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why this matters */}
      <section className="py-20 bg-white">
        <div className="container-page">
          <div className="border-l-4 border-cyan-brand bg-fog p-8 md:p-10 rounded-r-lg">
            <h2>Why This Work Matters</h2>
            <p className="mt-4 text-lg text-ink/90">
              A hiring mistake in a technical role is expensive. It costs the salary, the ramp up time, and the momentum of whatever that person was supposed to build. Our job is to lower that risk by finding people who can actually do the work, not just talk about it in an interview.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-fog">
        <div className="container-page">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <h2>What Clients Say</h2>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Sample content</span>
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {[
              [
                "We had three qualified candidates within a week, and all three could actually speak to the tech stack in the interview.",
                "Engineering Director, sample client",
              ],
              [
                "Qore Hire found us a contract to hire DevOps engineer who ended up staying two years.",
                "VP of IT, sample client",
              ],
            ].map(([quote, who]) => (
              <blockquote key={who} className="card-surface">
                <p className="text-lg text-ink">“{quote}”</p>
                <footer className="mt-4 text-sm text-muted-foreground">— {who}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-white">
        <div className="container-page">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <div className="eyebrow">Industries We Serve</div>
              <h2 className="mt-3">Sector-specialized recruiters, not generalists with a job board.</h2>
            </div>
            <p className="lg:col-span-5 text-muted-foreground">
              A payments engineer, a claims analyst, and a SCADA developer live in three different worlds. Our recruiters specialize by industry so the shortlist is built by someone already fluent in yours.
            </p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["Financial Services", "Core banking, payments, trading, risk"],
              ["Healthcare and Life Sciences", "EHR, HL7/FHIR, clinical data, HIPAA"],
              ["Retail and E-Commerce", "Commerce, OMS, personalization, search"],
              ["Manufacturing", "ERP, MES, warehouse, industrial IoT"],
              ["Insurance", "Guidewire, claims automation, actuarial data"],
              ["Telecom and Media", "OSS/BSS, 5G edge, streaming platforms"],
              ["Energy and Utilities", "Grid, SCADA, field service, GIS"],
              ["Public Sector", "Cleared talent, digital services, DevSecOps"],
            ].map(([t, s]) => (
              <div key={t} className="card-surface">
                <h3 className="text-base">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/industries" className="font-semibold">See how we staff each industry →</Link>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-20 bg-fog">
        <div className="container-page">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <div>
              <div className="eyebrow">Client Outcomes</div>
              <h2 className="mt-2">Selected engagements from the last twelve months.</h2>
            </div>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Sample content</span>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                sector: "Financial Services",
                headline: "Stood up a 14-person payments modernization team in 9 weeks",
                body: "A top-25 U.S. bank needed engineering capacity to migrate a legacy card processing platform to an event-driven architecture on AWS. We placed 14 contract-to-hire engineers across backend, platform, and QA in under ten weeks. Eleven converted to full-time within a year.",
                stat: "9 weeks · 14 hires · 79% conversion",
              },
              {
                sector: "Healthcare",
                headline: "Rebuilt a payer's HL7 integration bench after two consultancies stalled",
                body: "A regional payer had a stalled integration program and mounting compliance risk. We assembled a five-person HL7 and FHIR team with prior payer experience, embedded them alongside the client's architects, and cleared the backlog inside a quarter.",
                stat: "5 hires · 1 quarter · backlog cleared",
              },
              {
                sector: "Retail",
                headline: "Ran a headless commerce replatform through peak season without a miss",
                body: "A national specialty retailer needed a MACH-architected replatform in place before Black Friday. We staffed the delivery team, including engineering leads, DevOps, and search specialists, and stayed on through peak. Peak traffic ran without a Sev-1.",
                stat: "8 hires · zero Sev-1 in peak",
              },
            ].map((cs) => (
              <article key={cs.headline} className="card-surface flex flex-col">
                <div className="eyebrow">{cs.sector}</div>
                <h3 className="mt-3">{cs.headline}</h3>
                <p className="mt-3 text-muted-foreground text-[15px] flex-1">{cs.body}</p>
                <div className="mt-5 pt-4 border-t border-border text-sm font-semibold text-navy">
                  {cs.stat}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications and partnerships */}
      <section className="py-16 bg-white border-y border-border">
        <div className="container-page">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <div className="eyebrow">Certifications and Partnerships</div>
              <h2 className="mt-3">Compliance and posture our enterprise clients require.</h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                ["SOC 2", "Type II aligned"],
                ["ISO 27001", "Aligned processes"],
                ["MBE / WBE", "Certified partners"],
                ["E-Verify", "Employer of record"],
                ["AWS", "Select Consulting Partner"],
                ["Microsoft", "Solutions Partner, Digital & App Innovation"],
                ["Google Cloud", "Services Partner"],
                ["FedRAMP", "Support for eligible programs"],
              ].map(([t, s]) => (
                <div key={t} className="border border-border rounded-lg p-4 text-center bg-fog">
                  <div className="font-bold text-navy" style={{ fontFamily: "var(--font-display)" }}>{t}</div>
                  <div className="text-xs text-muted-foreground mt-1 leading-snug">{s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Insights preview */}
      <section className="py-20 bg-fog">
        <div className="container-page">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <div>
              <div className="eyebrow">Insights</div>
              <h2 className="mt-2">Reports and benchmarks from our delivery team.</h2>
            </div>
            <Link to="/insights" className="font-semibold self-end">All insights →</Link>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              ["Salary Guide", "2026 U.S. Technology Salary Guide", "Base compensation and contract bill rates for 42 roles across 20 U.S. metros."],
              ["Market Report", "Where AI hiring is really happening in 2026", "The shift from generalist ML engineers to applied AI engineers, with pay bands."],
              ["Playbook", "Contract-to-hire agreements that actually convert", "Clauses and evaluation checkpoints that separate engagements that convert from ones that expire."],
            ].map(([cat, t, b]) => (
              <article key={t} className="card-surface flex flex-col">
                <div className="eyebrow">{cat}</div>
                <h3 className="mt-3">{t}</h3>
                <p className="mt-3 text-muted-foreground text-[15px] flex-1">{b}</p>
                <div className="mt-5 pt-4 border-t border-border">
                  <Link to="/insights" className="font-semibold">Read →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section className="bg-navy text-white py-16">
        <div className="container-page text-center">
          <h2 className="text-white">Ready to Hire, or Ready to Get Hired?</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary bg-cyan-brand border-cyan-brand hover:bg-white hover:text-navy">
              Talk to Us
            </Link>
            <Link to="/job-seekers" className="btn-outline border-white text-white hover:bg-white hover:text-navy">
              View Open Roles
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
