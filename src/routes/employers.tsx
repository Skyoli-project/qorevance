import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { TwoColList, Timeline } from "@/components/Blocks";
import { IconGrid, type IconGroup } from "@/components/HexIcon";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/employers")({
  head: () => ({
    meta: [
      { title: "IT Recruiting for Your Team | Corevance Global" },
      {
        name: "description",
        content:
          "Define your hiring needs with Corevance Global. Technology-focused recruiting, candidate assessment, and staffing options for employers in the United States.",
      },
      { property: "og:title", content: "IT Recruiting for Your Team | Corevance Global" },
      { property: "og:description", content: "Define your hiring needs with Corevance Global. Technology-focused recruiting, candidate assessment, and staffing options for employers in the United States." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://corevanceglobal.com/employers" },
    ],
    links: [{ rel: "canonical", href: "https://corevanceglobal.com/employers" }],
  }),
  component: Employers,
});

const vetting: Array<[string, string]> = [
  ["Define the responsibilities", "We discuss what the person will own, which skills are essential, and how the team works. Location, compensation, and timing belong in that conversation too."],
  ["Review relevant experience", "Technical screening considers the candidate’s experience in relation to your requirements. For specialized roles, additional technical review can help clarify fit."],
  ["Present a considered selection", "Review candidates with context on their experience and how it connects to the role. The aim is a useful hiring conversation, with room to explore questions and trade-offs."],
  ["Support the decision", "We coordinate interviews, gather feedback, and support offer discussions. Clear expectations help both sides decide whether the opportunity is right."],
];

const industryGroups: IconGroup[] = [
  {
    category: "Regulated Industries",
    items: [
      { glyph: "healthcare", label: "Healthcare", description: "Healthcare technology teams work with sensitive information and operational demands. Hiring conversations consider engineering, data, and infrastructure experience alongside HIPAA-related requirements." },
      { glyph: "finance", label: "Finance and FinTech", description: "Financial systems bring security, compliance, and delivery requirements into the same role. Relevant experience depends on the platform, the data involved, and the responsibilities of the team." },
      { glyph: "government", label: "Government and Public Sector", description: "Public sector technology work has specific operating and compliance requirements. Those constraints help define the experience and working arrangements a search needs to consider." },
    ],
  },
  {
    category: "Commerce and Software",
    items: [
      { glyph: "retail", label: "Retail and Ecommerce", description: "Commerce teams need platforms that hold up under changing demand. Hiring may focus on application performance, data flows, deployment processes, and the reliability of customer-facing systems." },
      { glyph: "saas", label: "SaaS and Technology", description: "Software businesses hire around product delivery, platform development, and changing customer needs. The brief should reflect the stage of the product and the work a new team member will own." },
      { glyph: "manufacturing", label: "Manufacturing", description: "Manufacturing technology connects business applications with day-to-day operations. ERP, automation, and infrastructure roles require experience relevant to the systems and processes in use." },
    ],
  },
];

const whyChoose: Array<[string, string]> = [
  ["A connected conversation", "An account manager keeps the search connected to your team’s priorities. Changes in requirements and interview feedback feed back into the recruiting conversation."],
  ["Terms discussed up front", "Review the fee structure, employment arrangement, and any replacement terms in the agreement before moving ahead. The written terms define the engagement."],
  ["Practical expectations", "A useful search starts with a realistic brief. Discuss essential experience, available compensation, and working arrangements so the requirements fit together."],
  ["Attention to the arrangement", "Contract and permanent hiring involve different responsibilities. Clarify how the engagement will work, who manages the day-to-day role, and what support is needed."],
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
        title="Build a team around the work."
        intro="Describe the work you need someone to take on. We turn that conversation into a focused IT search, considering technical experience, team expectations, and the realities of the role."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#submit-a-job" className="btn-primary hover:bg-primary/85">Submit a Job</a>
          <Link to="/contact" className="btn-outline hover:bg-background">Talk to Our Recruiters</Link>
        </div>
      </PageHero>


      <section className="py-12 bg-background">
        <div className="container-page max-w-4xl">
          <div className="max-w-2xl">
            <div className="eyebrow mb-3">A focused search</div>
            <h2>Make the hiring decision with useful context.</h2>
          </div>
          <Timeline items={vetting.map(([title, body]) => ({ title, body }))} />
        </div>
      </section>


      <section className="py-12 bg-background border-t border-border">
        <div className="container-page">
          <h2>Different industries. Specific requirements.</h2>
          <IconGrid groups={industryGroups} />
        </div>
      </section>

      <section className="py-12 bg-background border-t border-border">
        <div className="container-page">
          <h2>What a working partnership looks like.</h2>
          <TwoColList items={whyChoose as Array<[string, string]>} />
        </div>
      </section>


      <section id="submit-a-job" className="py-12 bg-fog border-t border-border">
        <div className="container-page max-w-3xl">
          <h2>Submit a Job</h2>
          <p className="mt-3 text-muted-foreground">
            Share the role, the working arrangement, and any details that will help a recruiter understand the need.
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
                  <label htmlFor="employment-type" className="block text-sm font-medium text-navy mb-1.5">Employment Type</label>
                  <select
                    id="employment-type"
                    name="type"
                    className="w-full h-11 rounded-md border border-input px-3 bg-background focus:outline-hidden focus:ring-2 focus:ring-cyan-brand"
                  >
                    <option>Contract</option>
                    <option>Contract to Hire</option>
                    <option>Direct Hire</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="job-details" className="block text-sm font-medium text-navy mb-1.5">Details</label>
                <textarea
                  id="job-details"
                  name="details"
                  rows={5}
                  className="w-full rounded-md border border-input p-3 bg-background focus:outline-hidden focus:ring-2 focus:ring-cyan-brand"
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
        className="w-full h-11 rounded-md border border-input px-3 bg-background focus:outline-hidden focus:ring-2 focus:ring-cyan-brand"
      />
    </div>
  );
}
