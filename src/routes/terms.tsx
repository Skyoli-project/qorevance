import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use | Corevance Global" },
      {
        name: "description",
        content:
          "The terms that govern your use of the Corevance Global website and the content and services provided through it.",
      },
      { property: "og:title", content: "Terms of Use | Corevance Global" },
      { property: "og:description", content: "Terms governing use of the Corevance Global website." },
    ],
    links: [{ rel: "canonical", href: "https://corevanceglobal.com/terms" }],
  }),
  component: Terms,
});

function Terms() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Terms of Use" intro="These terms govern your access to and use of the Corevance Global website. By using this site, you agree to these terms." />
      <section className="py-16 bg-background">
        <div className="container-page max-w-3xl article-body">
          <p><strong>Effective date:</strong> January 1, 2026</p>

          <h2>Use of the Site</h2>
          <p>
            You may use this website for lawful purposes related to evaluating, engaging, or exploring the services provided by Corevance Global. You agree not to interfere with the operation of the site, attempt to access areas of the site you are not authorized to use, or use the site to transmit unlawful, harmful, or misleading content.
          </p>

          <h2>Content</h2>
          <p>
            All content on this website, including text, graphics, logos, and page design, is the property of Corevance Global or its licensors and is protected by applicable intellectual property laws. You may view and share content for personal, non-commercial purposes with proper attribution. Any other use requires our written permission.
          </p>

          <h2>Submissions</h2>
          <p>
            When you submit a resume, job description, or other information through this site, you represent that the information is accurate and that you have the right to share it. Handling of information you submit is described in our <Link to="/privacy">Privacy Policy</Link>.
          </p>

          <h2>No Guarantee of Results</h2>
          <p>
            Corevance Global provides recruiting and staffing services with professional care but cannot guarantee a specific placement, hire, or outcome. Nothing on this website constitutes an offer of employment or a binding commitment to provide services.
          </p>

          <h2>Third-Party Links</h2>
          <p>
            This website may link to third-party sites for convenience. We are not responsible for the content, availability, or practices of those sites.
          </p>

          <h2>Disclaimer and Limitation of Liability</h2>
          <p>
            The website and its content are provided on an "as is" basis without warranties of any kind, express or implied. To the fullest extent permitted by law, Corevance Global will not be liable for indirect, incidental, or consequential damages arising from your use of this website.
          </p>

          <h2>Changes to These Terms</h2>
          <p>
            We may update these terms from time to time. The effective date above will reflect the most recent revision. Continued use of the site after changes are posted constitutes acceptance of the updated terms.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms can be sent to <a href="mailto:info@corevanceglobal.com">info@corevanceglobal.com</a>.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
