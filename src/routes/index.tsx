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
      { glyph: "cloud", label: "Cloud and DevOps", description: "Engineers and architects across AWS, Azure, and GCP who own infrastructure end to end: deployments, incident response, and the pages that come in at 2 a.m." },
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
  { body: "We source. We search our network and active channels for people who match the role you are trying to fill, not the job title on the requisition." },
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
      {/* Hero */}
      <section className="bg-fog border-b border-border">
        <div className="container-page py-14 md:py-20 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow mb-4">IT Staffing and Recruiting</div>
            <h1>
              Technology talent, delivered with the rigor an enterprise hiring team expects.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Qore Hire places software engineers, cloud specialists, data professionals, and cybersecurity talent with companies across the United States. Every candidate is technically screened by a specialist recruiter before you see a resume, so the shortlist you review is short for a reason.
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

      {/* Why Clients Work With Us — split editorial */}
      <section className="py-16 bg-white">
        <div className="container-page grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="eyebrow mb-3">Why Clients Work With Us</div>
            <h2>Built for the roles a generalist recruiter cannot fill.</h2>
            <p className="mt-5 text-muted-foreground">
              We are a specialist IT staffing firm, which means our recruiters, our sourcing channels, and our screening process were all built for technology hiring. The five points on the right are the reasons clients stay with us past the first placement.
            </p>
            <a href="#process" className="inline-block mt-6 font-medium text-navy underline underline-offset-4">
              See how we work
            </a>
          </div>
          <div className="lg:col-span-8">
            <TwoColList items={whyCards} />
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-16 bg-white border-t border-border">
        <div className="container-page">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <div className="eyebrow mb-3">Technology Roles We Staff</div>
              <h2>Nine practice areas, one specialist recruiter per search.</h2>
              <p className="mt-5 text-muted-foreground">
                Every practice area is owned by a recruiter who works those roles full time. That is how a systems administrator search does not end up with cloud architect resumes, and how a data engineer search does not end up with data analysts.
              </p>
            </div>
            <div className="lg:col-span-8">
              <IconGrid groups={roleGroups} />
            </div>
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section className="py-16 bg-fog border-t border-border">
        <div className="container-page">
          <div className="max-w-3xl">
            <div className="eyebrow mb-3">Engagement Models</div>
            <h2>How We Structure Engagements</h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Most hiring problems fall into one of four shapes. Pick the model that matches the outcome you need. If you are not sure, we will help you decide on the first call.
            </p>
          </div>
          <EngagementTable rows={engagementRows} />
          <div className="mt-8">
            <Link to="/services" className="font-medium text-navy underline underline-offset-4">
              See all services
            </Link>
          </div>
        </div>
      </section>

      {/* Process — timeline in a split layout */}
      <section id="process" className="py-16 bg-white border-t border-border scroll-mt-20">
        <div className="container-page grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="eyebrow mb-3">Our Process</div>
            <h2>What Happens After You Call Us</h2>
            <p className="mt-5 text-muted-foreground">
              A defined, six-step delivery process. You always know where the search stands, who has been screened, and what is coming next.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Timeline items={steps} />
          </div>
        </div>
      </section>

      {/* Why this matters — editorial callout */}
      <section className="py-16 bg-white border-t border-border">
        <div className="container-page">
          <div className="grid lg:grid-cols-12 gap-12 items-start max-w-6xl">
            <div className="lg:col-span-3">
              <div className="eyebrow">Point of View</div>
            </div>
            <div className="lg:col-span-9 border-l-4 border-cyan-brand pl-8">
              <h2>Why This Work Matters</h2>
              <p className="mt-4 text-lg text-ink/90">
                A hiring mistake in a technical role is expensive. It costs the salary, the ramp up time, and the momentum of whatever that person was supposed to build. Our job is to lower that risk. A good interview and a good hire are not the same thing, and our screening is built around that gap.
              </p>
              <p className="mt-4 text-muted-foreground">
                That principle shapes everything downstream: how we run intake calls, how we structure the technical screen, how we brief candidates before an interview, and how we stay involved after a placement. It is why our clients come back for the next requisition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-16 bg-fog border-t border-border">
        <div className="container-page grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="eyebrow mb-3">Delivery Method</div>
            <h2>How We Work</h2>
            <p className="mt-5 text-muted-foreground">
              A simple, direct process built around specialist recruiters, technical screening, and honest communication with both sides of the search.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Timeline items={howWeWork} />
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-navy text-white py-14">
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

