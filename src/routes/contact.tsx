import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { type FormEvent, useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Qore Hire | IT Staffing Agency" },
      {
        name: "description",
        content:
          "Get in touch with Qore Hire to hire IT talent or apply for tech roles. Nationwide U.S. staffing support for employers and job seekers.",
      },
      { property: "og:title", content: "Contact Qore Hire" },
      { property: "og:description", content: "Nationwide U.S. staffing support for employers and job seekers." },
      { property: "og:url", content: "https://qorehire.com/contact" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/contact" }],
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
        title="Get in Touch"
        intro="Whether you are hiring or looking for your next role, reach out and we will get back to you within a business day."
      />

      <section className="py-12 bg-white">
        <div className="container-page grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <div>
            <h2>Send Us a Message</h2>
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
                  <label className="block text-sm font-medium text-navy mb-1.5">I am a</label>
                  <select
                    name="role"
                    className="w-full h-11 rounded-md border border-input px-3 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-brand"
                  >
                    <option>Employer</option>
                    <option>Job Seeker</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="w-full rounded-md border border-input p-3 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-brand"
                  />
                </div>
                <div>
                  <button type="submit" className="btn-primary hover:bg-[#0a2340]">Submit</button>
                </div>
              </form>
            )}
          </div>

          {/* Details */}
          <div>
            <h2>Contact Details</h2>
            <div className="mt-6 card-surface space-y-4">
              <Detail label="Email" value={<a href="mailto:info@qorehire.com" className="font-semibold">info@qorehire.com</a>} />

              <Detail label="Location" value="United States" />
              <Detail label="Business Hours" value="Monday to Friday, 8am to 6pm CT" />
            </div>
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
        className="w-full h-11 rounded-md border border-input px-3 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-brand"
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
