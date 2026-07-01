import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/employers")({
  head: () => ({
    meta: [
      { title: "Hire IT Talent | IT Staffing for Employers | Qore Hire" },
      {
        name: "description",
        content:
          "Hire vetted software, data, and cloud professionals fast. Qore Hire handles sourcing and technical screening for U.S. employers, from contract to direct hire.",
      },
      { property: "og:title", content: "Hire IT Talent | Qore Hire" },
      { property: "og:description", content: "Vetted software, data, and cloud professionals for U.S. employers." },
      { property: "og:url", content: "https://qorehire.com/employers" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/employers" }],
  }),
  component: Employers,
});

const vetting = [
  ["Requirements Call", "We ask about the role, the must have skills, the team, and the timeline, not just what is in the job description."],
  ["Technical Screening", "Candidates are evaluated by our recruiters, and for specialized roles, by outside technical reviewers."],
  ["Shortlist", "You get a small number of candidates with notes on why each one fits. No resume dumps."],
  ["Interview and Offer Support", "We help schedule interviews, collect feedback, and manage the offer process."],
];

const industries = [
  ["Healthcare", "We staff engineering, data, and infrastructure roles for providers and health tech companies who need to work within HIPAA."],
  ["Finance and FinTech", "We place professionals who understand compliance, security, and the pace financial technology moves at."],
  ["Retail and Ecommerce", "We staff platform, data, and DevOps teams that keep high traffic commerce systems online."],
  ["SaaS and Technology", "We help software companies scale engineering and product teams quickly."],
  ["Manufacturing", "We support ERP, automation, and infrastructure hiring for modern manufacturing operations."],
  ["Government and Public Sector", "We place IT professionals who can work within public sector compliance requirements."],
];

const whyChoose = [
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
      />

      <section className="py-20 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-cyan-brand mb-3">
              Our Vetting Process
            </div>
            <h2>Four steps between your job description and a shortlist worth reading.</h2>
          </div>
          <div className="mt-14 space-y-16">
            {vetting.map(([t, b], i) => {
              const reversed = i % 2 === 1;
              return (
                <div
                  key={t}
                  className={`grid lg:grid-cols-12 gap-8 items-center ${reversed ? "lg:[&>*:first-child]:col-start-7" : ""}`}
                >
                  <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 shrink-0 rounded-full bg-navy text-white flex items-center justify-center font-bold text-lg">
                        {i + 1}
                      </div>
                      <h3 className="text-2xl">{t}</h3>
                    </div>
                    <p className="mt-4 text-muted-foreground text-lg">{b}</p>
                  </div>
                  <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                    <div className="aspect-[5/3] rounded-xl bg-gradient-to-br from-navy to-cyan-brand relative overflow-hidden flex items-center justify-center">
                      <span className="text-white/90 text-6xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                        0{i + 1}
                      </span>
                      <div className="absolute inset-0 opacity-20" style={{
                        backgroundImage: "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.2), transparent 40%)",
                      }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      <section className="py-20 bg-fog">
        <div className="container-page">
          <h2>Industries We Serve</h2>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map(([t, b]) => (
              <article key={t} className="card-surface">
                <h3>{t}</h3>
                <p className="mt-3 text-muted-foreground text-[15px]">{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-page">
          <h2>Why Employers Choose Us</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {whyChoose.map(([t, b]) => (
              <article key={t} className="card-surface">
                <h3>{t}</h3>
                <p className="mt-3 text-muted-foreground">{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Your Account Manager */}
      <section className="py-20 bg-fog">
        <div className="container-page max-w-4xl">
          <div className="card-surface flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-32 h-32 shrink-0 rounded-full bg-gradient-to-br from-navy to-cyan-brand flex items-center justify-center text-white text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              MB
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-cyan-brand">Meet Your Account Manager</div>
              <h3 className="mt-2 text-2xl">Morgan Blake</h3>
              <p className="text-sm text-muted-foreground">Senior Account Manager, Qore Hire</p>
              <blockquote className="mt-4 text-lg text-ink/90 border-l-4 border-cyan-brand pl-4">
                “My job is to actually understand your team before I send you anyone. I would rather ask three extra questions upfront than waste your time with the wrong resume.”
              </blockquote>
              <p className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">
                Sample profile, replace with a real team member before launch.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="py-20 bg-fog">
        <div className="container-page max-w-3xl">
          <h2>Submit a Job</h2>
          <p className="mt-3 text-muted-foreground">
            Tell us about the role. A staffing specialist will reach out within one business day.
          </p>
          {sent ? (
            <div className="mt-8 card-surface border-cyan-brand/40 bg-white">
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
                    className="w-full h-11 rounded-md border border-input px-3 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-brand"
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
                  className="w-full rounded-md border border-input p-3 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-brand"
                  placeholder="Tech stack, timeline, location, and anything else we should know."
                />
              </div>
              <div>
                <button type="submit" className="btn-primary hover:bg-[#0a2340]">Submit</button>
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
        className="w-full h-11 rounded-md border border-input px-3 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-brand"
      />
    </div>
  );
}
