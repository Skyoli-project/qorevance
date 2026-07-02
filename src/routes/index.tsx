import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { TwoColList, Timeline, EngagementTable } from "@/components/Blocks";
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

const whyCards: Array<[string, string]> = [
  ["A Real Talent Pipeline", "We keep an active bench of technology professionals across dozens of specialties, so most searches start with candidates already in hand instead of a search from scratch."],
  ["Fast Turnaround", "Most clients get a shortlist within a week of their first call with us, because sourcing and screening happen at the same time instead of one after the other."],
  ["Recruiters Who Know Tech", "Our team has technical and staffing backgrounds. They can tell the difference between a systems administrator and a cloud architect, and they screen candidates accordingly."],
  ["Coverage Across the U.S.", "We place candidates in every major technology market in the country, for remote, hybrid, and onsite roles."],
  ["Direct Communication", "You get one point of contact who learns your tech stack and hiring standards, instead of a different recruiter every time you call."],
];

const roleGroups: IconGroup[] = [
  {
    category: "Engineering",
    items: [
      { glyph: "software", label: "Software Development and Engineering", description: "Full stack, mobile, and platform engineers." },
      { glyph: "cloud", label: "Cloud and DevOps", description: "Engineers and architects across AWS, Azure, and GCP." },
      { glyph: "emerging", label: "Emerging Technology", description: "Blockchain, IoT, and AR/VR specialists." },
    ],
  },
  {
    category: "Data and Security",
    items: [
      { glyph: "data", label: "Data Analytics and AI", description: "Data engineers, ML engineers, and AI specialists." },
      { glyph: "security", label: "Cybersecurity", description: "SOC analysts, security engineers, and GRC roles." },
      { glyph: "erp", label: "ERP and Enterprise Applications", description: "SAP, Oracle, Workday, and Salesforce." },
    ],
  },
  {
    category: "Delivery and Operations",
    items: [
      { glyph: "infra", label: "Infrastructure and Network Engineering", description: "Systems administrators and network engineers." },
      { glyph: "qa", label: "Quality Assurance and Testing", description: "Manual, automation, and performance testers." },
      { glyph: "pm", label: "Project and Program Management", description: "Technical PMs, Scrum Masters, and delivery leads." },
      { glyph: "ba", label: "Business Analysis", description: "Requirements and systems analysts." },
    ],
  },
];

const engagementRows = [
  { model: "Contract Staffing", what: "Add a skilled professional to your team for a set period of time. Good for a project, a busy season, or a gap you need filled without adding headcount.", ideal: "Short term projects and specialized work." },
  { model: "Contract to Hire", what: "Work with someone on a contract basis first, then bring them on full time once you know it is a fit.", ideal: "Teams that want proof before committing." },
  { model: "Direct Hire", what: "We run the full search and recruiting process and hand you a candidate ready for a permanent offer.", ideal: "Permanent, long term roles." },
  { model: "Managed Staffing", what: "For bigger initiatives, we handle sourcing, onboarding, and ongoing oversight for multiple roles at once.", ideal: "Multi role initiatives and new functions." },
];

const steps = [
  { body: "We talk. You tell us about the role, the team, and the timeline. We ask a lot of questions." },
  { body: "We source. We search our network and active channels for people who match what you actually need, not just the job title." },
  { body: "We screen. Every candidate is checked for technical ability and background before we send them your way." },
  { body: "You get a shortlist. A small number of candidates, with notes on why each one made the cut." },
  { body: "We help you close. If you make an offer, we help coordinate the start date and paperwork." },
  { body: "We stay in touch. We check in after placement to make sure things are working out." },
];

const howWeWork = [
  { title: "Understand the Requirement", body: "We start with a working session on the role, the team, the tech stack, and what success looks like in the first ninety days." },
  { title: "Source and Screen", body: "Specialist recruiters run a targeted search, technical screen every candidate, and only send profiles that meet the bar we agreed on." },
  { title: "Support the Placement", body: "We stay involved through offer, onboarding, and the ramp-up period so both the client and the candidate get a good outcome." },
];

function Home() {
  return (
    <SiteLayout>
      {/* Hero — fog background (kept) */}
      <section className="bg-fog border-b border-border">
        <div className="container-page py-16 md:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow mb-4">IT Staffing and Recruiting</div>
            <h1>
              Technology talent, delivered with the rigor an enterprise hiring team expects.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Qore Hire places software engineers, cloud specialists, data professionals, and cybersecurity talent with companies across the United States. We check every candidate for real technical skill before you ever see a resume, so the people we send are worth your time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary hover:bg-[#0a2340]">Request Talent</Link>
              <Link to="/services" className="btn-outline hover:bg-white">See Our Services</Link>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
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

      {/* Why Clients Work With Us — two column list */}
      <section className="py-20 bg-white">
        <div className="container-page">
          <div className="max-w-3xl">
            <div className="eyebrow mb-3">Why Clients Work With Us</div>
            <h2>Recruiters who understand the work, not just the job title.</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              We built Qore Hire around a simple idea. Send fewer, better candidates, back it up with real screening, and stay in touch after the hire.
            </p>
          </div>
          <TwoColList items={whyCards} />
          <div className="mt-8">
            <Link to="/services" className="font-semibold">See how we work →</Link>
          </div>
        </div>
      </section>

      {/* Roles — two column list */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2>Technology Roles We Staff</h2>
            <p className="mt-4 text-muted-foreground max-w-3xl">
              Different roles need different sourcing. Here is where we spend most of our time.
            </p>
          </div>
          <IconGrid groups={roleGroups} />
          <div className="mt-8">
            <Link to="/services" className="font-semibold">
              See how we staff each of these roles →
            </Link>
          </div>
        </div>
      </section>

      {/* Engagements — table */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2>How We Structure Engagements</h2>
            <p className="mt-4 text-muted-foreground">
              We offer a few ways to bring someone on, depending on what you are trying to solve.
            </p>
          </div>
          <EngagementTable rows={engagementRows} />
          <div className="mt-8">
            <Link to="/services" className="font-semibold">See all services →</Link>
          </div>
        </div>
      </section>

      {/* Steps — timeline */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container-page max-w-4xl">
          <h2>What Happens After You Call Us</h2>
          <Timeline items={steps} />
        </div>
      </section>

      {/* Why this matters — kept as accented callout */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container-page">
          <div className="border-l-4 border-cyan-brand pl-8 py-2 max-w-4xl">
            <h2>Why This Work Matters</h2>
            <p className="mt-4 text-lg text-ink/90">
              A hiring mistake in a technical role is expensive. It costs the salary, the ramp up time, and the momentum of whatever that person was supposed to build. Our job is to lower that risk by finding people who can actually do the work, not just talk about it in an interview.
            </p>
          </div>
        </div>
      </section>

      {/* How We Work — timeline */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container-page max-w-4xl">
          <h2>How We Work</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A simple, direct process built around specialist recruiters, technical screening, and honest communication with both sides.
          </p>
          <Timeline items={howWeWork} />
        </div>
      </section>

      {/* Closing CTA */}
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
