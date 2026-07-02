import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { TwoColList } from "@/components/Blocks";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Qore Hire | IT Staffing and Recruiting Company" },
      {
        name: "description",
        content:
          "Qore Hire is a U.S. IT staffing and recruiting firm placing software, data, cloud, and cybersecurity professionals with companies across the country.",
      },
      { property: "og:title", content: "About Qore Hire" },
      { property: "og:description", content: "A U.S. IT staffing and recruiting firm run by people who understand technology." },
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

function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Qore Hire"
        title="A Staffing Firm Run by People Who Understand Tech"
        intro="We are a U.S. IT staffing and recruiting firm focused only on technology roles."
      />

      {/* Who we are */}
      <section className="py-20 bg-white">
        <div className="container-page max-w-3xl space-y-5 text-lg text-ink/90">
          <p>
            Qore Hire is a U.S. based IT staffing and recruiting firm. We only work in technology: software development, data science and AI, cloud infrastructure, cybersecurity, and related roles, so the people running your search actually understand what they are hiring for.
          </p>
          <p>
            We check technical skill before we send a candidate your way, and we are upfront with both sides about fit, timeline, and pay. Most of our business comes from clients and candidates who come back.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="container-page">
          <div className="border-l-4 border-cyan-brand bg-fog p-8 md:p-12 rounded-r-lg max-w-4xl">
            <div className="eyebrow">Our Mission</div>
            <p className="mt-3 text-2xl text-ink leading-snug" style={{ fontFamily: "var(--font-display)", fontWeight: 500, letterSpacing: "-0.01em" }}>
              We think a staffing firm should make hiring easier, not just faster. That means saying no to a candidate who is not right, even when it would be easier to fill the seat.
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

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-page text-center">
          <h2>Let's talk about what you are hiring for.</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary hover:bg-[#0a2340]">Talk to a Specialist</Link>
            <Link to="/services" className="btn-outline hover:bg-fog">See Our Services</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
