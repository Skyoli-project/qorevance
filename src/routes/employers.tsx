import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { TwoColList, Timeline } from "@/components/Blocks";
import { IconGrid, type IconGroup } from "@/components/HexIcon";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/employers")({
  head: () => ({
    meta: [
      { title: "Hire IT Talent | IT Staffing for Employers | Qorevance" },
      {
        name: "description",
        content:
          "Hire vetted software, data, and cloud professionals fast. Qorevance handles sourcing and technical screening for U.S. employers, from contract to direct hire.",
      },
      { property: "og:title", content: "Hire IT Talent | Qorevance" },
      { property: "og:description", content: "Vetted software, data, and cloud professionals for U.S. employers." },
      { property: "og:url", content: "https://qorehire.com/employers" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/employers" }],
  }),
  component: Employers,
});

const vetting: Array<[string, string]> = [
  ["Requirements Call", "We ask about the role, the must have skills, the team, and the timeline. The job description alone rarely tells us enough."],
  ["Technical Screening", "Candidates are evaluated by our recruiters, and for specialized roles, by outside technical reviewers."],
  ["Shortlist", "You get a small number of candidates with notes on why each one fits. No resume dumps."],
  ["Interview and Offer Support", "We help schedule interviews, collect feedback, and manage the offer process."],
];

const industryGroups: IconGroup[] = [
  {
    category: "Regulated Industries",
    items: [
      { glyph: "healthcare", label: "Healthcare", description: "We staff engineering, data, and infrastructure roles for providers and health tech companies who need to work within HIPAA." },
      { glyph: "finance", label: "Finance and FinTech", description: "We place professionals who understand compliance, security, and the pace financial technology moves at." },
      { glyph: "government", label: "Government and Public Sector", description: "We place IT professionals who can work within public sector compliance requirements." },
    ],
  },
  {
    category: "Commerce and Software",
    items: [
      { glyph: "retail", label: "Retail and Ecommerce", description: "We staff platform, data, and DevOps teams that keep high traffic commerce systems online." },
      { glyph: "saas", label: "SaaS and Technology", description: "We help software companies scale engineering and product teams quickly." },
      { glyph: "manufacturing", label: "Manufacturing", description: "We support ERP, automation, and infrastructure hiring for modern manufacturing operations." },
    ],
  },
];

const whyChoose: Array<[string, string]> = [
  ["Single Point of Contact", "You work with one account manager who knows your history and preferences, not a different recruiter every time you call."],
  ["Replacement Guarantee", "If a placement does not work out within the guarantee period in your agreement, we find a replacement at no extra cost."],
  ["Clear Pricing", "You know the fee structure before you sign anything. No hidden markups."],
  ["Compliant Contracts", "Our staffing agreements are built to meet U.S. employment and contractor requirements."],
];

function Employers() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <SiteLayout>
      <PageHero
        eyebrow="For Employers"
        title="Hire Technical Talent Without the Guesswork"
        intro="A bad technical hire is expensive, in salary, in ramp up time, and in whatever that person was supposed to be building. We handle the sourcing and screening so you only meet candidates worth your time."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#submit-a-job" className="btn-primary hover:bg-primary/85">Submit a Job</a>
          <Link to="/contact" className="btn-outline hover:bg-background">Talk to Our Recruiters</Link>
        </div>
      </PageHero>


      <section className="py-12 bg-background">
        <div className="container-page max-w-4xl">
          <div className="max-w-2xl">
            <div className="eyebrow mb-3">Our Vetting Process</div>
            <h2>Four steps between your job description and a shortlist worth reading.</h2>
          </div>
          <Timeline items={vetting.map(([title, body]) => ({ title, body }))} />
        </div>
      </section>


      <section className="py-12 bg-background border-t border-border">
        <div className="container-page">
          <h2>Industries We Serve</h2>
          <IconGrid groups={industryGroups} />
        </div>
      </section>

      <section className="py-12 bg-background border-t border-border">
        <div className="container-page">
          <h2>Why Employers Choose Us</h2>
          <TwoColList items={whyChoose as Array<[string, string]>} />
        </div>
      </section>


      <section id="submit-a-job" className="py-12 bg-fog border-t border-border">
        <div className="container-page max-w-3xl">
          <h2>Submit a Job</h2>
          <p className="mt-3 text-muted-foreground">
            Tell us about the role. A staffing specialist will reach out within one business day.
          </p>
          {sent ? (
            <div className="mt-8 card-surface border-cyan-brand/40 bg-background">
              <p className="text-navy font-semibold">Thanks. We received your request and will be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 card-surface grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Field label="Company Name" name="company" required />
                <Field label="Contact Name" name="contact" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" type="tel" />
                <Field label="Role Title" name="role" required />
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Employment Type</label>
                  <select
                    name="type"
                    className="w-full h-11 rounded-md border border-input px-3 bg-background focus:outline-none focus:ring-2 focus:ring-cyan-brand"
                  >
                    <option>Contract</option>
                    <option>Contract to Hire</option>
                    <option>Direct Hire</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">Details</label>
                <textarea
                  name="details"
                  rows={5}
                  className="w-full rounded-md border border-input p-3 bg-background focus:outline-none focus:ring-2 focus:ring-cyan-brand"
                  placeholder="Tech stack, timeline, location, and anything else we should know."
                />
              </div>
              <div>
                <button type="submit" className="btn-primary hover:bg-primary/85">Submit</button>
              </div>
            </form>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-navy mb-1.5">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full h-11 rounded-md border border-input px-3 bg-background focus:outline-none focus:ring-2 focus:ring-cyan-brand"
      />
    </div>
  );
}
