import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Qore Hire | IT Staffing and Recruiting Company" },
      {
        name: "description",
        content:
          "Qore Hire is a U.S. based IT staffing and recruiting firm focused on technology talent, with technical screening and a direct, honest process.",
      },
      { property: "og:title", content: "About Qore Hire" },
      { property: "og:description", content: "U.S. based IT staffing and recruiting firm focused on technology talent." },
      { property: "og:url", content: "https://qorehire.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/about" }],
  }),
  component: About,
});

const values = [
  ["Technical Rigor", "We do not send candidates we have not actually checked. Technical claims get verified every time."],
  ["Speed With Honesty", "You will know your timeline upfront, and we will tell you if a role needs adjusting to attract the right people."],
  ["Placements That Last", "We optimize for hires that stick around, not just hires that close quickly."],
  ["Straight Dealing", "We tell candidates and clients the truth, even when it is not what they want to hear."],
];

const team = [
  ["Alex Morgan", "Managing Partner"],
  ["Jordan Reyes", "Director of Technical Recruiting"],
  ["Sam Chen", "Head of Client Delivery"],
];

function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        title="A Staffing Firm Run by People Who Understand Tech"
      />

      <section className="py-20 bg-white">
        <div className="container-page max-w-3xl space-y-6 text-lg text-ink/90">
          <p>
            Qore Hire is a U.S. based IT staffing and recruiting firm. We only work in technology: software development, data science and AI, cloud infrastructure, cybersecurity, and related roles, so the people running your search actually understand what they are hiring for.
          </p>
          <p>
            We check technical skill before we send a candidate your way, and we are upfront with both sides about fit, timeline, and pay. Most of our business comes from clients and candidates who come back.
          </p>
        </div>
      </section>

      <section className="py-16 bg-fog">
        <div className="container-page">
          <div className="border-l-4 border-cyan-brand bg-white p-8 md:p-10 rounded-r-lg max-w-4xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-cyan-brand">Our Mission</div>
            <p className="mt-3 text-xl text-ink">
              We think a staffing firm should make hiring easier, not just faster. That means saying no to a candidate who is not right, even when it would be easier to fill the seat.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-page">
          <h2>What We Stand For</h2>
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

      <section className="py-20 bg-fog">
        <div className="container-page">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <h2>Leadership</h2>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Sample content, replace with real team</span>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {team.map(([name, title]) => (
              <article key={name} className="card-surface text-center">
                <div className="w-20 h-20 rounded-full bg-navy text-white mx-auto flex items-center justify-center font-bold text-xl">
                  {name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="mt-4">{name}</h3>
                <p className="text-sm text-muted-foreground">{title}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-page">
          <div className="card-surface bg-navy text-white border-navy">
            <h2 className="text-white">Nationwide Coverage</h2>
            <p className="mt-3 text-white/85 text-lg">
              We work with clients and candidates in every U.S. state, with particular depth in the Bay Area, New York, Austin, Seattle, and Chicago.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
