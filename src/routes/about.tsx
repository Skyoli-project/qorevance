import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Qore Hire | IT Staffing and Recruiting Company" },
      {
        name: "description",
        content:
          "Founded in 2011, Qore Hire is a U.S. IT staffing and recruiting firm placing technology talent in Fortune 1000, mid-market, and public-sector organizations nationwide.",
      },
      { property: "og:title", content: "About Qore Hire" },
      { property: "og:description", content: "U.S. IT staffing and recruiting firm founded in 2011. Enterprise-grade delivery, nationwide coverage." },
      { property: "og:url", content: "https://qorehire.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/about" }],
  }),
  component: About,
});

const values = [
  ["Technical Rigor", "Every candidate is technically screened by a specialist recruiter, then reviewed by a delivery lead before a resume reaches the client."],
  ["Speed With Honesty", "We publish target timelines at the start of an engagement and update the client weekly. If a role needs adjusting, we say so."],
  ["Placements That Last", "We optimize for twelve-month retention, not initial fill. Our commercial model has an extended replacement window because we mean it."],
  ["Straight Dealing", "Candidates and clients get the same story. If we can't do a search well, we tell you before we start."],
];

const timeline = [
  ["2011", "Founded in Austin, Texas by a team of former enterprise recruiters and a technology delivery lead."],
  ["2014", "Opened a second office in Charlotte and passed our first thousand placements."],
  ["2017", "Launched dedicated practices in cloud, data, and cybersecurity as demand for specialized roles overtook generalist IT hiring."],
  ["2019", "Achieved MBE and WBE partner certifications; began serving Fortune 500 supplier diversity programs."],
  ["2021", "Expanded public-sector practice to serve state, local, and federal programs, including cleared and clearable talent."],
  ["2023", "Passed 10,000 placements. Formalized delivery methodology and published our first annual salary guide."],
  ["2026", "Fifteen years in market. National coverage, sector-specialized recruiters, and a bench that starts most engagements with candidates already in hand."],
];

const team = [
  ["Alex Morgan", "Managing Partner", "Twenty-two years in technology staffing. Previously led enterprise delivery at a top-ten U.S. staffing firm."],
  ["Priya Iyer", "Chief Delivery Officer", "Former engineering director. Runs delivery methodology and recruiter enablement across all practices."],
  ["Jordan Reyes", "Director of Technical Recruiting", "Fifteen years placing engineers. Owns the technical screening playbook."],
  ["Morgan Blake", "Senior Account Manager, Enterprise", "Fortune 500 account leadership. Runs the largest financial services and healthcare accounts."],
  ["Sam Chen", "Head of Client Delivery", "Program-level delivery for multi-hire engagements and managed staffing."],
  ["Dana Okafor", "VP, Public Sector", "State, local, and federal delivery. Former program manager at a systems integrator."],
];

