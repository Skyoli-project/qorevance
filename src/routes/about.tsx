import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { TwoColList } from "@/components/Blocks";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Corevance Global | People-Focused IT Recruiting" },
      {
        name: "description",
        content:
          "Meet Corevance Global’s approach to IT recruiting: practical conversations about experience, responsibilities, and the needs of both people and teams.",
      },
      { property: "og:title", content: "About Corevance Global | People-Focused IT Recruiting" },
      { property: "og:description", content: "Meet Corevance Global’s approach to IT recruiting: practical conversations about experience, responsibilities, and the needs of both people and teams." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://corevanceglobal.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://corevanceglobal.com/about" }],
  }),
  component: About,
});

const values: Array<[string, string]> = [
  ["Understand the work", "Discuss the responsibilities behind the title. Technical experience is considered in relation to what the person will need to do."],
  ["Keep expectations clear", "Pay, timing, location, and the working arrangement deserve direct conversation. Clear expectations help everyone decide how to proceed."],
  ["Consider both perspectives", "A team’s requirements and a candidate’s goals both matter. A useful match accounts for the work and the person taking it on."],
  ["Make room for questions", "Questions and trade-offs belong in the process. Discussing them early is more useful than leaving uncertainty until the offer stage."],
];

function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Corevance Global"
        title="People, technology, and the work between them."
        intro="Corevance Global is a U.S. IT recruiting and staffing firm. Our focus is the connection between a person’s experience and the work a team needs to accomplish."
      />

      {/* Who we are */}
      <section className="py-12 bg-background">
        <div className="container-page max-w-3xl space-y-5 text-lg text-ink/90">
          <p>
            Technology hiring is about more than matching a resume to a brief. A team needs someone who can take responsibility for the work, and a candidate needs a role that makes sense for their experience and goals. Corevance Global brings those two perspectives into the same conversation.
          </p>
          <p>
            Our focus covers software engineering, cloud infrastructure, data and AI, cybersecurity, and related technology disciplines. We support contract, contract-to-hire, direct hire, and managed staffing, with technical screening and practical discussion of responsibilities, working arrangements, and expectations.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 bg-background">
        <div className="container-page">
          <div className="bg-accent p-8 md:p-10 max-w-4xl mx-auto text-center">
            <div className="eyebrow">Our point of view</div>
            <p className="mt-3 text-2xl text-ink leading-snug" style={{ fontFamily: "var(--font-display)", fontWeight: 500, letterSpacing: "-0.01em" }}>
              A hiring decision should make sense for the person and the team. The work, the expectations, and the opportunity need to fit together.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 bg-background">
        <div className="container-page">
          <div className="eyebrow">How we approach a relationship</div>
          <h2 className="mt-3">Useful conversations. Considered decisions.</h2>
          <TwoColList items={values as Array<[string, string]>} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-background">
        <div className="container-page text-center">
          <h2>Tell us where you want to go next.</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary hover:bg-primary/85">Talk to a Recruiter</Link>
            <Link to="/services" className="btn-outline hover:bg-fog">See Our Services</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
