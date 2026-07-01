import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/job-seekers")({
  head: () => ({
    meta: [
      { title: "IT Jobs and Tech Careers | Find Your Next Role | Qore Hire" },
      {
        name: "description",
        content:
          "Submit your resume to Qore Hire and get matched to unlisted IT and tech roles across the U.S. Software, data, cloud, and cybersecurity placements.",
      },
      { property: "og:title", content: "IT Jobs and Tech Careers | Qore Hire" },
      { property: "og:description", content: "Submit your resume and get matched to unlisted IT and tech roles across the U.S." },
      { property: "og:url", content: "https://qorehire.com/job-seekers" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/job-seekers" }],
  }),
  component: JobSeekers,
});

const whyUs = [
  ["Unlisted Roles", "Some of our openings never get posted publicly. They come to us directly from hiring managers we work with regularly."],
  ["Resume and Interview Help", "We help you explain your experience clearly and prepare for the specific interview process at each company."],
  ["Straight Answers", "You will hear from us either way, even when it is a no."],
  ["Contract or Full Time", "We place people in both project based and permanent roles, depending on what you are looking for."],
];

const rolePills = [
  "Software Development",
  "Cloud and DevOps",
  "Data Analytics and AI",
  "Cybersecurity",
  "Infrastructure and Networking",
  "Project Management",
  "Quality Assurance and Testing",
  "Business Analysis",
];

const applySteps = [
  "A real person reads your resume. Not a keyword filter. A recruiter who knows the difference between a data analyst and a data engineer looks at your background.",
  "We reach out if there is a fit. If something matches now or comes up soon, you will hear from us directly, usually within a few days.",
  "We prep you before any interview. We will walk you through who you are meeting and what they care about, so you are not walking in cold.",
  "You get an answer either way. If it is not a fit right now, we will tell you, not leave you wondering.",
];

function JobSeekers() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <SiteLayout>
      <PageHero
        eyebrow="For Job Seekers"
        title="Find Your Next IT Job Faster"
        intro="Sending your resume into a job board and waiting is not a strategy. We work directly with hiring managers across the U.S. and match you to roles based on what you actually know how to do."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#apply" className="btn-primary hover:bg-[#0a2340]">Submit Your Resume</a>
          <Link to="/contact" className="btn-outline hover:bg-white">Talk to a Recruiter</Link>
        </div>
      </PageHero>

      <section className="py-20 bg-white">
        <div className="container-page">
          <h2>Why Work With Us</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {whyUs.map(([t, b]) => (
              <article key={t} className="card-surface">
                <h3>{t}</h3>
                <p className="mt-3 text-muted-foreground">{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Your Recruiter */}
      <section className="py-20 bg-fog">
        <div className="container-page max-w-4xl">
          <div className="card-surface flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-32 h-32 shrink-0 rounded-full bg-gradient-to-br from-navy to-cyan-brand flex items-center justify-center text-white text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              JR
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-cyan-brand">Meet Your Recruiter</div>
              <h3 className="mt-2 text-2xl">Jordan Reyes</h3>
              <p className="text-sm text-muted-foreground">Technical Recruiter, Qore Hire</p>
              <blockquote className="mt-4 text-lg text-ink/90 border-l-4 border-cyan-brand pl-4">
                “I spend most of my day talking to engineers about what they actually want, not just what a job title says. If I submit you for something, it is because I think you would actually want it too.”
              </blockquote>
              <p className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">
                Sample profile, replace with a real team member before launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles We Typically Fill */}
      <section className="py-20 bg-white">
        <div className="container-page max-w-4xl">
          <h2>Roles We Typically Fill</h2>
          <p className="mt-4 text-muted-foreground text-lg">
            We do not post every opening publicly, and listings go stale fast. These are the kinds of roles we place most often. Submit your resume and we will reach out if something matches.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {rolePills.map((r) => (
              <li
                key={r}
                className="inline-flex items-center rounded-full border border-navy/20 bg-fog px-4 py-2 text-sm font-medium text-navy hover:border-cyan-brand hover:bg-white transition-colors"
              >
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What Happens After You Apply */}
      <section className="py-20 bg-fog">
        <div className="container-page">
          <h2>What Happens After You Apply</h2>
          <ol className="mt-10 grid md:grid-cols-2 gap-5">
            {applySteps.map((s, i) => (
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

      <section id="apply" className="py-20 bg-white">
        <div className="container-page max-w-3xl">
          <h2>Submit Your Resume</h2>
          <p className="mt-3 text-muted-foreground">
            A recruiter will reach out if your background matches something open or coming up.
          </p>
          {sent ? (
            <div className="mt-8 card-surface">
              <p className="text-navy font-semibold">Thanks. Your resume is in. We will be in touch.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 card-surface grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Field label="Name" name="name" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" type="tel" />
                <Field label="Desired Role" name="role" />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">Resume</label>
                <input
                  type="file"
                  name="resume"
                  className="block w-full text-sm text-ink file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-navy file:text-white file:font-semibold hover:file:bg-[#0a2340]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full rounded-md border border-input p-3 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-brand"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="btn-primary hover:bg-[#0a2340]">Submit Resume</button>
              </div>
            </form>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-navy mb-1.5">{label}</label>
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