function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Qore Hire"
        title="Fifteen years placing technology talent that actually fits the work."
        intro="We are a U.S. IT staffing and recruiting firm built by former engineers, delivery leaders, and enterprise recruiters. Everything we do is designed to make hiring easier for the people running the work, not just faster for the people writing the invoice."
      />

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container-page grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="eyebrow">Our Story</div>
            <h2 className="mt-3">Started in 2011 by people who had hired the wrong engineer at least once.</h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-lg text-ink/90">
            <p>
              Qore Hire was founded in Austin in 2011 by three people who had spent their careers in enterprise recruiting and engineering delivery. They kept running into the same problem from opposite sides: technology roles were being filled by recruiters who did not understand the work, and technology teams were losing quarters to bad hires that a real technical screen would have caught.
            </p>
            <p>
              The firm was built to close that gap. We only work in technology. Our recruiters carry industry specialties, not just role specialties. Every candidate is screened by someone who can pressure-test the technical claims on the resume. And we take responsibility for the placement after the start date, not just up to it.
            </p>
            <p>
              Fifteen years later, we run engagements across Fortune 1000, mid-market technology, and public-sector clients in every U.S. state, with practices dedicated to software engineering, cloud and DevOps, data and AI, cybersecurity, ERP, and infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-fog">
        <div className="container-page">
          <div className="eyebrow">Milestones</div>
          <h2 className="mt-3">A brief history.</h2>
          <ol className="mt-12 relative border-l border-navy/15 ml-3 md:ml-6">
            {timeline.map(([year, body]) => (
              <li key={year} className="pl-8 md:pl-12 pb-10 relative">
                <span className="absolute left-0 -translate-x-1/2 top-1 w-3 h-3 rounded-full bg-cyan-brand ring-4 ring-fog" />
                <div className="text-2xl font-extrabold text-navy" style={{ fontFamily: "var(--font-display)" }}>{year}</div>
                <p className="mt-2 text-ink/90 max-w-2xl">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="container-page">
          <div className="border-l-4 border-cyan-brand bg-fog p-8 md:p-12 rounded-r-lg max-w-4xl">
            <div className="eyebrow">Our Mission</div>
            <p className="mt-3 text-2xl text-ink leading-snug" style={{ fontFamily: "var(--font-display)", fontWeight: 500, letterSpacing: "-0.01em" }}>
              A staffing firm should make hiring easier, not just faster. That means saying no to a candidate who is not right, even when it would be easier to fill the seat.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container-page">
          <div className="eyebrow">What We Stand For</div>
          <h2 className="mt-3">Four principles that show up in every engagement.</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {values.map(([t, b]) => (
              <article key={t} className="card-surface">
                <h3>{t}</h3>
                <p className="mt-3 text-muted-foreground">{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-fog">
        <div className="container-page">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <div>
              <div className="eyebrow">Leadership</div>
              <h2 className="mt-2">The people running the firm.</h2>
            </div>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Sample profiles, replace before launch</span>
          </div>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map(([name, title, bio]) => (
              <article key={name} className="card-surface">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-navy to-cyan-brand text-white flex items-center justify-center font-bold text-lg" style={{ fontFamily: "var(--font-display)" }}>
                  {name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="mt-4">{name}</h3>
                <p className="text-sm font-semibold text-cyan-brand">{title}</p>
                <p className="mt-3 text-sm text-muted-foreground">{bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white border-t border-border">
        <div className="container-page">
          <div className="eyebrow">Certifications and Partnerships</div>
          <h2 className="mt-3">Compliance our enterprise clients require.</h2>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              ["SOC 2", "Type II aligned"],
              ["ISO 27001", "Aligned processes"],
              ["MBE / WBE", "Certified partners"],
              ["E-Verify", "Employer of record"],
              ["AWS", "Select Consulting Partner"],
              ["Microsoft", "Solutions Partner"],
              ["Google Cloud", "Services Partner"],
              ["FedRAMP", "Support for eligible programs"],
            ].map(([t, s]) => (
              <div key={t} className="border border-border rounded-lg p-5 text-center bg-fog">
                <div className="font-bold text-navy text-lg" style={{ fontFamily: "var(--font-display)" }}>{t}</div>
                <div className="text-xs text-muted-foreground mt-1">{s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="py-16 bg-navy text-white">
        <div className="container-page grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="eyebrow text-cyan-brand">Nationwide Coverage</div>
            <h2 className="text-white mt-2">Every U.S. state, with depth in the markets that hire the most.</h2>
            <p className="mt-4 text-white/85 text-lg">
              Delivery hubs in Austin, Charlotte, Chicago, New York, and Seattle, with dedicated recruiters supporting the Bay Area, D.C. metro, Atlanta, Boston, Dallas, Denver, and Los Angeles.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
            {["Austin", "Charlotte", "Chicago", "New York", "Seattle", "Bay Area", "D.C. Metro", "Atlanta", "Boston", "Dallas", "Denver", "Los Angeles"].map((c) => (
              <div key={c} className="rounded-md border border-white/20 px-3 py-2 text-white/90">{c}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-page text-center">
          <h2>Let's talk about what you are hiring for.</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary hover:bg-[#0a2340]">Talk to a Specialist</Link>
            <Link to="/industries" className="btn-outline hover:bg-fog">Explore Industries</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
