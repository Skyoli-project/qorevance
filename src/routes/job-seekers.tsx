import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/job-seekers")({
  head: () => ({
    meta: [
      { title: "IT Jobs and Tech Careers | Find Your Next Role | Qore Hire" },
      {
        name: "description",
        content:
          "Browse IT and tech job openings across the U.S. Qore Hire connects software, data science, cloud, and cybersecurity professionals with roles that fit.",
      },
      { property: "og:title", content: "IT Jobs and Tech Careers | Qore Hire" },
      { property: "og:description", content: "Browse IT and tech job openings across the U.S." },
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

const roles = [
  ["Senior Data Engineer", "Remote", "Contract to Hire"],
  ["Cloud DevOps Engineer", "Austin, TX", "Direct Hire"],
  ["Cybersecurity Analyst", "Remote", "Contract"],
  ["Full Stack Developer", "Chicago, IL", "Direct Hire"],
  ["Machine Learning Engineer", "Remote", "Direct Hire"],
  ["SAP Functional Consultant", "New York, NY", "Contract"],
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
      />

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

      <section className="py-20 bg-fog">
        <div className="container-page">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <h2>Open Roles</h2>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Sample listings</span>
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-5">
            {roles.map(([title, loc, type]) => (
              <article key={title} className="card-surface flex flex-col justify-between">
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-cyan-brand">
                    {type}
                  </span>
                  <h3 className="mt-2">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{loc}</p>
                </div>
                <div className="mt-5">
                  <a href="#apply" className="btn-outline text-sm hover:bg-white">Apply</a>
                </div>
              </article>
            ))}
          </div>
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
                <a href="#" className="btn-outline hover:bg-fog">Browse All Open Roles</a>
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
