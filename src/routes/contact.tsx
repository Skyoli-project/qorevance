import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Corevance Global | Discuss Hiring or Your Next Role" },
      {
        name: "description",
        content:
          "Start a conversation with Corevance Global about IT staffing, your team’s hiring priorities, or your next technology career move.",
      },
      { property: "og:title", content: "Contact Corevance Global | Discuss Hiring or Your Next Role" },
      { property: "og:description", content: "Start a conversation with Corevance Global about IT staffing, your team’s hiring priorities, or your next technology career move." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://corevanceglobal.com/contact" },
    ],
    links: [{ rel: "canonical", href: "https://corevanceglobal.com/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact"
        title="Let’s start with what you need."
        intro="Hiring for your team or considering a career move? Share a little context so we can have a useful first conversation."
      />

      <section className="py-12 bg-background">
        <div className="container-page grid lg:grid-cols-[1.3fr_.8fr] gap-10 lg:gap-16">
          {/* Form */}
          <div>
            <h2>Tell us about the work.</h2>
            {sent ? (
              <div className="mt-6 card-surface">
                <p className="text-navy font-semibold">Thanks. Your message is in. We will follow up within one business day.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 card-surface grid gap-4">
                <Field label="Name" name="name" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" type="tel" />
                <div>
                  <label htmlFor="contact-role" className="block text-sm font-medium text-navy mb-1.5">I am a</label>
                  <select
                    id="contact-role"
                    name="role"
                    className="w-full h-11 rounded-md border border-input px-3 bg-background focus:outline-hidden focus:ring-2 focus:ring-cyan-brand"
                  >
                    <option>Employer</option>
                    <option>Job Seeker</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-navy mb-1.5">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    className="w-full rounded-md border border-input p-3 bg-background focus:outline-hidden focus:ring-2 focus:ring-cyan-brand"
                  />
                </div>
                <div>
                  <button type="submit" className="btn-primary hover:bg-primary/85">Submit</button>
                </div>
              </form>
            )}
          </div>

          {/* Details */}
          <div className="lg:pt-2">
            <h2>Reach Corevance Global</h2>
            <div className="mt-6 bg-accent p-7 space-y-5">
              <Detail label="Email" value={<a href="mailto:info@corevanceglobal.com" className="text-ink hover:text-cyan-brand">info@corevanceglobal.com</a>} />

              <Detail label="Location" value="United States" />
              <Detail label="Business Hours" value="Monday to Friday, 8am to 6pm CT" />
            </div>
          </div>

        </div>
      </section>

      <section className="py-12 bg-fog border-t border-border">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2>A useful first conversation.</h2>
            <p className="mt-3 text-muted-foreground text-lg">
              You do not need a finished job description or a fully formed career plan to begin. A few practical details help focus the discussion.
            </p>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {[
              { t: "Start with the context", b: "Employers can share the responsibilities and the team’s priorities. Candidates can describe their experience and what they want from their next role." },
              { t: "Discuss the practical details", b: "Location, working arrangements, compensation, and timing help frame the conversation. Bring any questions about the role or the recruiting process." },
              { t: "Agree on the next step", b: "The next step may be clarifying a hiring brief, reviewing staffing options, or discussing a relevant opportunity. It depends on the need and the roles available." },
            ].map((s) => (
              <div key={s.t}>
                <h3 className="text-navy text-lg">{s.t}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{s.b}</p>
              </div>
            ))}
          </div>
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

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-widest text-cyan-brand">{label}</div>
      <div className="mt-1 text-ink">{value}</div>
    </div>
  );
}
