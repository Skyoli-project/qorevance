import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { TwoColList, Timeline } from "@/components/Blocks";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/job-seekers")({
  head: () => ({
    meta: [
      { title: "IT Jobs and Tech Careers | Find Your Next Role | Qorevance" },
      {
        name: "description",
        content:
          "Submit your resume to Qorevance and get matched to unlisted IT and tech roles across the U.S. Software, data, cloud, and cybersecurity placements.",
      },
      { property: "og:title", content: "IT Jobs and Tech Careers | Qorevance" },
      { property: "og:description", content: "Submit your resume and get matched to unlisted IT and tech roles across the U.S." },
      { property: "og:url", content: "https://qorehire.com/job-seekers" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/job-seekers" }],
  }),
  component: JobSeekers,
});

const whyUs: Array<[string, string]> = [
  ["Unlisted Roles", "Some of our openings never get posted publicly. They come to us directly from hiring managers we work with regularly."],
  ["Resume and Interview Help", "We help you explain your experience clearly and prepare for the specific interview process at each company."],
  ["Straight Answers", "You will hear from us either way, even when it is a no."],
  ["Contract or Full Time", "We place people in both project based and permanent roles, depending on what you are looking for."],
];




const applySteps: Array<{ title: string; body: string }> = [
  {
    title: "A recruiter reads your resume",
    body: "Not a keyword filter. A specialist who works your discipline reviews your background end to end, so a data engineer never gets pitched a data analyst role and a backend engineer never lands in a QA pipeline.",
  },
  {
    title: "We call to understand what you are looking for",
    body: "Location, comp range, stack, remote or onsite, contract or permanent, industries you want to avoid. We would rather ask up front than waste your time on the wrong role.",
  },
  {
    title: "We match you to open and upcoming roles",
    body: "If something fits today, you hear from us within a few business days. If nothing fits yet, you stay in our active bench for future openings, not a black hole database.",
  },
  {
    title: "We prepare you for every interview",
    body: "A briefing on the hiring manager, the team, the tech stack, and the questions they tend to focus on. You walk in prepared, not guessing.",
  },
  {
    title: "You get an answer either way",
    body: "Feedback after every interview, and a straight yes or no on the outcome. No ghosting, no vague follow ups, no wondering where things stand.",
  },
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
          <a href="#apply" className="btn-primary hover:bg-primary/85">Submit Your Resume</a>
          <Link to="/contact" className="btn-outline hover:bg-background">Talk to a Recruiter</Link>
        </div>
      </PageHero>

      <section className="py-12 bg-background">
        <div className="container-page">
          <h2>Why Work With Us</h2>
          <TwoColList items={whyUs} />
        </div>
      </section>





      {/* What Happens After You Apply */}
      <section className="py-12 bg-background border-t border-border">
        <div className="container-page max-w-4xl">
          <h2>What Happens After You Apply</h2>
          <Timeline items={applySteps} />
        </div>
      </section>

      <section id="apply" className="py-12 bg-background">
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
                  className="block w-full text-sm text-ink file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground file:font-semibold hover:file:bg-primary/85"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full rounded-md border border-input p-3 bg-background focus:outline-none focus:ring-2 focus:ring-cyan-brand"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="btn-primary hover:bg-primary/85">Submit Resume</button>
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
        className="w-full h-11 rounded-md border border-input px-3 bg-background focus:outline-none focus:ring-2 focus:ring-cyan-brand"
      />
    </div>
  );
}
