import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { TwoColList, Timeline } from "@/components/Blocks";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/job-seekers")({
  head: () => ({
    meta: [
      { title: "Technology Careers & Recruiting Support | Corevance Global" },
      {
        name: "description",
        content:
          "Introduce your experience to Corevance Global. Discuss technology roles, career priorities, working arrangements, and interview preparation.",
      },
      { property: "og:title", content: "Technology Careers & Recruiting Support | Corevance Global" },
      { property: "og:description", content: "Introduce your experience to Corevance Global. Discuss technology roles, career priorities, working arrangements, and interview preparation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://corevanceglobal.com/job-seekers" },
    ],
    links: [{ rel: "canonical", href: "https://corevanceglobal.com/job-seekers" }],
  }),
  component: JobSeekers,
});

const whyUs: Array<[string, string]> = [
  ["A conversation about fit", "Your experience, interests, and practical needs shape the conversation. A role should make sense for the work you want to do and the environment where you can contribute."],
  ["Make your experience clear", "We help you explain your project contributions and prepare for a company’s interview process. Specific examples are more useful than a long list of tools."],
  ["Room for your questions", "Ask about the responsibilities, working arrangement, and interview expectations. Understanding the details gives you a better basis for deciding whether to continue."],
  ["Different ways to work", "Explore contract work or a permanent position in the context of your goals. The duration, location, and day-to-day responsibilities all matter."],
];




const applySteps: Array<{ title: string; body: string }> = [
  {
    title: "Understand your experience",
    body: "A recruiter reviews your background, looking at the work behind the job titles. Project responsibilities, technical depth, and the environments you have worked in help explain where your experience fits.",
  },
  {
    title: "Discuss what comes next",
    body: "When there is a relevant opportunity, we discuss your interests and practical requirements. That includes compensation, location, working arrangements, and the kind of responsibilities you want.",
  },
  {
    title: "Consider an opportunity",
    body: "A recruiter contacts you when your background connects with an available or upcoming role. There may not be a suitable opening immediately; submitting a resume is an introduction, rather than an offer of employment.",
  },
  {
    title: "Prepare for the conversation",
    body: "Discuss the team, the role, and the interview format before meeting an employer. Bring examples of your work and questions that help you assess the opportunity as well.",
  },
  {
    title: "Talk through the outcome",
    body: "Review available interview feedback and next steps with your recruiter. If the process reaches an offer, discuss the details and any outstanding questions before making your decision.",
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
        title="Make your next move a considered one."
        intro="You bring more than a list of technologies. Tell us about the work you have done, what you want to learn, and the kind of team you want to join. We use that context when exploring technology opportunities."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#apply" className="btn-primary hover:bg-primary/85">Submit Your Resume</a>
          <Link to="/contact" className="btn-outline hover:bg-background">Talk to a Recruiter</Link>
        </div>
      </PageHero>

      <section className="py-12 bg-background">
        <div className="container-page">
          <h2>Career support with your priorities in view.</h2>
          <TwoColList items={whyUs} />
        </div>
      </section>





      {/* Your introduction is the starting point. */}
      <section className="py-12 bg-background border-t border-border">
        <div className="container-page max-w-4xl">
          <h2>Your introduction is the starting point.</h2>
          <Timeline items={applySteps} />
        </div>
      </section>

      <section id="apply" className="py-12 bg-background">
        <div className="container-page max-w-3xl">
          <h2>Submit Your Resume</h2>
          <p className="mt-3 text-muted-foreground">
            Introduce your experience and the kind of role you are interested in. A recruiter can contact you when there is a relevant opportunity.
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
                <label htmlFor="candidate-resume" className="block text-sm font-medium text-navy mb-1.5">Resume</label>
                <input
                  id="candidate-resume"
                  type="file"
                  name="resume"
                  className="block w-full text-sm text-ink file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground file:font-semibold hover:file:bg-primary/85"
                />
              </div>
              <div>
                <label htmlFor="candidate-message" className="block text-sm font-medium text-navy mb-1.5">Message</label>
                <textarea
                  id="candidate-message"
                  name="message"
                  rows={4}
                  className="w-full rounded-md border border-input p-3 bg-background focus:outline-hidden focus:ring-2 focus:ring-cyan-brand"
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
        className="w-full h-11 rounded-md border border-input px-3 bg-background focus:outline-hidden focus:ring-2 focus:ring-cyan-brand"
      />
    </div>
  );
}
