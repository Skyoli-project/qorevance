import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Corevance Global" },
      {
        name: "description",
        content:
          "How Corevance Global collects, uses, and protects information submitted through this website, including resumes and contact requests.",
      },
      { property: "og:title", content: "Privacy Policy | Corevance Global" },
      { property: "og:description", content: "Information about privacy and your use of the Corevance Global website." },
    ],
    links: [{ rel: "canonical", href: "https://corevanceglobal.com/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Privacy Policy" intro="This policy explains what information Corevance Global collects through this website, how it is used, and the choices available to you." />
      <section className="py-16 bg-background">
        <div className="container-page max-w-3xl article-body">
          <p><strong>Effective date:</strong> January 1, 2026</p>

          <h2>Information We Collect</h2>
          <p>
            We collect information you submit directly through this website, including your name, email address, phone number, resume, job descriptions, and any details you include in a contact or intake form. We also collect standard technical information such as IP address, browser type, and pages visited, using cookies and similar technologies.
          </p>

          <h2>How We Use Information</h2>
          <p>We use the information you provide to:</p>
          <ul>
            <li>Match candidates to open roles and communicate about opportunities.</li>
            <li>Respond to employer inquiries and manage active engagements.</li>
            <li>Improve the performance and content of this website.</li>
            <li>Comply with applicable legal and regulatory requirements.</li>
          </ul>

          <h2>Sharing Information</h2>
          <p>
            Candidate information may be shared with prospective employers only after we have discussed the opportunity with you. Employer information may be shared internally with recruiters working on your search. We do not sell personal information. We use trusted service providers (such as email, hosting, and applicant tracking systems) under written agreements that require appropriate confidentiality and security.
          </p>

          <h2>Data Retention</h2>
          <p>
            We retain candidate and client information for as long as necessary to provide our services, maintain business records, and comply with legal obligations. You may request that we delete or update your information at any time by contacting us.
          </p>

          <h2>Your Choices</h2>
          <p>
            You can request access to, correction of, or deletion of information we hold about you. You can also opt out of marketing communications by using the unsubscribe link in any email or by contacting us directly. Depending on your location, you may have additional rights under state or federal law.
          </p>

          <h2>Security</h2>
          <p>
            We use reasonable administrative, technical, and physical safeguards to protect the information you submit. No method of transmission over the internet is completely secure, and we cannot guarantee absolute security.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy can be sent to <a href="mailto:info@corevanceglobal.com">info@corevanceglobal.com</a>.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
